#!/usr/bin/env python3
"""Safely merge a local Desktop folder into its OneDrive copy."""

import argparse
import hashlib
import os
from pathlib import Path
import shutil
import sys
import tempfile
from datetime import datetime


# Edit these paths if your OneDrive folder has a different name or location.
SOURCE = Path.home() / "Desktop"
DESTINATION = Path.home() / "OneDrive" / "Desktop"
BACKUP = Path.home() / "merge_backup"
LOG_PATH = Path(__file__).with_name("merge_log.txt")

CHUNK_SIZE = 1024 * 1024


def io_path(path):
    """Return a Windows extended-length path for filesystem operations."""
    value = os.path.abspath(os.fspath(path))
    if os.name != "nt" or value.startswith("\\\\?\\"):
        return value
    if value.startswith("\\\\"):
        return "\\\\?\\UNC\\" + value[2:]
    return "\\\\?\\" + value


def display_path(path):
    value = os.fspath(path)
    if value.startswith("\\\\?\\UNC\\"):
        return "\\\\" + value[8:]
    if value.startswith("\\\\?\\"):
        return value[4:]
    return value


def is_within(path, parent):
    try:
        return os.path.commonpath(
            [os.path.normcase(os.path.abspath(path)),
             os.path.normcase(os.path.abspath(parent))]
        ) == os.path.normcase(os.path.abspath(parent))
    except ValueError:
        return False


def is_skipped(name):
    lowered = name.lower()
    return (
        lowered in {"desktop.ini", "thumbs.db"}
        or name.startswith("~$")
        or lowered.endswith(".tmp")
    )


class Merge:
    def __init__(self, source, destination, backup, apply):
        self.source = Path(source)
        self.destination = Path(destination)
        self.backup = Path(backup)
        self.apply = apply
        self.entries = []
        self.errors = 0
        self.copied = 0
        self.duplicates = 0
        self.conflicts = 0

    def log(self, message):
        print(message)
        self.entries.append(message)

    def error(self, message):
        self.errors += 1
        self.log("ERROR: " + message)

    def hash_file(self, path):
        digest = hashlib.sha256()
        with open(path, "rb") as stream:
            while True:
                block = stream.read(CHUNK_SIZE)
                if not block:
                    break
                digest.update(block)
        return digest.hexdigest()

    def copy_new_file(self, source, destination):
        """Copy to a temp file, then install without overwriting an existing path."""
        parent = os.path.dirname(destination)
        os.makedirs(parent, exist_ok=True)
        fd, temporary = tempfile.mkstemp(prefix=".merge-", suffix=".tmp", dir=parent)
        os.close(fd)
        try:
            with open(source, "rb") as src, open(temporary, "wb") as dst:
                shutil.copyfileobj(src, dst, CHUNK_SIZE)
            shutil.copystat(source, temporary)
            os.rename(temporary, destination)
        except Exception:
            try:
                os.unlink(temporary)
            except OSError:
                pass
            raise

    def unique_older_path(self, destination, older_source):
        date = datetime.fromtimestamp(os.stat(older_source).st_mtime).strftime("%Y-%m-%d")
        folder, filename = os.path.split(destination)
        stem, extension = os.path.splitext(filename)
        base = os.path.join(folder, "{} (older copy {}){}".format(stem, date, extension))
        candidate = base
        index = 2
        while os.path.lexists(candidate):
            candidate = os.path.join(
                folder, "{} (older copy {}) ({}){}".format(stem, date, index, extension)
            )
            index += 1
        return candidate

    def walk_source(self):
        root = io_path(self.source)

        def on_error(exc):
            self.error("Cannot scan {}: {}".format(display_path(exc.filename or root), exc))

        for current, directories, filenames in os.walk(root, topdown=True, onerror=on_error):
            for directory in list(directories):
                full_path = os.path.join(current, directory)
                if os.path.islink(full_path):
                    directories.remove(directory)
                    self.error("Skipping symbolic-link directory: {}".format(display_path(full_path)))
            for filename in filenames:
                source_file = os.path.join(current, filename)
                relative = os.path.relpath(source_file, root)
                if is_skipped(filename):
                    self.log("SKIP temporary/system file: {}".format(display_path(source_file)))
                    continue
                if os.path.islink(source_file):
                    self.error("Skipping symbolic-link file: {}".format(display_path(source_file)))
                    continue
                yield relative, source_file

    def process_file(self, relative, source_file):
        destination_file = os.path.join(io_path(self.destination), relative)
        shown_source = display_path(source_file)
        shown_destination = display_path(destination_file)

        try:
            if not os.path.lexists(destination_file):
                if self.apply:
                    self.copy_new_file(source_file, destination_file)
                    self.log("COPIED: {} -> {}".format(shown_source, shown_destination))
                else:
                    self.log("WOULD COPY: {} -> {}".format(shown_source, shown_destination))
                self.copied += 1
                return

            if not os.path.isfile(destination_file):
                self.error("Destination exists but is not a regular file: {}".format(shown_destination))
                return

            source_hash = self.hash_file(source_file)
            destination_hash = self.hash_file(destination_file)
            if source_hash == destination_hash:
                self.duplicates += 1
                self.log("DUPLICATE (skipped): {}".format(shown_destination))
                return

            source_time = os.stat(source_file).st_mtime
            destination_time = os.stat(destination_file).st_mtime
            source_is_newer = source_time > destination_time
            older_source = destination_file if source_is_newer else source_file
            older_copy = self.unique_older_path(destination_file, older_source)

            if self.apply:
                # Preserve the older version first, then replace the original only
                # after verifying that the version being replaced has not changed.
                self.copy_new_file(older_source, older_copy)
                newer_source = source_file if source_is_newer else destination_file
                if source_is_newer:
                    if self.hash_file(destination_file) != destination_hash:
                        raise OSError("Destination changed during merge; original left untouched")
                    self.log(
                        "REPLACING original after preserving its older version: {}".format(
                            shown_destination
                        )
                    )
                    self.replace_with_copy(newer_source, destination_file, destination_hash)
                else:
                    if self.hash_file(destination_file) != destination_hash:
                        raise OSError("Destination changed during merge; original left untouched")
                self.conflicts += 1
                self.log(
                    "CONFLICT KEPT BOTH: newer {} ; older copy {}".format(
                        shown_destination if not source_is_newer else shown_source,
                        display_path(older_copy),
                    )
                )
            else:
                winner = shown_source if source_is_newer else shown_destination
                self.log(
                    "WOULD KEEP BOTH: newer {} ; older copy {}".format(
                        winner, display_path(older_copy)
                    )
                )
                self.conflicts += 1
        except (OSError, PermissionError, shutil.Error) as exc:
            self.error("Could not merge {}: {}".format(shown_source, exc))
        except Exception as exc:
            self.error("Unexpected failure for {}: {}".format(shown_source, exc))

    def replace_with_copy(self, source, destination, expected_old_hash):
        parent = os.path.dirname(destination)
        fd, temporary = tempfile.mkstemp(prefix=".merge-", suffix=".tmp", dir=parent)
        os.close(fd)
        try:
            with open(source, "rb") as src, open(temporary, "wb") as dst:
                shutil.copyfileobj(src, dst, CHUNK_SIZE)
            shutil.copystat(source, temporary)
            if self.hash_file(destination) != expected_old_hash:
                raise OSError("Destination changed during merge; original left untouched")
            os.replace(temporary, destination)
        except Exception:
            try:
                os.unlink(temporary)
            except OSError:
                pass
            raise

    def summary(self):
        copied_label = "Files copied" if self.apply else "Files that would be copied"
        conflict_label = "Conflicts kept as both" if self.apply else "Conflicts that would keep both"
        lines = [
            "",
            "Summary:",
            "{}: {}".format(copied_label, self.copied),
            "Duplicates skipped: {}".format(self.duplicates),
            "{}: {}".format(conflict_label, self.conflicts),
            "Errors: {}".format(self.errors),
        ]
        for line in lines:
            print(line)
        self.entries.extend(lines)

    def run(self):
        source = io_path(self.source)
        destination = io_path(self.destination)
        backup = io_path(self.backup)

        if not os.path.isdir(source):
            self.error("Source folder does not exist or is not a directory: {}".format(self.source))
            self.summary()
            return False
        if is_within(destination, source) or is_within(source, destination):
            self.error("Source and destination must not be the same or nested folders.")
            self.summary()
            return False
        if is_within(backup, source) or is_within(backup, destination):
            self.error("Backup folder must be outside both source and destination.")
            self.summary()
            return False

        self.log("Mode: {}".format("APPLY" if self.apply else "DRY RUN (no files changed)"))
        self.log("Source: {}".format(self.source))
        self.log("Destination: {}".format(self.destination))

        if self.apply:
            if os.path.lexists(backup):
                self.error("Backup path already exists; refusing to overwrite it: {}".format(self.backup))
                self.summary()
                return False
            try:
                self.log("Creating full source backup: {}".format(self.backup))
                shutil.copytree(source, backup, symlinks=True, copy_function=shutil.copy2)
            except (OSError, shutil.Error) as exc:
                self.error("Backup failed; merge aborted: {}".format(exc))
                self.summary()
                self.write_log()
                return False
            except Exception as exc:
                self.error("Unexpected backup failure; merge aborted: {}".format(exc))
                self.summary()
                self.write_log()
                return False
        else:
            self.log("Would create full source backup: {}".format(self.backup))
            if os.path.lexists(backup):
                self.log("NOTE: --apply will refuse because the backup path already exists.")

        for relative, source_file in self.walk_source():
            self.process_file(relative, source_file)

        self.summary()
        if self.apply:
            self.write_log()
        else:
            self.log("Dry run did not create or modify merge_log.txt.")
        return self.errors == 0

    def write_log(self):
        try:
            with open(LOG_PATH, "w", encoding="utf-8", newline="\n") as log_file:
                log_file.write("\n".join(self.entries) + "\n")
            print("Full log saved to: {}".format(LOG_PATH))
        except OSError as exc:
            self.error("Could not write log file {}: {}".format(LOG_PATH, exc))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--apply",
        action="store_true",
        help="create the source backup and perform the merge (default is dry run)",
    )
    args = parser.parse_args(argv)
    merge = Merge(SOURCE, DESTINATION, BACKUP, args.apply)
    return 0 if merge.run() else 1


if __name__ == "__main__":
    sys.exit(main())

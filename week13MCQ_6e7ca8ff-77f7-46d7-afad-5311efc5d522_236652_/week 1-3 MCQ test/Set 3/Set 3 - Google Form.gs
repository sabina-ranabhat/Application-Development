/**
 * CS6004NP Application Development - Week 1-3 MCQ Test (Set 3)
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file and click Save.
 *   3. Choose createSet3Form in the function list and click Run.
 *      Approve the permissions the first time it asks.
 *   4. Open View > Logs (or Execution log) to get the student link and the edit link.
 *
 * The form is created as a quiz: 20 questions x 2 marks = 40 marks, and the
 * score is released to the student immediately after they submit.
 */

const SET_NUMBER = 3;
const MARKS_PER_QUESTION = 2;

// Each question: [question text, code (or ""), [option A, B, C, D], correct letter]
const QUESTIONS = [
  ["Which source does .NET use to add third-party libraries (packages) to a project?", "", ["NuGet", "npm", "pip", "Maven"], "A"],
  ["Which of these .NET versions is a Long-Term Support (LTS) release?", "", [".NET 7", ".NET 9", ".NET 8", ".NET 5"], "C"],
  ["\"Imagine C# as a recipe and .NET as the kitchen that turns the recipe into a meal.\" What does this analogy explain?", "", ["C# defines how the program is written, while .NET provides the runtime, SDK and libraries that run it", "C# and .NET are two names for the same thing", ".NET is a programming language and C# is an IDE", "A C# program can run without .NET"], "A"],
  ["Which statement explains why the same C# program can run on Windows, Linux and macOS?", "", ["C# identifiers are case-sensitive", "Visual Studio is available on every operating system", "The compiler ignores comments", ".NET is a cross-platform runtime with one consistent API across platforms"], "D"],
  ["What does BCL stand for in .NET?", "", ["Binary Code Linker", "Base Class Library", "Basic Compiler Language", "Build Configuration Layer"], "B"],
  ["The statement byte level = 300; does not compile. Why?", "", ["byte cannot store whole numbers", "level is a reserved keyword", "300 is outside the range of byte, which is 0 to 255", "byte values need an f suffix"], "C"],
  ["What is the output of the following code?", "List<int> a = new() { 1, 2 };\nList<int> b = a;\nb.Add(3);\nConsole.WriteLine(a.Count);", ["2", "3", "1", "A compile error"], "B"],
  ["What is the difference between const and readonly?", "", ["They are identical, and either keyword can be used", "readonly is fixed at compile time, while const can be set in a constructor", "Both can be changed any number of times after they are set", "const is fixed at compile time, while readonly can be set once at runtime, for example in a constructor"], "D"],
  ["What is the output of the following code?", "string[] names = { \"Asha\", \"Bikash\", \"Chiran\" };\nint pos = Array.IndexOf(names, \"Dipa\");\nConsole.WriteLine(pos);", ["0", "3", "-1", "null"], "C"],
  ["What is the output of the following code?", "Dictionary<string, int> stock = new();\nstock[\"pen\"] = 10;\nstock[\"pen\"] = 25;\nConsole.WriteLine($\"{stock.Count} {stock[\"pen\"]}\");", ["2 25", "1 10", "1 25", "An exception, because the key is a duplicate"], "C"],
  ["A developer writes string path = \"C:\\new\\test\"; and the path prints over two lines with a gap. What is the cause?", "", ["Paths in C# must use forward slashes", "A string cannot contain backslashes", "Console.WriteLine starts a new line at every backslash", "\\n and \\t are escape sequences (new line and tab); a verbatim string such as @\"C:\\new\\test\" avoids this"], "D"],
  ["Each order must have an identifier that is unique across several servers, with no central counter. Which type is the most suitable?", "", ["int, increased with ++", "Guid", "DateTime", "byte"], "B"],
  ["What does the continue statement do inside a loop?", "", ["It exits the loop completely", "It skips the rest of the current iteration and moves to the next iteration", "It restarts the program", "It pauses the loop until the user presses a key"], "B"],
  ["Why are && and || called short-circuit operators?", "", ["They stop evaluating as soon as the result is known, for example && skips the second condition when the first is false", "They evaluate both conditions twice to be safe", "They only work with values of type short", "They convert both operands to int"], "A"],
  ["What is the output of the following code?", "int i = 10;\ndo\n{\n    Console.Write(i + \" \");\n    i++;\n} while (i < 5);", ["Nothing is printed", "5 6 7 8 9", "10 11 12 13 14", "10"], "D"],
  ["What is the output of the following code?", "string day = \"Wed\";\nswitch (day)\n{\n    case \"Mon\":\n        Console.WriteLine(\"Start\");\n        break;\n    case \"Wed\":\n        Console.WriteLine(\"Midweek\");\n        break;\n    default:\n        Console.WriteLine(\"Other\");\n        break;\n}", ["Midweek", "Start", "Other", "Midweek and then Other"], "A"],
  ["The following code does not compile. What is the cause?", "int level = 1;\nswitch (level)\n{\n    case 1:\n        Console.WriteLine(\"Easy\");\n    case 2:\n        Console.WriteLine(\"Hard\");\n        break;\n}", ["case 1 has no break, and C# does not let control fall through from one non-empty case to the next", "A switch statement cannot use int values", "case 2 must come before case 1", "Every switch statement must have a default block"], "A"],
  ["Why does the following code not throw a NullReferenceException?", "string? name = null;\nif (name != null && name.Length > 3)\n{\n    Console.WriteLine(\"Long name\");\n}", ["Length returns 0 when a string is null", "The if block is removed by the compiler", "A string? variable cannot actually hold null", "name != null is false, so && stops and name.Length is never read"], "D"],
  ["A game keeps reading player commands until the player types \"quit\". The number of commands is not known in advance. Which loop is the most suitable?", "", ["for (int i = 0; i < 10; i++)", "while (input != \"quit\")", "foreach over an empty list", "A switch statement"], "B"],
  ["A grading app gives \"A\" for 80 or more, \"B\" for 60-79, \"C\" for 40-59 and \"F\" otherwise. Which structure is the most suitable?", "", ["A single if with no else", "A do-while loop", "An if-else-if chain ending in else", "A foreach loop"], "C"]
];

function createSet3Form() {
  const form = FormApp.create('CS6004NP Week 1-3 MCQ Test - Set ' + SET_NUMBER);
  form.setTitle('CS6004NP Application Development - Week 1-3 MCQ Test (Set ' + SET_NUMBER + ')')
      .setDescription(
        'Answer all 20 questions. Each question carries ' + MARKS_PER_QUESTION +
        ' marks (40 marks in total). There is exactly one correct answer for each question.\n' +
        'Your score will be shown when you submit the test.')
      .setIsQuiz(true)
      .setProgressBar(true)
      .setShowLinkToRespondAgain(false)
      .setAllowResponseEdits(false)
      .setConfirmationMessage('Your answers have been submitted. Click "View score" to see your marks out of 40.');

  // ---- Student details (not marked)
  form.addSectionHeaderItem().setTitle('Student details');

  form.addTextItem()
      .setTitle('Full name')
      .setRequired(true);

  const sections = [];
  for (let i = 1; i <= 14; i++) sections.push('C' + i);
  form.addListItem()
      .setTitle('Section')
      .setChoiceValues(sections)
      .setRequired(true);

  form.addTextItem()
      .setTitle('London Met ID')
      .setRequired(true);

  // ---- Questions on a new page
  form.addPageBreakItem()
      .setTitle('Questions')
      .setHelpText('Each question carries ' + MARKS_PER_QUESTION + ' marks.');

  QUESTIONS.forEach(function (q, index) {
    const text = q[0], code = q[1], options = q[2], answer = q[3];
    const correctIndex = 'ABCD'.indexOf(answer);
    if (options.length !== 4 || correctIndex < 0) {
      throw new Error('Question ' + (index + 1) + ' is not set up correctly.');
    }
    const item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + text)
        .setChoices(options.map(function (opt, i) {
          return item.createChoice(opt, i === correctIndex);
        }))
        .setPoints(MARKS_PER_QUESTION)
        .setRequired(true);
    if (code) item.setHelpText(code);
  });

  Logger.log('Questions added: ' + QUESTIONS.length + ' (total ' + QUESTIONS.length * MARKS_PER_QUESTION + ' marks)');
  Logger.log('Student link: ' + form.getPublishedUrl());
  Logger.log('Edit link:    ' + form.getEditUrl());
}

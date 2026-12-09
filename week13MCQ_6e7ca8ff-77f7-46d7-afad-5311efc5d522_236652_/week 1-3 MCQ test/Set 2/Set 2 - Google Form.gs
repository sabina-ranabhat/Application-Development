/**
 * CS6004NP Application Development - Week 1-3 MCQ Test (Set 2)
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file and click Save.
 *   3. Choose createSet2Form in the function list and click Run.
 *      Approve the permissions the first time it asks.
 *   4. Open View > Logs (or Execution log) to get the student link and the edit link.
 *
 * The form is created as a quiz: 20 questions x 2 marks = 40 marks, and the
 * score is released to the student immediately after they submit.
 */

const SET_NUMBER = 2;
const MARKS_PER_QUESTION = 2;

// Each question: [question text, code (or ""), [option A, B, C, D], correct letter]
const QUESTIONS = [
  ["In which year did Microsoft first announce C# at the Professional Developers Conference?", "", ["1995", "2000", "2005", "2010"], "B"],
  ["Which part of .NET manages program execution, memory and security?", "", ["NuGet", "Docker", "Common Language Runtime (CLR)", "Visual Studio"], "C"],
  ["What is the main benefit of compiling C# into CIL first and then using the JIT compiler at runtime?", "", ["The source code no longer needs to be compiled", "The same compiled code can be turned into native code for whichever machine runs it, which supports cross-platform execution", "The program no longer needs the .NET runtime", "It removes the need for garbage collection"], "B"],
  ["What does automatic memory management (garbage collection) in C# mean for the developer?", "", ["The developer must free the memory of every object manually", "Variables cannot be created inside methods", "All data is stored on the stack", "Memory used by objects that are no longer needed is reclaimed by the runtime"], "D"],
  ["A developer has edited Program.cs in an existing console project. Which single command builds and then runs the application from the terminal?", "", ["dotnet new", "dotnet run", "dotnet restore", "dotnet new console"], "B"],
  ["In which version of C# were top-level statements introduced?", "", ["C# 2.0", "C# 8.0", "C# 9.0", "C# 12"], "C"],
  ["Which statement about strings in C# is correct?", "", ["string is a value type that is stored on the stack", "A string can be changed character by character in place", "string and char are two names for the same type", "string is an immutable reference type that holds a sequence of Unicode characters"], "D"],
  ["What is the output of the following code?", "string city = \"Pokhara\";\nint year = 2026;\nConsole.WriteLine($\"{city} {year + 1}\");", ["Pokhara 2026", "{city} {year + 1}", "Pokhara 20261", "Pokhara 2027"], "D"],
  ["What is the output of the following code?", "int[] marks = new int[4];\nmarks[1] = 35;\nConsole.WriteLine(marks[0] + marks[1]);", ["35", "0", "A compile error", "IndexOutOfRangeException"], "A"],
  ["The following code does not compile. Why?", "string input = \"120\";\nconst int MaxSeats = int.Parse(input);", ["A const value must be known at compile time, but int.Parse only runs at runtime", "int values cannot be declared as const", "A const must always be declared in uppercase letters", "The variable input must also be declared as const"], "A"],
  ["A contacts app stores numbers in a Dictionary<string, string> keyed by name. The program crashes when Add(\"Ram\", ...) is called a second time. What is the cause?", "", ["A dictionary can only use int keys", "Each value in a dictionary must be unique", "Keys in a dictionary must be unique, so the same key cannot be added twice", "Add can only be called once on each dictionary"], "C"],
  ["A print shop must print documents in the exact order in which they were submitted. Which collection is the most suitable?", "", ["Stack<T>", "Queue<T>", "Dictionary<TKey, TValue>", "A fixed-size array"], "B"],
  ["Which statement correctly describes the conditional (ternary) operator ?: ?", "", ["It is a shorthand for if-else that returns a value, so the result can be assigned to a variable", "It repeats a block of code three times", "It compares three values and returns the largest", "It can only be used with bool variables"], "A"],
  ["What is the output of the following code?", "int a = 17;\nint b = 5;\nConsole.WriteLine($\"{a / b} {a % b}\");", ["3.4 2", "3 2", "2 3", "3 3"], "B"],
  ["What is the output of the following code?", "string? nickname = null;\nstring display = nickname ?? \"Guest\";\nConsole.WriteLine(display);", ["null", "An empty line", "Guest", "A compile error"], "C"],
  ["How many times is \"Hi\" printed?", "for (int i = 0; i < 10; i += 3)\n{\n    Console.WriteLine(\"Hi\");\n}", ["3", "10", "4", "9"], "C"],
  ["What is wrong with the following code?", "int[] ids = { 101, 102, 103 };\nfor (int i = 0; i <= ids.Length; i++)\n{\n    Console.WriteLine(ids[i]);\n}", ["The loop should start at 1 instead of 0", "Arrays cannot be used inside a for loop", "ids.Length should be written as ids.Count", "i <= ids.Length lets i reach 3, which is outside the array, so an IndexOutOfRangeException is thrown"], "D"],
  ["Why does the second line fail to compile?", "int score = 85;\nvar result = score >= 50 ? \"Pass\" : 0;", ["The two possible results have different types (string and int), and there is no implicit conversion between them", "The ternary operator cannot be used with >=", "var cannot be used to store a string", "0 is not a valid value in C#"], "A"],
  ["An app must send a reminder to every email address stored in a List<string>. Which loop is the most suitable?", "", ["do-while", "while (true) with no break", "A switch statement", "foreach"], "D"],
  ["A program reads a number from the user and divides 500 by it. Which design handles both a non-numeric entry and an entry of 0 without crashing?", "", ["A try block with separate catch blocks for FormatException and DivideByZeroException", "An if statement that checks the variable's type at compile time", "A finally block with no catch blocks", "Declaring the number as const"], "A"]
];

function createSet2Form() {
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

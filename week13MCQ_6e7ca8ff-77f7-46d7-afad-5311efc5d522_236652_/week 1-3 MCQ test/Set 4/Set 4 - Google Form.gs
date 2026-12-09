/**
 * CS6004NP Application Development - Week 1-3 MCQ Test (Set 4)
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file and click Save.
 *   3. Choose createSet4Form in the function list and click Run.
 *      Approve the permissions the first time it asks.
 *   4. Open View > Logs (or Execution log) to get the student link and the edit link.
 *
 * The form is created as a quiz: 20 questions x 2 marks = 40 marks, and the
 * score is released to the student immediately after they submit.
 */

const SET_NUMBER = 4;
const MARKS_PER_QUESTION = 2;

// Each question: [question text, code (or ""), [option A, B, C, D], correct letter]
const QUESTIONS = [
  ["Why is .NET compilation described as a two-step process?", "", ["Code is compiled once by Visual Studio and once by NuGet", "Code is compiled twice to check for syntax errors", "C# code is first compiled to CIL, and the JIT compiler then turns CIL into native code at runtime", "The program is compiled once for Windows and once for Linux"], "C"],
  ["Which three languages does .NET support, as listed in the module?", "", ["C#, Java and Python", "C++, Rust and Go", "C#, Swift and Kotlin", "C#, F# and Visual Basic"], "D"],
  ["Which IDE is recommended in the module for .NET development on a Mac?", "", ["JetBrains Rider", "Visual Studio 2022", "Xcode", "Notepad"], "A"],
  ["C# is described as type-safe. What does this mean?", "", ["A variable can change its type at any time", "Only string values are checked", "The source code is encrypted before it runs", "Types are checked at compile time and runtime, so invalid operations such as storing text in an int are caught"], "D"],
  ["A C# console app will not start on a new computer, and the error says that .NET is not installed. Why?", "", ["C# programs only run inside Visual Studio", "The program contains a syntax error", "The compiled program is CIL and needs the .NET runtime (CLR) to execute it", "Docker must be installed first"], "C"],
  ["Which naming convention is recommended for class and method names in C#?", "", ["camelCase", "PascalCase", "snake_case", "UPPER_CASE"], "B"],
  ["Why is consistent indentation recommended in C# even though the compiler does not enforce it?", "", ["Indented code runs faster", "The code will not compile without it", "It reduces the memory the program uses", "It improves readability by showing which statements belong to which block"], "D"],
  ["What is the output of the following code?", "List<int> nums = new() { 5, 10, 15, 20 };\nnums.RemoveAt(1);\nConsole.WriteLine($\"{nums[1]} {nums.Count}\");", ["15 3", "10 3", "15 4", "10 4"], "A"],
  ["What is the output of the following code?", "string first = \"Ram\";\nstring last = \"Thapa\";\nstring full = $\"{last}, {first}\";\nConsole.WriteLine(full);", ["Ram Thapa", "Thapa, Ram", "{last}, {first}", "last, first"], "B"],
  ["With nullable reference types enabled, the following code shows a warning. Why?", "#nullable enable\nstring title = null;", ["null is not a valid keyword in C#", "A string must be initialised with a number", "title is declared as a non-nullable string, so assigning null could lead to a NullReferenceException later", "#nullable enable makes every string a constant"], "C"],
  ["The following code prints 3 instead of 3.5. Why?", "int total = 7;\nint count = 2;\ndouble average = total / count;\nConsole.WriteLine(average);", ["total / count is integer division, so the result is 3 before it is stored in the double", "A double cannot hold the value 3.5", "Console.WriteLine always rounds numbers", "average should have been declared as decimal"], "A"],
  ["An online exam app must store how long each student took (for example, 1 hour 25 minutes). Which type is the most suitable?", "", ["DateTime", "TimeSpan", "Guid", "string"], "B"],
  ["Which operator returns the left-hand operand if it is not null, and otherwise returns the right-hand operand?", "", ["??", "?:", "??=", "!="], "A"],
  ["What is the output of the following code?", "int a = 3;\nint b = ++a * 2;\nConsole.WriteLine($\"{a} {b}\");", ["3 6", "4 6", "4 8", "3 8"], "C"],
  ["What is the output of the following code?", "int points = 20;\npoints += 5;\npoints *= 2;\npoints %= 7;\nConsole.WriteLine(points);", ["50", "1", "7", "3"], "B"],
  ["What is the output of the following code?", "for (int i = 1; i <= 5; i++)\n{\n    if (i == 4)\n    {\n        break;\n    }\n    Console.Write(i);\n}", ["1234", "12345", "1235", "123"], "D"],
  ["Which exception does the following code throw, and why?", "int[] seats = new int[5];\nseats[5] = 1;", ["DivideByZeroException, because the array is empty", "FormatException, because 1 is not a valid seat number", "IndexOutOfRangeException, because the valid indexes are 0 to 4", "NullReferenceException, because the array was never created"], "C"],
  ["Which lines are printed, in order?", "try\n{\n    Console.WriteLine(\"Saving\");\n    int x = int.Parse(\"12a\");\n    Console.WriteLine(\"Saved\");\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Bad input\");\n}\nfinally\n{\n    Console.WriteLine(\"Done\");\n}", ["Saving, Saved, Done", "Saving, Bad input, Done", "Bad input, Done", "Saving, Bad input"], "B"],
  ["A media player receives exactly one of four commands: \"Play\", \"Pause\", \"Stop\" or \"Next\". Which control structure is the clearest choice?", "", ["Nested for loops", "A do-while loop", "Four chained ternary operators", "A switch statement with a case for each command"], "D"],
  ["Two developers write code that shows \"Guest\" when userName is null. Which statement is correct?", "// Developer 1\nstring shown;\nif (userName == null) { shown = \"Guest\"; }\nelse { shown = userName; }\n\n// Developer 2\nstring shown = userName ?? \"Guest\";", ["Both give the same result, but Developer 2's version is shorter and clearer", "Only Developer 1's version works", "Only Developer 2's version works", "Both versions throw a NullReferenceException"], "A"]
];

function createSet4Form() {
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

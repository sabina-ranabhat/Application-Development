/**
 * CS6004NP Application Development - Week 1-3 MCQ Test (Set 1)
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file and click Save.
 *   3. Choose createSet1Form in the function list and click Run.
 *      Approve the permissions the first time it asks.
 *   4. Open View > Logs (or Execution log) to get the student link and the edit link.
 *
 * The form is created as a quiz: 20 questions x 2 marks = 40 marks, and the
 * score is released to the student immediately after they submit.
 */

const SET_NUMBER = 1;
const MARKS_PER_QUESTION = 2;

// Each question: [question text, code (or ""), [option A, B, C, D], correct letter]
const QUESTIONS = [
  ["Who designed the C# programming language?", "", ["James Gosling", "Anders Hejlsberg", "Bjarne Stroustrup", "Guido van Rossum"], "B"],
  ["What is the role of the JIT (Just-In-Time) compiler in the .NET runtime?", "", ["It converts CIL into native machine code while the program runs", "It converts C# source code into CIL", "It downloads libraries from NuGet", "It checks the code for naming convention errors"], "A"],
  ["Which of the following belongs to the .NET platform rather than to the C# language?", "", ["Keywords", "Type rules", "Syntax", "The runtime"], "D"],
  ["Which command creates a new console project named Inventory from the terminal?", "", ["dotnet run Inventory", "dotnet build console Inventory", "dotnet new console -n Inventory", "dotnet create Inventory"], "C"],
  ["A team writes one library in F# and the main application in C#, and both work together in one .NET application. What makes this possible?", "", ["Both languages are compiled to the same Common Intermediate Language (CIL)", "F# code is translated into C# before it is compiled", "Visual Studio converts both languages into JavaScript", "NuGet merges the two languages at runtime"], "A"],
  ["Which comment syntax is used for documentation comments placed before a class or method?", "", ["//", "/* */", "///", "<!-- -->"], "C"],
  ["Which of the following is a valid C# identifier?", "", ["2ndPlayer", "player-score", "int", "_playerScore"], "D"],
  ["Why does the statement float price = 19.99; cause a compile error?", "", ["A float variable cannot store numbers with a decimal point", "A literal with a decimal point is a double by default, so it needs the f suffix (19.99f)", "price is a reserved keyword in C#", "float variables must always be declared as const"], "B"],
  ["What is the output of the following code?", "int[] scores = { 40, 10, 30, 20 };\nArray.Sort(scores);\nConsole.WriteLine(scores[1]);", ["10", "20", "30", "40"], "B"],
  ["What is the output of the following code?", "List<string> fruits = new() { \"Apple\", \"Mango\", \"Apple\", \"Kiwi\" };\nfruits.Remove(\"Apple\");\nConsole.WriteLine($\"{fruits.Count} {fruits[0]}\");", ["3 Apple", "2 Mango", "2 Kiwi", "3 Mango"], "D"],
  ["An app must store each customer's account balance in rupees and paisa without rounding errors. Which data type is the best choice?", "", ["float", "double", "decimal", "int"], "C"],
  ["A survey app stores int children = 0; for users who skip the \"number of children\" question. The report cannot tell skipped answers from real zeros. Which change fixes this?", "", ["Declare it as int? so that a skipped answer can be stored as null", "Declare it as uint so that it cannot be negative", "Declare it as double so that it can store more values", "Declare it as const int so that it cannot change"], "A"],
  ["What does the && operator return?", "", ["true only if both conditions are true", "true if at least one condition is true", "the reverse of a Boolean value", "true if two values are equal"], "A"],
  ["Why does the following loop never stop?", "int count = 0;\nwhile (count < 3)\n{\n    Console.WriteLine(\"Retrying...\");\n}", ["The condition should use <= instead of <", "A while loop cannot use the < operator", "count is never changed inside the loop, so count < 3 stays true", "Console.WriteLine stops the loop from checking its condition"], "C"],
  ["What is the output of the following code?", "int x = 5;\nint y = x++;\nConsole.WriteLine($\"{x} {y}\");", ["5 5", "6 6", "6 5", "5 6"], "C"],
  ["What is the output of the following code?", "int total = 0;\nfor (int i = 1; i <= 5; i++)\n{\n    if (i == 3)\n    {\n        continue;\n    }\n    total += i;\n}\nConsole.WriteLine(total);", ["15", "10", "3", "12"], "D"],
  ["The following code prints \"Low stock\" even though stock is 50. What is the cause?", "int stock = 50;\nif (stock < 10);\n{\n    Console.WriteLine(\"Low stock\");\n}", ["The condition should use <= instead of <", "The semicolon after the condition ends the if statement, so the block always runs", "Console.WriteLine cannot be used inside an if block", "stock must be declared as const"], "B"],
  ["A user types abc when the program below asks for a number. What happens?", "try\n{\n    int n = int.Parse(Console.ReadLine());\n    Console.WriteLine(100 / n);\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine(\"Cannot divide by zero\");\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Not a valid number\");\n}", ["The DivideByZeroException block runs", "The program crashes because neither catch block matches", "Both catch blocks run, one after the other", "The FormatException block runs and prints \"Not a valid number\""], "D"],
  ["A banking app opens a log file in a try block. The file must be closed whether or not an exception occurs. Where should the code that closes the file go?", "", ["At the end of the try block, after writing", "In a finally block", "Only in the catch block", "Before the try block starts"], "B"],
  ["A cinema app shows a menu (Book, Cancel, Exit). The menu must appear at least once and repeat until the user chooses Exit. Which loop is the most suitable?", "", ["do-while", "for", "foreach", "A for loop that runs exactly three times"], "A"]
];

function createSet1Form() {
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

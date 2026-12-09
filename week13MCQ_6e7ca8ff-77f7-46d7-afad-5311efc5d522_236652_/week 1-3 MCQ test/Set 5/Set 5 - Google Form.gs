/**
 * CS6004NP Application Development - Week 1-3 MCQ Test (Set 5)
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file and click Save.
 *   3. Choose createSet5Form in the function list and click Run.
 *      Approve the permissions the first time it asks.
 *   4. Open View > Logs (or Execution log) to get the student link and the edit link.
 *
 * The form is created as a quiz: 20 questions x 2 marks = 40 marks, and the
 * score is released to the student immediately after they submit.
 */

const SET_NUMBER = 5;
const MARKS_PER_QUESTION = 2;

// Each question: [question text, code (or ""), [option A, B, C, D], correct letter]
const QUESTIONS = [
  ["According to the C# version history, which pairing of C# and .NET versions is correct?", "", ["C# 12 with .NET 8", "C# 12 with .NET 10", "C# 14 with .NET 8", "C# 1.0 with .NET 5"], "A"],
  ["Which tool is listed for containerisation in the software setup for this module?", "", ["NuGet", "Rider", "Docker", "CLR"], "C"],
  ["What is the purpose of the .NET SDK?", "", ["It is a text editor for writing C# code", "It is a database for storing application data", "It is a C# keyword used to start a program", "It provides the tools, such as the compiler and the dotnet CLI, needed to build and run .NET applications"], "D"],
  ["Which C# feature lets a program wait for slow operations, such as network calls, without blocking?", "", ["Generics", "LINQ", "async/await", "Garbage collection"], "C"],
  ["A student runs dotnet run in their Documents folder and gets an error that no project could be found. What is the most likely cause?", "", ["They have not moved (cd) into the project folder that contains the .csproj file", "dotnet run only works inside Visual Studio", "Program.cs must be renamed before running", "The .NET SDK works only on Windows"], "A"],
  ["Which Dictionary<TKey, TValue> method gets a value safely, without throwing an exception when the key is missing?", "", ["ContainsKey", "TryGetValue", "Remove", "Add"], "B"],
  ["What is the main benefit of generic collections such as List<string>?", "", ["They are always faster than arrays", "They can store values of any type in the same list", "The compiler checks the type of every item added, giving type safety without casting", "They do not use any memory"], "C"],
  ["Which statement describes a key difference between an array and a List<T>?", "", ["An array can only store strings", "A List<T> cannot be used with foreach", "Arrays start at index 1, while lists start at index 0", "A List<T> can grow or shrink, while an array has a fixed size once it is created"], "D"],
  ["What is the output of the following code?", "string[] cities = { \"Pokhara\", \"Kathmandu\", \"Itahari\" };\nArray.Reverse(cities);\nConsole.WriteLine(cities[0]);", ["Pokhara", "Kathmandu", "Itahari", "A compile error"], "C"],
  ["What is the output of the following code?", "Dictionary<int, string> students = new()\n{\n    { 1, \"Sita\" },\n    { 2, \"Hari\" }\n};\nConsole.WriteLine(students.ContainsKey(3));\nConsole.WriteLine(students.Count);", ["True, then 2", "False, then 2", "False, then 3", "A KeyNotFoundException"], "B"],
  ["The following top-level statements do not compile. Why?", "public string Greeting = \"Hi\";\nConsole.WriteLine(Greeting);", ["Greeting must be written in camelCase", "A string cannot be printed with Console.WriteLine", "Top-level statements still need a Main method", "Access modifiers such as public cannot be used in top-level statements"], "D"],
  ["A school app must find a student's name quickly from their unique roll number. Which collection is the most suitable?", "", ["List<string>", "Dictionary<int, string>", "string[]", "Stack<string>"], "B"],
  ["Which statement about the while loop is correct?", "", ["The condition is checked before each iteration, so the body may not run at all", "The body always runs at least once", "It can only be used to loop over collections", "It must always use a counter variable"], "A"],
  ["What is the output of the following code?", "int x = 8;\nint y = 3;\nbool result = (x > 5) || (y > 5);\nConsole.WriteLine(!result);", ["True", "False", "1", "A compile error"], "B"],
  ["What is the output of the following code?", "string? city = \"Butwal\";\ncity ??= \"Kathmandu\";\nConsole.WriteLine(city);", ["Kathmandu", "Butwal", "null", "ButwalKathmandu"], "B"],
  ["How many times is \"Seat\" printed?", "for (int row = 1; row <= 4; row++)\n{\n    for (int col = 1; col <= 3; col++)\n    {\n        Console.WriteLine(\"Seat\");\n    }\n}", ["7", "4", "3", "12"], "D"],
  ["What is the output of the following code?", "int total = 0;\nint i = 1;\nwhile (i <= 10)\n{\n    i++;\n    if (i % 2 == 0)\n    {\n        continue;\n    }\n    total += i;\n}\nConsole.WriteLine(total);", ["25", "24", "35", "30"], "C"],
  ["The second line throws a NullReferenceException. Why?", "string? comment = null;\nint length = comment.Length;", ["Length only works on arrays, not strings", "An int cannot store the length of a string", "A string? variable cannot be assigned null", "comment is null, so there is no string object whose Length can be read"], "D"],
  ["A program needs the maximum mark (always 100, known when the code is written) and the time each object was created. Which pair of declarations is the most appropriate?", "", ["const int MaxMarks = 100; and readonly DateTime CreatedAt; set in the constructor", "readonly for both values", "const for both values", "Ordinary variables for both values, so they can change"], "A"],
  ["A sensor reports temperatures from -40 to 85 degrees Celsius as whole numbers, and memory on the device is very limited. Which type is the best fit?", "", ["sbyte", "byte", "long", "decimal"], "A"]
];

function createSet5Form() {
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


namespace ClassObjectMethods
{
    class Program
    {
        static void Main()
        {
            // Task 1

            Student student1 = new Student();

            student1.Name = "Angel";
            student1.Age = 20;
            student1.Course = "Computing";

            Student student2 = new Student();

            student2.Name = "Muskan";
            student2.Age = 21;
            student2.Course = "Business";

            Student.StudentCount = 2;

            Console.WriteLine($"Student 1: {student1.Name}, {student1.Age}, {student1.Course}");
            Console.WriteLine($"Student 2: {student2.Name}, {student2.Age}, {student2.Course}");
            Console.WriteLine($"Student Count: {Student.StudentCount}");


            // ---- Task 2 ----

            Calculator calc = new Calculator();

            calc.PrintWelcome();

            int sum = calc.Add(7, 3);

            Console.WriteLine($"Add(7, 3): {sum}");

            Console.WriteLine($"Multiply(6, 4): {calc.Multiply(6, 4)}");

            Console.WriteLine($"Multiply(6): {calc.Multiply(6)}");

            Console.WriteLine();


            // -----Task 3------ 


            ParameterDemo demo = new ParameterDemo();

            // ref example
            int score = 5;

            demo.Increase(ref score);

            Console.WriteLine($"Score after Increase(ref): {score}");

            // out example
            demo.GetFullName(out string fullName);

            Console.WriteLine($"Full name from out: {fullName}");

            // params example
            Console.WriteLine($"SumAll(1, 2, 3, 4, 5): {demo.SumAll(1, 2, 3, 4, 5)}");

            Console.WriteLine();



            //-----Task 4------

            // Default constructor
            Player defaultPlayer = new Player();

            // Parameterized constructor
            Player configuredPlayer = new Player("Amina", 3, 100);

            // Display default player
            Console.WriteLine($"Default player: {defaultPlayer.PlayerName}, level {defaultPlayer.Level}, health {defaultPlayer.Health}");

            // Display configured player
            Console.WriteLine($"Configured player: {configuredPlayer.PlayerName}, level {configuredPlayer.Level}, health {configuredPlayer.Health}");

            Console.WriteLine();




            // ---- Task 5 ----

            // Ask the user to enter a day
            Console.Write("Enter a day (e.g. Sunday): ");

            string? dayInput = Console.ReadLine();

            string day = dayInput?.Trim() ?? "";

            // Check whether it is a weekday or weekend
            DayType dayType =
                day.Equals("Friday", StringComparison.OrdinalIgnoreCase) ||
                day.Equals("Saturday", StringComparison.OrdinalIgnoreCase)
                    ? DayType.Weekend
                    : DayType.Weekday;

            Console.WriteLine($"It is: {dayType}");

            // Create first book
            Book firstBook = new Book("angel and devil", "smile", 12000);

            // Copy the book and change its title and price
            Book secondBook = firstBook with
            {
                Title = "angel and devil",
                Price = 12000
            };

            // Display both books
            Console.WriteLine($"First book: {firstBook}");

            Console.WriteLine($"Second book: {secondBook}");

            // Deconstruct the second book
            (string title, string author, double price) = secondBook;

            Console.WriteLine($"Deconstructed: {title} | {author} | {price}");

            Console.WriteLine();


            //----Task 6------

            int marks = 85;
            int total = 100;

            // Buggy calculation
            double buggyPercentage = marks / total * 100;

            // Correct calculation
            double correctPercentage = (double)marks / total * 100;

            Console.WriteLine($"Buggy Percentage: {buggyPercentage}");
            Console.WriteLine($"Correct Percentage: {correctPercentage:F2}%");




        }
    }
}



namespace ClassObjectMethods
{
    public class Calculator
    {
        // Method 1: void
        public void PrintWelcome()
        {
            Console.WriteLine("Welcome to the Calculator");
        }

        // Method 2: int
        public int Add(int num1, int num2)
        {
            return num1 + num2;
        }

        // Method 3: optional parameter
        public int Multiply(int num1, int num2 = 1)
        {
            return num1 * num2;
        }
    }
}

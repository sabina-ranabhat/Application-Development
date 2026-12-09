
namespace ClassObjectMethods
{
    public class ParameterDemo
    {
        // Method 1: ref
        public void Increase(ref int number)
        {
            number = number + 10;
        }

        // Method 2: out
        public void GetFullName(out string fullname)
        {
            fullname = "Muskan Ranabhat";
        }

        // Method 3: params
        public int SumAll(params int[] numbers)
        {
            int sum = 0;

            foreach (int number in numbers)
            {
                sum = sum + number;
            }

            return sum;
        }
    }
}

namespace PersonalDetails
{
    public class Program
    {
        static void Main(string[] args)
        {
            string name = "Muskan Ranabhat";
            string address = "Lekhnath";
            string contactNumber = "987555433223";
            string email = "muskanranabhat@gmail.com";
            string college = "Informatics College";
            string course = "BIT";
            int yearOfStudy = 2023;

           
            Console.WriteLine("========== Personal Details ==========");
            Console.WriteLine($"Name          : {name}");
            Console.WriteLine($"Address       : {address}");
            Console.WriteLine($"Contact Number: {contactNumber}");
            Console.WriteLine($"Email         : {email}");
            Console.WriteLine($"College       : {college}");
            Console.WriteLine($"Course        : {course}");
            Console.WriteLine($"Year of Study : {yearOfStudy}");
        }
    }
}

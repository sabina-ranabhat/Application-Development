
namespace OOPPrinciples
{
    class Program
    {
        static void Main()
        {
            // =================================
            // TASK 1: ENCAPSULATION
            // =================================

            Console.WriteLine("===== TASK 1: ENCAPSULATION =====");

            BankAccount account =
                new BankAccount("ACC-1001", 500);

            Console.WriteLine(
                $"Account: {account.AccountNumber}, Balance: {account.Balance:C}");

            account.Deposit(250);
            account.Withdraw(100);
            account.Withdraw(1000);
            account.Deposit(-50);

            Console.WriteLine(
                $"Final balance: {account.Balance:C}");

            Console.WriteLine();


            // =================================
            // TASK 2: INHERITANCE
            // =================================

            Console.WriteLine("===== TASK 2: INHERITANCE =====");

            VehicleDemo.Car car =
                new VehicleDemo.Car();

            car.Brand = "Toyota";
            car.Speed = 180;
            car.Seats = 5;

            VehicleDemo.Motorcycle motorcycle =
                new VehicleDemo.Motorcycle();

            motorcycle.Brand = "Yamaha";
            motorcycle.Speed = 220;
            motorcycle.HasFairing = true;

            car.Start();
            car.DisplayInfo();
            car.Stop();

            Console.WriteLine();

            motorcycle.Start();
            motorcycle.DisplayInfo();
            motorcycle.Stop();

            Console.WriteLine();


            // =================================
            // TASK 3: POLYMORPHISM
            // =================================

            Console.WriteLine("===== TASK 3: POLYMORPHISM =====");

            // Method Overloading

            Printer printer = new Printer();

            printer.Print("Hello from Print(string)");
            printer.Print(42);
            printer.Print("Repeat me", 3);

            Console.WriteLine();

            // Method Overriding

            NepaliTeacher nepali = new NepaliTeacher();

            nepali.Name = "Hari";
            nepali.Teaching();
            nepali.SalaryInfo();

            EnglishTeacher english = new EnglishTeacher();

            english.Name = "Emma";
            english.Teaching();
            english.SalaryInfo();

            Console.WriteLine();


            // =================================
            // TASK 4: ABSTRACTION
            // =================================

            Console.WriteLine("===== TASK 4: ABSTRACTION =====");

            AbstractionDemo.Car abstractCar =
                new AbstractionDemo.Car();

            AbstractionDemo.Bike abstractBike =
                new AbstractionDemo.Bike();

            abstractCar.Display();
            abstractCar.StartEngine();
            abstractCar.StopEngine();

            Console.WriteLine();

            abstractBike.Display();
            abstractBike.StartEngine();
            abstractBike.StopEngine();

            Console.WriteLine();


            // =================================
            // TASK 5: COMBINED OOP
            // =================================

            Console.WriteLine("===== TASK 5: COMBINED OOP =====");

            ElectronicsStore store =
                new ElectronicsStore();

            Laptop laptop = new Laptop("Dell", 999.99);

            Smartphone phone =
                new Smartphone("Samsung", 699.50);

            store.AddDevice(laptop);
            store.AddDevice(phone);

            store.ShowAllDeviceDetails();

            Console.WriteLine();

            store.RemoveDevice(phone);

            store.ShowAllDeviceDetails();


            Console.WriteLine();
            Console.WriteLine("All five tasks completed!");
        }
    }
}

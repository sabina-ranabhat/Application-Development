
namespace OOPPrinciples
{
    public class BankAccount
    {
        // Private fields
        private string accountNumber;
        private double balance;

        // Constructor
        public BankAccount(string accountNumber, double openingBalance)
        {
            this.accountNumber = accountNumber;

            if (openingBalance <= 0)
            {
                Console.WriteLine("Opening balance must be positive.");
                balance = 0;
            }
            else
            {
                balance = openingBalance;
            }
        }

        // AccountNumber property
        public string AccountNumber
        {
            get { return accountNumber; }
        }

        // Balance property
        public double Balance
        {
            get { return balance; }
            private set
            {
                if (value <= 0)
                {
                    Console.WriteLine("Balance cannot be negative or zero.");
                }
                else
                {
                    balance = value;
                }
            }
        }

        // Deposit method
        public void Deposit(double amount)
        {
            if (amount <= 0)
            {
                Console.WriteLine("Deposit rejected: amount must be positive.");
                return;
            }

            balance = balance + amount;

            Console.WriteLine($"Deposited {amount:C}. New balance: {balance:C}");
        }

        // Withdraw method
        public void Withdraw(double amount)
        {
            if (amount <= 0)
            {
                Console.WriteLine("Withdrawal rejected: amount must be positive.");
                return;
            }

            if (amount > balance)
            {
                Console.WriteLine("Withdrawal rejected: insufficient funds.");
                return;
            }

            balance = balance - amount;

            Console.WriteLine($"Withdrew {amount:C}. New balance: {balance:C}");
        }
    }
}

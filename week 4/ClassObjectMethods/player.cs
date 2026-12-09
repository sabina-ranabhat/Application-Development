
namespace ClassObjectMethods
{
    public class Player
    {
        // Instance fields
        public string PlayerName = "Unknown";
        public int Level = 1;
        public int Health = 100;

        // Default constructor
        public Player()
        {
            Console.WriteLine("Default constructor has been called");
        }

        // Parameterized constructor
        public Player(string playerName, int level, int health)
        {
            PlayerName = playerName;
            Level = level;
            Health = health;
        }
    }
}

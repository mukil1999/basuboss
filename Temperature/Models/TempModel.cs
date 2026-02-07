namespace Temperature.Models
{
    public class TempModel
    {
       public decimal ? celcius { get; set; }

        public decimal ? farenheit {  get; set; }

        public DateTime date { get; set; }= DateTime.Now;

        public void c2f()
        {
            farenheit = celcius * 9 / 5 + 32;
        }
        public void c2f3()
        { 
        }
        public void rahul()
        {

        }
        public void dil()
        {

        }
    }
}

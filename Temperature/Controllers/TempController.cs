using Microsoft.AspNetCore.Mvc;
using Temperature.Models;



namespace Temperature.Controllers
{
    public class TempController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public IActionResult checking(decimal? Celcius)
        {
            if (Celcius == null)
            {
                return Json(new { success = false, error = "Enter correct number" });
            }

            var res = new TempModel { celcius = Celcius };
            res.c2f();

            return Json(new {
                success = true,
                celcius = res.celcius,
                farenheit = res.farenheit,
                //date = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")
                date = res.date.ToString("yyyy-MM-dd HH:mm:ss")

            });
        }
        // maser class
        public void boss()
        {

        }



    }
}

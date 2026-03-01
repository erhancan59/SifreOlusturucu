using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using sifreOlusturucu.Models;

namespace sifreOlusturucu.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        // Constructor: _logger burada atanýyor, böylece "null" hatasý almazsýn
        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        // Ana Sayfa (Þifre üretme yerimiz)
        public IActionResult Index()
        {
            return View();
        }

        // Bilgi Sayfasý (Google onayý için gerekli olan sayfa)
        // HATA NOTU: Metot isminde boþluk olmaz, BilgiRehberi yaptýk.
        public IActionResult BilgiRehberi()
        {
            return View();
        }

        // Gizlilik Sayfasý
        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
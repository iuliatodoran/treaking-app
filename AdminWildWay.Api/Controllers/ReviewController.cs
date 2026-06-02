using Microsoft.AspNetCore.Mvc;

namespace AdminWildWay.Api.Controllers
{
    public class ReviewController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

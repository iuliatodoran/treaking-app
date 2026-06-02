using Microsoft.AspNetCore.Mvc;
using AdminWildWay.Api.Data;
using AdminWildWay.Api.DTOs;
using AdminWildWay.Api.Models;
using BCrypt.Net;
using Microsoft.EntityFrameworkCore;

namespace AdminWildWay.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/auth/register
        [HttpPost("register")]
        public async Task<IActionResult> Register(UserRegisterDto dto)
        {
            Console.WriteLine($"REGISTER received: {dto.Username} | {dto.Email}");

            try
            {
                if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
                {
                    Console.WriteLine("Email deja folosit.");
                    return BadRequest("Emailul este deja folosit.");
                }

                var user = new User
                {
                    Username = dto.Username,
                    Email = dto.Email,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                    CreatedAt = DateTime.UtcNow
                };

                _context.Users.Add(user);
                await _context.SaveChangesAsync();

                Console.WriteLine("Utilizator salvat cu succes.");
                return Ok(new { user.Id, user.Username, user.Email });
            }
            catch (Exception ex)
            {
                Console.WriteLine("EXCEPȚIE în Register: " + ex.Message);
                return StatusCode(500, "Eroare server: " + ex.Message);
            }
        }


        // POST: api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login(UserLoginDto dto)
        {
            Console.WriteLine($"LOGIN încercare: {dto.Email}");

            try
            {
                if (dto == null || string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
                {
                    Console.WriteLine("DTO incomplet.");
                    return BadRequest("Date invalide.");
                }

                var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
                if (user == null)
                {
                    Console.WriteLine("Email inexistent.");
                    return Unauthorized("Email sau parolă incorectă.");
                }

                if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                {
                    Console.WriteLine("Parolă greșită.");
                    return Unauthorized("Email sau parolă incorectă.");
                }

                Console.WriteLine("Autentificare reușită.");
                return Ok(new { user.Id, user.Username, user.Email });
            }
            catch (Exception ex)
            {
                Console.WriteLine("EXCEPȚIE în Login: " + ex.Message);
                return StatusCode(500, "Eroare server: " + ex.Message);
            }
        }
    }
}



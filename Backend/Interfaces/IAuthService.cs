using EmployeeManagement.API.DTOs;

namespace EmployeeManagement.API.Interfaces;

public interface IAuthService
{
    Task<string> RegisterAsync(RegisterDto dto);
    Task<LoginResponseDto?> LoginAsync(LoginDto dto);
}
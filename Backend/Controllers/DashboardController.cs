using EmployeeManagement.API.Data;
using EmployeeManagement.API.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("statistics")]
    public async Task<IActionResult> GetStatistics()
    {
        var totalEmployees = await _context.Employees.CountAsync();

        var totalDepartments = await _context.Departments.CountAsync();

        var activeEmployees = await _context.Employees
            .CountAsync(e => e.IsActive == true);

        var averageSalary = await _context.Employees
            .AverageAsync(e => (decimal?)e.Salary) ?? 0;

        var result = new DashboardDto
        {
            TotalEmployees = totalEmployees,
            TotalDepartments = totalDepartments,
            ActiveEmployees = activeEmployees,
            AverageSalary = averageSalary
        };

        return Ok(result);
    }
}
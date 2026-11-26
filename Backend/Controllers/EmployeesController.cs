using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeService _employeeService;

    public EmployeesController(IEmployeeService employeeService)
    {
        _employeeService = employeeService;
    }

    // GET: api/employees
    [HttpGet]
    //public async Task<IActionResult> GetAll()
    //{
    //    var employees = await _employeeService.GetAllAsync();

    //    return Ok(employees);
    //}

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] EmployeeFilterDto filter)
    {
        var employees = await _employeeService.GetAllAsync(filter);

        return Ok(employees);
    }



    // GET: api/employees/1
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var employee = await _employeeService.GetByIdAsync(id);

        if (employee == null)
        {
            return NotFound(new
            {
                message = "Employee not found."
            });
        }

        return Ok(employee);
    }

    // POST: api/employees
    [HttpPost]
    public async Task<IActionResult> Create(CreateEmployeeDto dto)
    {
        var result = await _employeeService.CreateAsync(dto);

        if (result.Error != null)
        {
            return Conflict(new
            {
                message = result.Error
            });
        }

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Employee!.EmployeeId },
            result.Employee);
    }

    // PUT: api/employees/1
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(
        int id,
        UpdateEmployeeDto dto)
    {
        var result = await _employeeService.UpdateAsync(id, dto);

        if (result.Employee == null && result.Error == null)
        {
            return NotFound(new
            {
                message = "Employee not found."
            });
        }

        if (result.Error != null)
        {
            return Conflict(new
            {
                message = result.Error
            });
        }

        return Ok(result.Employee);
    }

    // DELETE: api/employees/1
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        bool deleted = await _employeeService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound(new
            {
                message = "Employee not found."
            });
        }

        return Ok(new
        {
            message = "Employee deleted successfully."
        });
    }
}
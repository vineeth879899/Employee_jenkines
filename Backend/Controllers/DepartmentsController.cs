using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DepartmentsController : ControllerBase
{
    private readonly IDepartmentService _departmentService;

    public DepartmentsController(IDepartmentService departmentService)
    {
        _departmentService = departmentService;
    }

    // GET: api/departments
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var departments = await _departmentService.GetAllAsync();

        return Ok(departments);
    }

    // GET: api/departments/1
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var department = await _departmentService.GetByIdAsync(id);

        if (department == null)
        {
            return NotFound(new
            {
                message = "Department not found."
            });
        }

        return Ok(department);
    }

    // POST: api/departments
    [HttpPost]
    public async Task<IActionResult> Create(CreateDepartmentDto dto)
    {
        var result = await _departmentService.CreateAsync(dto);

        if (result.Error != null)
        {
            return Conflict(new
            {
                message = result.Error
            });
        }

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Department!.DepartmentId },
            result.Department);
    }

    // PUT: api/departments/1
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(
        int id,
        UpdateDepartmentDto dto)
    {
        var result = await _departmentService.UpdateAsync(id, dto);

        if (result.Department == null && result.Error == null)
        {
            return NotFound(new
            {
                message = "Department not found."
            });
        }

        if (result.Error != null)
        {
            return Conflict(new
            {
                message = result.Error
            });
        }

        return Ok(result.Department);
    }

    // DELETE: api/departments/1
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var result = await _departmentService.DeleteAsync(id);

        if (result.Error != null)
        {
            return Conflict(new
            {
                message = result.Error
            });
        }

        if (!result.Success)
        {
            return NotFound(new
            {
                message = "Department not found."
            });
        }

        return Ok(new
        {
            message = "Department deleted successfully."
        });
    }
}
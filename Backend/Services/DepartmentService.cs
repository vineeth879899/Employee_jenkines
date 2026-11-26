using EmployeeManagement.API.Data;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Services;

public class DepartmentService : IDepartmentService
{
    private readonly ApplicationDbContext _context;

    public DepartmentService(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET ALL DEPARTMENTS
    public async Task<List<DepartmentDto>> GetAllAsync()
    {
        return await _context.Departments
            .AsNoTracking()
            .Select(d => new DepartmentDto
            {
                DepartmentId = d.DepartmentId,
                DepartmentName = d.DepartmentName,
                IsActive = d.IsActive,
                EmployeeCount = d.Employees.Count()
            })
            .ToListAsync();
    }

    // GET DEPARTMENT BY ID
    public async Task<DepartmentDto?> GetByIdAsync(int id)
    {
        return await _context.Departments
            .AsNoTracking()
            .Where(d => d.DepartmentId == id)
            .Select(d => new DepartmentDto
            {
                DepartmentId = d.DepartmentId,
                DepartmentName = d.DepartmentName,
                IsActive = d.IsActive,
                EmployeeCount = d.Employees.Count()
            })
            .FirstOrDefaultAsync();
    }

    // CREATE DEPARTMENT
    public async Task<(DepartmentDto? Department, string? Error)> CreateAsync(
        CreateDepartmentDto dto)
    {
        string departmentName = dto.DepartmentName.Trim();

        bool exists = await _context.Departments
            .AnyAsync(d => d.DepartmentName.ToLower() == departmentName.ToLower());

        if (exists)
        {
            return (null, "Department already exists.");
        }

        var department = new Department
        {
            DepartmentName = departmentName,
            IsActive = dto.IsActive
        };

        _context.Departments.Add(department);

        await _context.SaveChangesAsync();

        return (await GetByIdAsync(department.DepartmentId), null);
    }

    // UPDATE DEPARTMENT
    public async Task<(DepartmentDto? Department, string? Error)> UpdateAsync(
        int id,
        UpdateDepartmentDto dto)
    {
        var department = await _context.Departments
            .FirstOrDefaultAsync(d => d.DepartmentId == id);

        if (department == null)
        {
            return (null, null);
        }

        string departmentName = dto.DepartmentName.Trim();

        bool duplicateExists = await _context.Departments
            .AnyAsync(d => d.DepartmentId != id &&
                           d.DepartmentName.ToLower() == departmentName.ToLower());

        if (duplicateExists)
        {
            return (null, "Department name already exists.");
        }

        department.DepartmentName = departmentName;
        department.IsActive = dto.IsActive;

        await _context.SaveChangesAsync();

        return (await GetByIdAsync(id), null);
    }

    // DELETE DEPARTMENT
    public async Task<(bool Success, string? Error)> DeleteAsync(int id)
    {
        var department = await _context.Departments
            .FirstOrDefaultAsync(d => d.DepartmentId == id);

        if (department == null)
        {
            return (false, null);
        }

        bool hasEmployees = await _context.Employees
            .AnyAsync(e => e.DepartmentId == id);

        if (hasEmployees)
        {
            return (false, "Cannot delete department because employees are assigned to it.");
        }

        _context.Departments.Remove(department);

        await _context.SaveChangesAsync();

        return (true, null);
    }
}
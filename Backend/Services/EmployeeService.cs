using EmployeeManagement.API.Data;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Services;

public class EmployeeService : IEmployeeService
{
    private readonly ApplicationDbContext _context;

    public EmployeeService(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET ALL EMPLOYEES
    //public async Task<List<EmployeeDto>> GetAllAsync()
    //{
    //    return await _context.Employees
    //        .AsNoTracking()
    //        .Include(e => e.Department)
    //        .Select(e => new EmployeeDto
    //        {
    //            EmployeeId = e.EmployeeId,
    //            Name = e.Name,
    //            Email = e.Email,
    //            Phone = e.Phone,
    //            Salary = e.Salary,
    //            JoiningDate = e.JoiningDate,
    //            IsActive = e.IsActive,
    //            DepartmentId = e.DepartmentId,
    //            DepartmentName = e.Department != null
    //                ? e.Department.DepartmentName
    //                : ""
    //        })
    //        .ToListAsync();
    //}


    public async Task<PagedResponseDto<EmployeeDto>> GetAllAsync(
    EmployeeFilterDto filter)
    {
        var query = _context.Employees
            .AsNoTracking()
            .Include(e => e.Department)
            .AsQueryable();

        // SEARCH
        if (!string.IsNullOrWhiteSpace(filter.Search))
        {
            query = query.Where(e =>
                e.Name.Contains(filter.Search) ||
                e.Email.Contains(filter.Search));
        }

        // DEPARTMENT FILTER
        if (filter.DepartmentId.HasValue)
        {
            query = query.Where(e =>
                e.DepartmentId == filter.DepartmentId.Value);
        }

        // ACTIVE STATUS FILTER
        if (filter.IsActive.HasValue)
        {
            query = query.Where(e =>
                e.IsActive == filter.IsActive.Value);
        }

        // MINIMUM SALARY
        if (filter.MinSalary.HasValue)
        {
            query = query.Where(e =>
                e.Salary >= filter.MinSalary.Value);
        }

        // MAXIMUM SALARY
        if (filter.MaxSalary.HasValue)
        {
            query = query.Where(e =>
                e.Salary <= filter.MaxSalary.Value);
        }

        // TOTAL RECORDS BEFORE PAGINATION
        int totalRecords = await query.CountAsync();

        // SORTING
        bool descending = filter.SortDirection.Equals(
            "DESC",
            StringComparison.OrdinalIgnoreCase);

        query = filter.SortBy.ToLower() switch
        {
            "salary" => descending
                ? query.OrderByDescending(e => e.Salary)
                : query.OrderBy(e => e.Salary),

            "email" => descending
                ? query.OrderByDescending(e => e.Email)
                : query.OrderBy(e => e.Email),

            "joiningdate" => descending
                ? query.OrderByDescending(e => e.JoiningDate)
                : query.OrderBy(e => e.JoiningDate),

            "department" => descending
                ? query.OrderByDescending(e => e.Department!.DepartmentName)
                : query.OrderBy(e => e.Department!.DepartmentName),

            _ => descending
                ? query.OrderByDescending(e => e.Name)
                : query.OrderBy(e => e.Name)
        };

        // PAGINATION
        int pageNumber = filter.PageNumber < 1
            ? 1
            : filter.PageNumber;

        int pageSize = filter.PageSize is < 1 or > 100
            ? 10
            : filter.PageSize;

        var employees = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .Select(e => new EmployeeDto
            {
                EmployeeId = e.EmployeeId,
                Name = e.Name,
                Email = e.Email,
                Phone = e.Phone,
                Salary = e.Salary,
                JoiningDate = e.JoiningDate,
                IsActive = e.IsActive,
                DepartmentId = e.DepartmentId,
                DepartmentName = e.Department != null
                    ? e.Department.DepartmentName
                    : string.Empty
            })
            .ToListAsync();

        return new PagedResponseDto<EmployeeDto>
        {
            Data = employees,
            TotalRecords = totalRecords,
            PageNumber = pageNumber,
            PageSize = pageSize,
            TotalPages = (int)Math.Ceiling(
                (double)totalRecords / pageSize)
        };
    }

    // GET EMPLOYEE BY ID
    public async Task<EmployeeDto?> GetByIdAsync(int id)
    {
        return await _context.Employees
            .AsNoTracking()
            .Include(e => e.Department)
            .Where(e => e.EmployeeId == id)
            .Select(e => new EmployeeDto
            {
                EmployeeId = e.EmployeeId,
                Name = e.Name,
                Email = e.Email,
                Phone = e.Phone,
                Salary = e.Salary,
                JoiningDate = e.JoiningDate,
                IsActive = e.IsActive,
                DepartmentId = e.DepartmentId,
                DepartmentName = e.Department != null
                    ? e.Department.DepartmentName
                    : ""
            })
            .FirstOrDefaultAsync();
    }

    // CREATE EMPLOYEE
    public async Task<(EmployeeDto? Employee, string? Error)> CreateAsync(
        CreateEmployeeDto dto)
    {
        // Check department
        bool departmentExists = await _context.Departments
            .AnyAsync(d => d.DepartmentId == dto.DepartmentId);

        if (!departmentExists)
        {
            return (null, "Department does not exist.");
        }

        // Check duplicate email
        bool emailExists = await _context.Employees
            .AnyAsync(e => e.Email == dto.Email);

        if (emailExists)
        {
            return (null, "Employee email already exists.");
        }

        var employee = new Employee
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Salary = dto.Salary,
            JoiningDate = dto.JoiningDate,
            IsActive = dto.IsActive,
            DepartmentId = dto.DepartmentId
        };

        _context.Employees.Add(employee);

        await _context.SaveChangesAsync();

        var createdEmployee = await GetByIdAsync(employee.EmployeeId);

        return (createdEmployee, null);
    }

    // UPDATE EMPLOYEE
    public async Task<(EmployeeDto? Employee, string? Error)> UpdateAsync(
        int id,
        UpdateEmployeeDto dto)
    {
        var employee = await _context.Employees
            .FirstOrDefaultAsync(e => e.EmployeeId == id);

        if (employee == null)
        {
            return (null, null);
        }

        // Validate department
        bool departmentExists = await _context.Departments
            .AnyAsync(d => d.DepartmentId == dto.DepartmentId);

        if (!departmentExists)
        {
            return (null, "Department does not exist.");
        }

        // Check duplicate email excluding current employee
        bool emailExists = await _context.Employees
            .AnyAsync(e => e.Email == dto.Email &&
                           e.EmployeeId != id);

        if (emailExists)
        {
            return (null, "Employee email already exists.");
        }

        employee.Name = dto.Name;
        employee.Email = dto.Email;
        employee.Phone = dto.Phone;
        employee.Salary = dto.Salary;
        employee.JoiningDate = dto.JoiningDate;
        employee.IsActive = dto.IsActive;
        employee.DepartmentId = dto.DepartmentId;

        await _context.SaveChangesAsync();

        return (await GetByIdAsync(id), null);
    }

    // DELETE EMPLOYEE
    public async Task<bool> DeleteAsync(int id)
    {
        var employee = await _context.Employees
            .FirstOrDefaultAsync(e => e.EmployeeId == id);

        if (employee == null)
        {
            return false;
        }

        _context.Employees.Remove(employee);

        await _context.SaveChangesAsync();

        return true;
    }
}
using EmployeeManagement.API.DTOs;

namespace EmployeeManagement.API.Interfaces;

public interface IDepartmentService
{
    Task<List<DepartmentDto>> GetAllAsync();

    Task<DepartmentDto?> GetByIdAsync(int id);

    Task<(DepartmentDto? Department, string? Error)> CreateAsync(
        CreateDepartmentDto dto);

    Task<(DepartmentDto? Department, string? Error)> UpdateAsync(
        int id,
        UpdateDepartmentDto dto);

    Task<(bool Success, string? Error)> DeleteAsync(int id);
}
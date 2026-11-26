using EmployeeManagement.API.DTOs;

namespace EmployeeManagement.API.Interfaces;

public interface IEmployeeService
{
    //Task<List<EmployeeDto>> GetAllAsync();
    Task<PagedResponseDto<EmployeeDto>> GetAllAsync(EmployeeFilterDto filter);

    Task<EmployeeDto?> GetByIdAsync(int id);

    Task<(EmployeeDto? Employee, string? Error)> CreateAsync(CreateEmployeeDto dto);

    Task<(EmployeeDto? Employee, string? Error)> UpdateAsync(int id,UpdateEmployeeDto dto);

    Task<bool> DeleteAsync(int id);
}
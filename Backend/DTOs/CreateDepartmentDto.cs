using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.DTOs;

public class CreateDepartmentDto
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string DepartmentName { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;
}
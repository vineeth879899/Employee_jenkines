namespace EmployeeManagement.API.DTOs;

public class EmployeeFilterDto
{
    public string? Search { get; set; }

    public int? DepartmentId { get; set; }

    public bool? IsActive { get; set; }

    public decimal? MinSalary { get; set; }

    public decimal? MaxSalary { get; set; }

    public int PageNumber { get; set; } = 1;

    public int PageSize { get; set; } = 10;

    public string SortBy { get; set; } = "Name";

    public string SortDirection { get; set; } = "ASC";
}
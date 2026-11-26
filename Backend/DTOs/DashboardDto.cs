namespace EmployeeManagement.API.DTOs
{
    public class DashboardDto
    {
        public int TotalEmployees { get; set; }

        public int TotalDepartments { get; set; }

        public int ActiveEmployees { get; set; }

        public decimal AverageSalary { get; set; }
    }
}

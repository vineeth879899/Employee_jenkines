import { Component } from '@angular/core';
import { OnInit } from '@angular/core';

import {
  Employee,
  EmployeeFilter,
  PagedResponse
} from '../../models/employee';

import { EmployeeService } from '../../core/services/employee.service';
import { DepartmentService } from '../../core/services/department.service';
import { Department } from '../../models/department';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeDialog } from '../employee-dialog/employee-dialog';

@Component({
  selector: 'app-employees',
  standalone: false,
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees implements OnInit {
  employees: Employee[] = [];
  departments: Department[] = [];

  displayedColumns: string[] = [
    'employeeId',
    'name',
    'email',
    'phone',
    'salary',
    'departmentName',
    'joiningDate',
    'status',
    'actions'
  ];

  loading = false;
  errorMessage = '';

  search = '';
  departmentId: number | null = null;
  isActive: boolean | null = null;
  minSalary: number | null = null;
  maxSalary: number | null = null;

  pageNumber = 1;
  pageSize = 10;

  totalRecords = 0;
  totalPages = 0;

  sortBy = 'Name';
  sortDirection = 'ASC';

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadDepartments();
    this.loadEmployees();
  }

  loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (data) => {
        this.departments = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load departments.';
      }
    });
  }

  loadEmployees(): void {

    this.loading = true;
    this.errorMessage = '';

    const filters: EmployeeFilter = {
      search: this.search || undefined,
      departmentId: this.departmentId || undefined,
      isActive: this.isActive ?? undefined,
      minSalary: this.minSalary ?? undefined,
      maxSalary: this.maxSalary ?? undefined,
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      sortBy: this.sortBy,
      sortDirection: this.sortDirection
    };

    this.employeeService.getAll(filters).subscribe({

      next: (response: PagedResponse<Employee>) => {

        this.employees = response.data;
        this.totalRecords = response.totalRecords;
        this.totalPages = response.totalPages;

        this.loading = false;
      },

      error: () => {
        this.loading = false;
        this.errorMessage = 'Unable to load employees.';
      }
    });
  }

  searchEmployees(): void {
    this.pageNumber = 1;
    this.loadEmployees();
  }

  clearFilters(): void {

    this.search = '';
    this.departmentId = null;
    this.isActive = null;
    this.minSalary = null;
    this.maxSalary = null;

    this.pageNumber = 1;

    this.loadEmployees();
  }

  changePage(page: number): void {

    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.pageNumber = page;
    this.loadEmployees();
  }

  changePageSize(size: number): void {
    this.pageSize = size;
    this.pageNumber = 1;
    this.loadEmployees();
  }

  sort(column: string): void {

    if (this.sortBy === column) {
      this.sortDirection =
        this.sortDirection === 'ASC' ? 'DESC' : 'ASC';
    } else {
      this.sortBy = column;
      this.sortDirection = 'ASC';
    }

    this.pageNumber = 1;
    this.loadEmployees();
  }

  addEmployee(): void {

    const dialogRef = this.dialog.open(EmployeeDialog, {
      width: '650px',
      maxWidth: '95vw',
      data: {
        departments: this.departments
      }
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        this.loadEmployees();
      }

    });
  }
  editEmployee(employee: Employee): void {

    const dialogRef = this.dialog.open(EmployeeDialog, {
      width: '650px',
      maxWidth: '95vw',
      data: {
        employee: employee,
        departments: this.departments
      }
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        this.loadEmployees();
      }

    });
  }

  deleteEmployee(employee: Employee): void {

    const confirmDelete = confirm(
      `Are you sure you want to delete ${employee.name}?`
    );

    if (!confirmDelete) {
      return;
    }

    this.employeeService.delete(employee.employeeId).subscribe({

      next: () => {
        alert('Employee deleted successfully.');
        this.loadEmployees();
      },

      error: () => {
        alert('Failed to delete employee.');
      }
    });
  }
}

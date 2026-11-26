import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Department } from '../../models/department';
import { DepartmentService } from '../../core/services/department.service';
import { DepartmentDialog } from '../department-dialog/department-dialog';


@Component({
  selector: 'app-departments',
  standalone: false,
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments {
  departments: Department[] = [];

  displayedColumns: string[] = [
    'departmentId',
    'departmentName',
    'employeeCount',
    'status',
    'actions'
  ];

  loading = false;
  errorMessage = '';

  constructor(
    private departmentService: DepartmentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadDepartments();
  }

  // GET Departments
  loadDepartments(): void {

    this.loading = true;
    this.errorMessage = '';

    this.departmentService.getAll().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
        this.loading = false;
      },
      error: error => {
        this.loading = false;
        this.errorMessage = 'Unable to load departments.';
        console.error(error);
      }
    });
  }

  // ADD Department
  // addDepartment(): void {

  //   const dialogRef = this.dialog.open(DepartmentDialog, {
  //     width: '500px',
  //     maxWidth: '95vw',
  //     disableClose: true
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       this.loadDepartments();
  //     }
  //   });
  // }

  // // EDIT Department
  // editDepartment(department: Department): void {

  //   const dialogRef = this.dialog.open(DepartmentDialog, {
  //     width: '500px',
  //     maxWidth: '95vw',
  //     disableClose: true,
  //     data: { department }
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       this.loadDepartments();
  //     }
  //   });
  // }

  addDepartment(): void {
    const dialogRef = this.dialog.open(DepartmentDialog, {
      width: '500px',
      maxWidth: '95vw',
      autoFocus: false,
      disableClose: true,
      data: {
        department: null
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.loadDepartments();
      }
    });
  }

  editDepartment(department: Department): void {
    const dialogRef = this.dialog.open(DepartmentDialog, {
      width: '500px',
      maxWidth: '95vw',
      autoFocus: false,
      disableClose: true,
      data: {
        department: department
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.loadDepartments();
      }
    });
  }

  // DELETE Department
  deleteDepartment(department: Department): void {

    const confirmDelete = confirm(
      `Are you sure you want to delete "${department.departmentName}"?`
    );

    if (!confirmDelete) {
      return;
    }

    this.departmentService.delete(department.departmentId).subscribe({
      next: () => {

        this.snackBar.open(
          'Department deleted successfully!',
          'Close',
          { duration: 3000 }
        );

        this.loadDepartments();
      },
      error: error => {

        const message =
          error.error?.message ||
          'Unable to delete department. It may have employees assigned.';

        this.snackBar.open(
          message,
          'Close',
          { duration: 5000 }
        );
      }
    });
  }

  // Refresh
  refresh(): void {
    this.loadDepartments();
  }
}

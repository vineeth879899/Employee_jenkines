import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { EmployeeService } from '../../core/services/employee.service';
import { Department } from '../../models/department';
import { Employee } from '../../models/employee';

export interface EmployeeDialogData {
  employee?: Employee;
  departments: Department[];
}

@Component({
  selector: 'app-employee-dialog',
  standalone: false,
  templateUrl: './employee-dialog.html',
  styleUrl: './employee-dialog.css',
})
export class EmployeeDialog implements OnInit {

  employeeForm!: FormGroup;

  isEditMode = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private dialogRef: MatDialogRef<EmployeeDialog>,
    private snackBar: MatSnackBar,

    @Inject(MAT_DIALOG_DATA)
    public data: EmployeeDialogData
  ) { }

  ngOnInit(): void {

    this.isEditMode = !!this.data.employee;

    this.employeeForm = this.fb.group({

      name: [
        this.data.employee?.name || '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100)
        ]
      ],

      email: [
        this.data.employee?.email || '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(150)
        ]
      ],

      phone: [
        this.data.employee?.phone || '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ],

      salary: [
        this.data.employee?.salary ?? null,
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      joiningDate: [
        this.data.employee?.joiningDate
          ? this.data.employee.joiningDate.substring(0, 10)
          : '',
        Validators.required
      ],

      departmentId: [
        this.data.employee?.departmentId || '',
        Validators.required
      ],

      isActive: [
        this.data.employee?.isActive ?? true
      ]

    });
  }

  saveEmployee(): void {

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const employeeData = this.employeeForm.value;

    if (this.isEditMode && this.data.employee) {

      this.employeeService.update(
        this.data.employee.employeeId,
        employeeData
      ).subscribe({

        next: () => {

          this.loading = false;

          this.snackBar.open(
            'Employee updated successfully!',
            'Close',
            { duration: 3000 }
          );

          this.dialogRef.close(true);
        },

        error: (error) => {

          this.loading = false;

          const message =
            error.error?.message ||
            'Unable to update employee.';

          this.snackBar.open(
            message,
            'Close',
            { duration: 5000 }
          );
        }
      });

    } else {

      this.employeeService.create(employeeData).subscribe({

        next: () => {

          this.loading = false;

          this.snackBar.open(
            'Employee created successfully!',
            'Close',
            { duration: 3000 }
          );

          this.dialogRef.close(true);
        },

        error: (error) => {

          this.loading = false;

          const message =
            error.error?.message ||
            'Unable to create employee.';

          this.snackBar.open(
            message,
            'Close',
            { duration: 5000 }
          );
        }
      });
    }
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

}

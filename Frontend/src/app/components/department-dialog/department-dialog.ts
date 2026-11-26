import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { DepartmentService } from '../../core/services/department.service';
import { Department } from '../../models/department';

export interface DepartmentDialogData {
  department?: Department | null;
}

@Component({
  selector: 'app-department-dialog',
  standalone: false,
  templateUrl: './department-dialog.html',
  styleUrl: './department-dialog.css',
})
export class DepartmentDialog implements OnInit {
  departmentForm!: FormGroup;
  isEditMode = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private dialogRef: MatDialogRef<DepartmentDialog>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: DepartmentDialogData
  ) { }

  ngOnInit(): void {

    this.isEditMode = !!this.data?.department;

    this.departmentForm = this.fb.group({
      departmentName: [
        this.data?.department?.departmentName ?? '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100)
        ]
      ],
      isActive: [this.data?.department?.isActive ?? true]
    });
  }

  saveDepartment(): void {

    if (this.departmentForm.invalid) {
      this.departmentForm.markAllAsTouched();
      return;
    }

    if (this.loading) {
      return;
    }

    this.loading = true;

    const payload = {
      departmentName: String(
        this.departmentForm.get('departmentName')?.value
      ).trim(),
      isActive: Boolean(
        this.departmentForm.get('isActive')?.value
      )
    };

    console.log('Department payload:', payload);

    if (this.isEditMode && this.data.department) {

      this.departmentService
        .update(this.data.department.departmentId, payload)
        .subscribe({
          next: () => {
            this.loading = false;

            this.snackBar.open(
              'Department updated successfully',
              'Close',
              { duration: 3000 }
            );

            this.dialogRef.close(true);
          },
          error: error => {
            this.loading = false;
            console.error('Update department error:', error);

            this.snackBar.open(
              error.error?.message || 'Failed to update department',
              'Close',
              { duration: 5000 }
            );
          }
        });

    } else {

      this.departmentService.create(payload).subscribe({
        next: response => {
          this.loading = false;

          console.log('Create department response:', response);

          this.snackBar.open(
            'Department added successfully',
            'Close',
            { duration: 3000 }
          );

          this.dialogRef.close(true);
        },
        error: error => {
          this.loading = false;
          console.error('Create department error:', error);

          this.snackBar.open(
            error.error?.message || 'Failed to add department',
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

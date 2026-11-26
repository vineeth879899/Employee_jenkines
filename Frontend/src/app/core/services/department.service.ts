import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    Department,
    CreateDepartment,
    UpdateDepartment
} from '../../models/department';

import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DepartmentService {

    private apiUrl = `${environment.apiUrl}/Departments`;

    constructor(private http: HttpClient) { }

    // GET: api/Departments
    getAll(): Observable<Department[]> {
        return this.http.get<Department[]>(this.apiUrl);
    }

    // GET: api/Departments/1
    getById(id: number): Observable<Department> {
        return this.http.get<Department>(`${this.apiUrl}/${id}`);
    }

    // POST: api/Departments
    create(department: CreateDepartment): Observable<Department> {
        return this.http.post<Department>(this.apiUrl, department);
    }

    // PUT: api/Departments/1
    update(id: number, department: UpdateDepartment): Observable<Department> {
        return this.http.put<Department>(
            `${this.apiUrl}/${id}`,
            department
        );
    }

    // DELETE: api/Departments/1
    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
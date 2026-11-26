import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    Employee,
    CreateEmployee,
    UpdateEmployee,
    EmployeeFilter,
    PagedResponse
} from '../../models/employee';

import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    private apiUrl = `${environment.apiUrl}/Employees`;

    constructor(private http: HttpClient) { }

    // GET: api/Employees
    getAll(filters?: EmployeeFilter): Observable<PagedResponse<Employee>> {

        let params = new HttpParams();

        if (filters) {
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params = params.set(key, value.toString());
                }
            });
        }

        return this.http.get<PagedResponse<Employee>>(
            this.apiUrl,
            { params }
        );
    }

    // GET: api/Employees/1
    getById(id: number): Observable<Employee> {
        return this.http.get<Employee>(`${this.apiUrl}/${id}`);
    }

    // POST: api/Employees
    create(employee: CreateEmployee): Observable<Employee> {
        return this.http.post<Employee>(this.apiUrl, employee);
    }

    // PUT: api/Employees/1
    update(id: number, employee: UpdateEmployee): Observable<Employee> {
        return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee);
    }

    // DELETE: api/Employees/1
    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import {
    LoginRequest,
    LoginResponse,
    RegisterRequest
} from '../../models/auth';

import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private apiUrl = `${environment.apiUrl}/Auth`;

    constructor(private http: HttpClient) { }

    // POST: api/Auth/register
    register(data: RegisterRequest): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, data);
    }

    // POST: api/Auth/login
    login(data: LoginRequest): Observable<LoginResponse> {

        return this.http.post<LoginResponse>(
            `${this.apiUrl}/login`,
            data
        ).pipe(
            tap(response => {
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response));
            })
        );
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }

    getCurrentUser(): LoginResponse | null {

        const user = localStorage.getItem('user');

        return user ? JSON.parse(user) : null;
    }

    getRole(): string | null {
        return this.getCurrentUser()?.role ?? null;
    }
}
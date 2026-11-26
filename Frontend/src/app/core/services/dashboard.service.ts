import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DashboardModel } from '../../models/dashboardModel';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    private apiUrl = 'https://localhost:7114/api/Dashboard/statistics';
    //private apiUrl = `${environment.apiUrl}/api/Dashboard/statistics`;

    constructor(private http: HttpClient) { }

    getStatistics(): Observable<DashboardModel> {
        return this.http.get<DashboardModel>(this.apiUrl);
    }
}
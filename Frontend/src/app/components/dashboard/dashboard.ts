import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardModel } from '../../models/dashboardModel';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  userName = '';

  dashboardData: DashboardModel | null = null;

  loading = true;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private dashboardService: DashboardService
  ) {
    const user = this.authService.getCurrentUser();

    this.userName = user?.fullName ?? 'User';
  }

  ngOnInit(): void {
    this.loadDashboardStatistics();
  }

  loadDashboardStatistics(): void {
    this.dashboardService.getStatistics().subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Dashboard API Error:', error);
        this.errorMessage = 'Unable to load dashboard statistics.';
        this.loading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
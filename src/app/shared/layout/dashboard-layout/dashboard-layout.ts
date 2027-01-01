import { Component } from '@angular/core';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { AuthSessionService } from '../../../core/application/services/auth-session.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css'
})
export class DashboardLayout {

  constructor(
    private router: Router,
    private authSessionService: AuthSessionService
  ) {}

  logout(): void {
    this.authSessionService.logout();

    this.router.navigate(['/login']);
  }
}
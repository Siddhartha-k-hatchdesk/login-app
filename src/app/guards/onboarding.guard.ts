import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class OnboardingGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {

    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (!token || !userStr) {
      this.router.navigate(['/login']);
      return false;
    }

    const user = JSON.parse(userStr);

    // ❌ Profile already completed → dashboard only
    if (user.IsProfileCompleted === 2) {
      this.router.navigate(['/dashboard']);
      return false;
    }

    // ✅ Allowed only if onboarding pending
    return true;
  }
}

import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');

  if (!token || !userStr) {
    this.router.navigate(['/login']);
    return false;
  }

  let user: any;

  try {
    user = JSON.parse(userStr);
  } catch {
    localStorage.clear();
    this.router.navigate(['/login']);
    return false;
  }

  if (!user.role) {
    this.router.navigate(['/select-account-type']);
    return false;
  }

  return true;
}

}

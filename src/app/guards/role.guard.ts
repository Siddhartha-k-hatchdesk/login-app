import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return false;

    const user = JSON.parse(storedUser);

    if (user.role === "Admin") {
      return true;
    }

    this.router.navigate(['/dashboard']); // Unauthorized → back to dashboard
    return false;
  }
}

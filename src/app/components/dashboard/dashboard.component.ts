import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, computed, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { jwtDecode }  from 'jwt-decode';
import { LoginServiceService } from '../../services/login-service.service';
import { MatDialog } from '@angular/material/dialog';
import { AddRoleDialogComponent } from '../../dialogBox/add-role-dialog/add-role-dialog.component';
import { filter } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  user: any ;
   isAdmin = false;
   isManager = false;
isUser = false;
   roles: any[] = [];
   isDashboardHome = true;
collapsed = signal(false);
  constructor(private router:Router,private http:HttpClient,private loginService:LoginServiceService, private dialog: MatDialog){
     this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isDashboardHome =
          this.router.url === '/dashboard' ||
          this.router.url === '/dashboard/';
      });
  }

sidenavWidth = computed(() => this.collapsed() ? '65px' : '250px');

// ngOnInit() {
//   const storedUser = localStorage.getItem("user");

//   if (!storedUser) {
//     console.warn('User not found in localStorage');
//     this.router.navigate(['/login']);
//     return;
//   }

//   this.user = JSON.parse(storedUser);

//   const role = (this.user.role || '').toLowerCase();

//   this.isAdmin = role === 'admin';
//   this.isManager = role === 'manager' || role === 'manger'; // TEMP FIX
//   this.isUser = role === 'user';
// }

ngOnInit() {
  this.syncUserAndRole();
}

private syncUserAndRole() {
  const storedUser = localStorage.getItem('user');

  if (!storedUser) {
    this.router.navigate(['/login']);
    return;
  }

  this.user = JSON.parse(storedUser);

  const role = (this.user.role || '').toLowerCase();

  this.isAdmin = role === 'admin';
  this.isManager = role === 'manager';
  this.isUser = role === 'user';

  console.log('Dashboard role resolved as:', role);
}
  
 get welcomeText(): string {
  if (!this.user) return '';

  if (this.isAdmin) return 'Welcome Admin';
  if (this.isManager) return 'Welcome Manager';
  if (this.isUser) return `Welcome ${this.user.name}`;

  return 'Welcome';
}

   logout() {
  const provider = localStorage.getItem("provider");
    const fbToken = localStorage.getItem("fb_access_token");

  localStorage.clear(); // JWT + stored user remove
  
  if (provider === "google") {
    // 🔥 Clear Google login session
    window.open("https://accounts.google.com/Logout", "_blank", "width=500,height=600");
  }
  else if (provider === "microsoft") {
    // 🔥 Clear Microsoft session
    window.open("https://login.microsoftonline.com/common/oauth2/v2.0/logout", "_blank", "width=500,height=600");
  }
   // 👉 FACEBOOK LOGOUT
  else if (provider === "facebook" && fbToken) {
    window.open(
      `https://www.facebook.com/logout.php?next=http://localhost:4200/login&access_token=${fbToken}`,
      "_blank",
      "width=500,height=600"
    );
  }

  this.router.navigate(['/login']);
}

}

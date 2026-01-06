import { Component, OnInit } from '@angular/core';
import { LoginServiceService } from '../../services/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-account-type',
  standalone: false,
  templateUrl: './select-account-type.component.html',
  styleUrl: './select-account-type.component.css'
})
export class SelectAccountTypeComponent implements OnInit{

constructor(private loginService:LoginServiceService,private router:Router) { }

ngOnInit() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (user.role) {
    this.router.navigate(['/dashboard']);
  }
}


selectRole(role: 'USER' | 'MANAGER') {

  const roleId = role === 'USER' ? 2 : 3;

  this.loginService.setAccountType(roleId).subscribe({
    next: (res: any) => {
 console.log('SetAccountType response:', res);
      // ✅ update localStorage
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        user.role = res.role; // "User" | "Manager"
        localStorage.setItem('user', JSON.stringify(user));
      }

      if (role === 'USER') {
        this.router.navigate(['/user-general-info']);
      }
      else if (role === 'MANAGER') {
        this.router.navigate(['/company-general-info']);
      }
    },
    error: err => alert(err.error || 'Failed to set role')
  });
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

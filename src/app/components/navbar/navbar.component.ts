import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(private router:Router) {}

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

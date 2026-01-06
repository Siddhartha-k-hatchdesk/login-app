import { FacebookLoginProvider, GoogleLoginProvider, MicrosoftLoginProvider, SocialAuthService,  } from '@abacritt/angularx-social-login';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginServiceService } from '../../services/login-service.service';

declare const google: any;

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit   {

  currentProvider: string = "";
  email: string = "";
  password: string = "";


  constructor(private router: Router, private authService: SocialAuthService,private loginService:LoginServiceService) {
 
  }
// ngOnInit() {
//   if (window.opener && window.location.hash) {
    
//     const hash = window.location.hash;

//     // Microsoft / Google token extract
//     let token = null;
//     if (hash.includes("access_token")) {
//       token = hash.split("access_token=")[1].split("&")[0];
//     } else if (hash.includes("id_token")) {
//       token = hash.split("id_token=")[1].split("&")[0];
//     }

//     if (token) {
//       window.opener.postMessage(
//         { type: 'authSuccess', token: token },
//         'http://localhost:4200'
//       );
//       window.close();
//     }
//   }
// }
 ngOnInit() {
    if (window.opener && window.location.hash) {

      const hash = window.location.hash.substring(1);
      const params = new URLSearchParams(hash);
      const idToken = params.get("id_token");
      const accessToken = params.get("access_token");

      if (idToken) {
      window.opener.postMessage({ type: 'authSuccess', token: idToken }, "http://localhost:4200");
      window.close();
    }

      if (accessToken) {
      window.opener.postMessage({ type: 'authSuccess', token: accessToken, provider: "facebook" }, "http://localhost:4200");
      window.close();
    }
    }
  }

ngAfterViewInit() {
  window.addEventListener(
    'message',
    (event) => {
      if (event.data.type === 'authSuccess') {
        this.handleSocialLogin(event.data);
      }
    },
    { once: true } // 🔥 IMPORTANT
  );
}

handleSocialLogin(data: any) {
  const token = data.token;
  const provider = localStorage.getItem("provider");

  if (!token || !provider) return;

  if (provider === "facebook") {
    localStorage.setItem("fb_access_token", token);
    this.loginService.facebookLogin(token).subscribe(res => {
      this.handleLogin(res);
    });
    return;
  }

  if (provider === "microsoft") {
    this.loginService.microsoftLogin(token).subscribe(res => {
      this.handleLogin(res);
    });
    return;
  }

  // default = google
  this.loginService.googleLogin(token).subscribe(res => {
    this.handleLogin(res);
  });
}

handleLogin(res: any) {

  localStorage.setItem('token', res.token);
  localStorage.setItem('user', JSON.stringify(res.user));

  if (res.user.IsProfileCompleted === 0) {
    this.router.navigate(['/select-account-type']);
    return;
  }

  if (res.user.IsProfileCompleted === 1) {
    this.router.navigate(['/user-general-info']);
    return;
  }

  // profileStatus === 2
  this.router.navigate(['/dashboard']);
}

loginWithEmail() {
  if (!this.email || !this.password) {
    alert("Enter email & password");                                                        
    return;
  }

  this.loginService.login({
    email: this.email,
    password: this.password
  }).subscribe({
    next: (res: any) => this.handleLogin(res),
    error: () => alert("Invalid email or password")
  });
}

 loginWithGoogle() {
  localStorage.setItem("provider", "google");
    window.open(
      "https://accounts.google.com/o/oauth2/v2/auth" +
      "?client_id=132745845524-pevni0ku7n3bgm20frba65iotc32ilai.apps.googleusercontent.com" +
      "&redirect_uri=http://localhost:4200/auth/callback" +
      "&response_type=id_token" +
      "&scope=openid%20email%20profile" +
      "&nonce=random123"+
      "&prompt=select_account",
      "_blank",
      "width=500,height=600"
    );
  }

loginWithMicrosoft() {
  localStorage.setItem("provider", "microsoft");
  window.open(
    "https://login.microsoftonline.com/common/oauth2/v2.0/authorize" +
    "?client_id=777a0a0a-47d4-4ee6-9b00-a80ed261f1fd" +
    "&response_type=id_token" +
    "&redirect_uri=http://localhost:4200/auth/callback" +
    "&response_mode=fragment" +
    "&scope=openid%20email%20profile" +
    "&nonce=random123",
    "_blank",
    "width=500,height=600"
  );
}


loginWithFacebook() {
  this.currentProvider = "facebook";
   localStorage.setItem("provider", "facebook");
  window.open(
    "https://www.facebook.com/v12.0/dialog/oauth?client_id=2015912439189895&redirect_uri=http://localhost:4200/auth/callback&response_type=token&scope=email,public_profile",
    "_blank",
    "width=500,height=600"
  );
}
  
}


import { Component } from '@angular/core';
import { LoginServiceService } from '../../services/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  model = {
    name: '',
    email: '',
    password: ''
  };
  password = '';
  confirmPassword = '';

  email = '';
  otpSent = false;
  otpVerified = false;

  generatedOtp = '';
  enteredOtp = '';

  otpConfig = {
    length: 5,
    allowNumbersOnly: true,
    inputClass: 'otp-input'
  };

  resendCooldown = 30;        // seconds
resendDisabled = true;
private resendTimer: any;

  constructor(private loginService:LoginServiceService, private router: Router){}


  sendOtp() {
  this.loginService.sendOtp(this.email).subscribe({
    next: (res: any) => {
      alert(res);          
      this.otpSent = true;

      // 🔥 IMPORTANT
      this.startResendTimer();   // ✅ START TIMER HERE
    },
    error: err => alert(err.error || 'Failed to send OTP')
  });
}

resendOtp() {
  if (this.resendDisabled) return;

  this.loginService.sendOtp(this.email).subscribe({
    next: (res: any) => {
      alert('OTP resent successfully');
      this.startResendTimer();
    },
    error: err => alert(err.error || 'Failed to resend OTP')
  });
}

startResendTimer() {
  this.resendDisabled = true;
  this.resendCooldown = 30;

  clearInterval(this.resendTimer);

  this.resendTimer = setInterval(() => {
    this.resendCooldown--;

    if (this.resendCooldown <= 0) {
      this.resendDisabled = false;
      clearInterval(this.resendTimer);
    }
  }, 1000);
}



  onOtpChange(otp: string) {
    this.enteredOtp = otp;
  }

 verifyOtp() {
  this.loginService.verifyOtp(this.email, this.enteredOtp).subscribe({
    next: () => {
      alert('OTP verified');
      this.otpVerified = true;
      this.model.email = this.email;
    },
    error: err => {
      alert(err.error || 'Invalid OTP');
      // 🔥 User can resend OTP now (if cooldown over)
    }
  });
}


  register() {
    if (!this.model.name || !this.model.email || !this.model.password) {
      alert("Please fill all fields");
      return;
    }

    this.loginService.register(this.model).subscribe({
      next: (res: any) => {
        alert("Registration successful!");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error || "Registration failed");
      }
    });
  }

  submitPassword() {
  if (!this.password || !this.confirmPassword) {
    alert('Password fields are required');
    return;
  }

  if (this.password !== this.confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  this.model.password = this.password;

 this.loginService.register(this.model).subscribe({
  next: (res: any) => {
    console.log('JWT:', res.token);
    console.log('User:', res.user);

    localStorage.setItem('token', res.token); // ✅
    localStorage.setItem('user', JSON.stringify(res.user));

    this.router.navigate(['/select-account-type']);
  },
  error: err => alert(err.error || 'Registration failed')
});
}


}

import { Component } from '@angular/core';
import { LoginServiceService } from '../../services/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-general-info',
  standalone: false,
  templateUrl: './user-general-info.component.html',
  styleUrl: './user-general-info.component.css'
})
export class UserGeneralInfoComponent {
 model = {
    name: '',
    jobTitle: '',
    experience: '',
    location: '',
    acceptTerms: false
  };

   constructor(
    private loginService: LoginServiceService,
    private router: Router
  ) {}

  completeProfile() {
  if (!this.model.acceptTerms) {
    alert('Please accept Terms & Conditions');
    return;
  }

  this.loginService.completeUserProfile({
    name: this.model.name,
    jobTitle: this.model.jobTitle,
    workExperience: this.model.experience,
    location: this.model.location
  }).subscribe({
    next: (res: any) => {

      // ✅ CORRECT WAY
      localStorage.setItem('user', JSON.stringify(res.user));

      this.router.navigate(['/dashboard']);
    },
    error: err => alert(err.error || 'Profile completion failed')
  });
}

}

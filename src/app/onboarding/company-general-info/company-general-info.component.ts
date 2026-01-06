import { Component } from '@angular/core';
import { LoginServiceService } from '../../services/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-company-general-info',
  standalone: false,
  templateUrl: './company-general-info.component.html',
  styleUrl: './company-general-info.component.css'
})
export class CompanyGeneralInfoComponent {

  model = {
  name: '',
  jobTitle: '',
  experience: '',
  location: '',
  companyName: '',
  acceptTerms: false
};


  constructor(private loginService:LoginServiceService,private router: Router) {}
   completeProfile() {
  if (!this.model.acceptTerms) {
    alert('Please accept Terms & Conditions');
    return;
  }

  this.loginService.CompanyProfile(this.model)
    .subscribe({
      next: (res: any) => {

        if (!res?.user) {
          alert('Invalid server response');
          return;
        }

        // ✅ Save updated user
        localStorage.setItem('user', JSON.stringify(res.user));

        // (Optional) company store
        localStorage.setItem('company', JSON.stringify(res.company));

        // ✅ Manager dashboard
        this.router.navigate(['/dashboard']);
      },
      error: err => alert(err.error || 'Company setup failed')
    });
}


}

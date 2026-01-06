import { Component} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent  {
  title = 'login-app';
   showToolbar = true;

    constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // 🔥 Jahan toolbar nahi chahiye
        const hideRoutes = ['/dashboard', '/select-account-type','/user-general-info','/company-general-info'];

        this.showToolbar = !hideRoutes.some(route =>
          event.urlAfterRedirects.startsWith(route)
        );
      }
    });
  }
  // constructor(private msalService: MsalService, private router: Router) {}  
  // ngOnInit() {
  //   this.msalService.instance.initialize().then(() => {
  //     this.msalService.instance.handleRedirectPromise().then(result => {
  //       if (result && result.account) {
  //         this.msalService.instance.setActiveAccount(result.account);
  //         this.router.navigate(['/dashboard']);
  //       }
  //     });
  //   });
  // }


}

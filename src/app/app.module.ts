import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { NgOtpInputModule } from 'ng-otp-input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { SocialLoginModule, SocialAuthServiceConfig, GoogleLoginProvider, FacebookLoginProvider, MicrosoftLoginProvider } from "@abacritt/angularx-social-login";

import { AppRoutingModule } from './app-routing.module';
import { MatDialogModule } from '@angular/material/dialog';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { RegisterComponent } from './components/register/register.component';
import { AddRoleDialogComponent } from './dialogBox/add-role-dialog/add-role-dialog.component';
import { ManageRoleComponent } from './Pages/manage-role/manage-role.component';
import { HomeComponent } from './Pages/home/home.component';
import { SidenavComponent } from './components/sidenav/sidenav.component';
import { SelectAccountTypeComponent } from './onboarding/select-account-type/select-account-type.component';
import { UserGeneralInfoComponent } from './onboarding/user-general-info/user-general-info.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CompanyGeneralInfoComponent } from './onboarding/company-general-info/company-general-info.component';
import { LoaderInterceptor } from './interceptors/loader.interceptor';
import { LoaderComponent } from './components/loader/loader.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    RegisterComponent,
    AddRoleDialogComponent,
    ManageRoleComponent,
    HomeComponent,
    SidenavComponent,
    SelectAccountTypeComponent,
    UserGeneralInfoComponent,
    NavbarComponent,
    CompanyGeneralInfoComponent,
    LoaderComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    SocialLoginModule,
    FormsModule,
    HttpClientModule,
    MatDialogModule,
    NgOtpInputModule,
    MatCheckboxModule,
    MatFormFieldModule ,
    MatProgressSpinnerModule 
    
  ],
  providers: [
    {
      provide: 'SocialAuthServiceConfig',
      useValue: {
        autoLogin: false,
        providers: [
          {
            id: GoogleLoginProvider.PROVIDER_ID,
            provider: new GoogleLoginProvider(
              '132745845524-pevni0ku7n3bgm20frba65iotc32ilai.apps.googleusercontent.com'
            )
          },
          {
            id: FacebookLoginProvider.PROVIDER_ID,
            provider: new FacebookLoginProvider(
              '2015912439189895',
              {
              redirect_uri: 'http://localhost:4200/auth/callback'
            }
            )
          },
          {
            id: MicrosoftLoginProvider.PROVIDER_ID,
            provider: new MicrosoftLoginProvider(
              '777a0a0a-47d4-4ee6-9b00-a80ed261f1fd',
              {
              redirect_uri: 'http://localhost:4200/auth/callback'
            }
            )
          }
        ]
      } as SocialAuthServiceConfig,
    },
     {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: LoaderInterceptor,
    multi: true
  }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MsalGuard } from '@azure/msal-angular';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { RegisterComponent } from './components/register/register.component';
import { ManageRoleComponent } from './Pages/manage-role/manage-role.component';
import { HomeComponent } from './Pages/home/home.component';
import { SelectAccountTypeComponent } from './onboarding/select-account-type/select-account-type.component';
import { UserGeneralInfoComponent } from './onboarding/user-general-info/user-general-info.component';
import { CompanyGeneralInfoComponent } from './onboarding/company-general-info/company-general-info.component';

const routes: Routes = [
   { path: 'login', component: LoginComponent },
   { path: 'auth/callback', component: LoginComponent },
   {path: 'register', component:RegisterComponent},
   {path :'select-account-type', component:SelectAccountTypeComponent},
   {path:'user-general-info', component:UserGeneralInfoComponent},
   {path:'company-general-info', component:CompanyGeneralInfoComponent},
  { path: 'dashboard', component: DashboardComponent, canActivate:[AuthGuard],
    children:[
      {path: '', component:HomeComponent},
      {path: 'role', component:ManageRoleComponent}
    ]
   },
  // Admin Only
  // { 
  //   path: 'admin',
  //   component: AdminDashboardComponent, // Replace with AdminComponent
  //   canActivate: [AuthGuard, RoleGuard]
  // },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

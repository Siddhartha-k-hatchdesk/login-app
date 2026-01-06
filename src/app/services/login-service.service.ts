import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  url ="https://localhost:7131";
  constructor(private http:HttpClient) { }

  googleLogin(idToken: string){
    return this.http.post(`${this.url}/api/Auth/google-login`, { idToken });
  }

  microsoftLogin(idToken: string) {
  return this.http.post(`${this.url}/api/Auth/microsoft-login`, { idToken });
}

facebookLogin(accessToken: string){
  return this.http.post(`${this.url}/api/Auth/facebook-login`, { accessToken });
}

register(data: any) {
  return this.http.post(`${this.url}/api/Auth/register`, data);
}


login(data: any) {
  return this.http.post(`${this.url}/api/Auth/login`, data);
}

getRoles() {
  return this.http.get(`${this.url}/api/Role`);
}

createRole(data: any) {
  return this.http.post(`${this.url}/api/Role`, data);
}

getRoleById(id: number) {
  return this.http.get(`${this.url}/api/Role/${id}`);
}

updateRole(data: any) {
  return this.http.put(`${this.url}/api/Role`, data);
}
deleteRole(id: number) {
  return this.http.delete(`${this.url}/api/Role/${id}`);
}
sendOtp(email: string) {
  return this.http.post(
    `${this.url}/api/Auth/send-otp?email=${email}`,
    {},
    { responseType: 'text' }   // 🔥 IMPORTANT LINE
  );
}

verifyOtp(email: string, otp: string) {
  return this.http.post(`${this.url}/api/Auth/verify-otp?email=${email}&otp=${otp}`, {}, { responseType: 'text' });
}

setAccountType(roleId: number) {
  return this.http.post<any>(
    `${this.url}/api/Auth/set-account-type`,
    { roleId }
  );
}

completeUserProfile(data: any) {
  return this.http.post<any>(
    `${this.url}/api/Auth/complete-user-profile`,
    data
  );
}

CompanyProfile(data: any) {
  return this.http.post(
    `${this.url}/api/Auth/complete-company-profile`,
    data
  );
}



//  getUserInfo() {
//  return this.http.get(`${this.url}/api/Auth/me`);
// }


}

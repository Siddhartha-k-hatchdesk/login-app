import { Component, OnInit } from '@angular/core';
import { AddRoleDialogComponent } from '../../dialogBox/add-role-dialog/add-role-dialog.component';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { LoginServiceService } from '../../services/login-service.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-manage-role',
  standalone: false,
  templateUrl: './manage-role.component.html',
  styleUrl: './manage-role.component.css'
})
export class ManageRoleComponent implements OnInit {

  isAdmin = false;
   roles: any[] = [];

    constructor(private router:Router,private http:HttpClient,private loginService:LoginServiceService, private dialog: MatDialog){}

  ngOnInit(): void {
  const storedUser = localStorage.getItem("user");

  if (storedUser) {
    const user = JSON.parse(storedUser);
    this.isAdmin = user.role === 'Admin';

    if (this.isAdmin) {
      this.loadRoles();
    }
  }
}


    loadRoles() {
       this.loginService.getRoles().subscribe({
         next: (res: any) => {
           this.roles = res;
         },
         error: (err) => {
           console.error("Roles fetch failed", err);
         }
       });
     }
   
     openAddRole() {
     const dialogRef = this.dialog.open(AddRoleDialogComponent, {
       width: '400px'
     });
   
     dialogRef.afterClosed().subscribe(result => {
       if (result) {
         this.loadRoles(); // refresh list
       }
     });
   }
   openEditRole(role: any) {
     const dialogRef = this.dialog.open(AddRoleDialogComponent, {
       width: '400px',
       data: { id: role.id }   // 🔥 pass role id
     });
   
     dialogRef.afterClosed().subscribe(result => {
       if (result) {
         this.loadRoles(); // refresh list
       }
     });
   }
   deleteRole(role: any) {
     const confirmDelete = confirm(`Are you sure you want to delete "${role.name}" role?`);
   
     if (!confirmDelete) return;
   
     this.loginService.deleteRole(role.id).subscribe({
       next: () => {
         this.loadRoles(); // 🔥 refresh list
       },
       error: err => {
         console.error('Delete failed', err);
       }
     });
   }

}

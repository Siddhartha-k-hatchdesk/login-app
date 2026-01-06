import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LoginServiceService } from '../../services/login-service.service';

@Component({
  selector: 'app-add-role-dialog',
  standalone: false,
  templateUrl: './add-role-dialog.component.html',
  styleUrl: './add-role-dialog.component.css'
})
export class AddRoleDialogComponent implements OnInit {

roleName="";
roleId: any;

constructor(
    private dialogRef: MatDialogRef<AddRoleDialogComponent>,
    private loginService: LoginServiceService,
     @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

   ngOnInit() {
    if (this.data?.id) {
      // 🔥 Edit mode
      this.roleId = this.data.id;
      this.loginService.getRoleById(this.roleId).subscribe((res: any) => {
        this.roleName = res.name;
      });
    }
  }

 save() {
    if (!this.roleName.trim()) return;

    // 🔹 EDIT
    if (this.roleId) {
      this.loginService.updateRole({
        id: this.roleId,
        name: this.roleName
      }).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
    // 🔹 ADD
    else {
      this.loginService.createRole({ name: this.roleName }).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
  }

  close() {
    this.dialogRef.close(false);
  }
}

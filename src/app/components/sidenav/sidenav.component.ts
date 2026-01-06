import { Component, computed, Input, OnInit, signal } from '@angular/core';

export type menuItem = {
  icon: string;
  label: string; 
  route?: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-sidenav',
  standalone: false,
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.css'
})
export class SidenavComponent implements OnInit{

    user: any ;
   isAdmin = false;

  ngOnInit() {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.isAdmin = this.user.role === "Admin";
    }
  }

  sideNavCollapsed = signal(false);
  @Input() set collapsed(val:boolean){
    this.sideNavCollapsed.set(val);
  }

  menuItems = signal<menuItem[]>([
  {icon:'dashboard', label:'Dashboard', route:'/dashboard'},
  {icon:'home', label:'Home', route:'/dashboard'},
  {icon:'settings', label:'Settings', route:'/settings'},
  {icon:'lock', label:'Manage Role', route:'/dashboard/role', adminOnly: true},
]);

profilePicSize = computed(() => this.sideNavCollapsed() ? 40 : 80);
}



import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AvatarModule,
   
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  isSidebarExpanded = false;

  expandSidebar() {
    this.isSidebarExpanded = true;
  }

  menuItems = [
    { label: 'Home', icon: 'pi pi-home', route: '/dashboard' },
    { label: 'Form', icon: 'pi pi-file', route: '/form' },
    { label: 'Table', icon: 'pi pi-table', route: '/table' },
    { label: 'Alert', icon: 'pi pi-exclamation-triangle', route: '/alert' },
    { label: 'Profile', icon: 'pi pi-user', route: '/profile' },
    { label: 'Settings', icon: 'pi pi-cog', route: '/settings' }
  ];
  collapseSidebar() {
    this.isSidebarExpanded = false;
  }
}

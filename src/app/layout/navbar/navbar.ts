import { Component, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SidebarService } from '../sidebar/sidebar.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private sidebar = inject(SidebarService);

  toggleSidebar() {
    this.sidebar.toggle();
  }
}

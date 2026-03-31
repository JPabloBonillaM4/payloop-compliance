import { Component, inject, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { BottomNav } from '../bottom-nav/bottom-nav';
import { SidebarService } from '../sidebar/sidebar.service';
import { ToastComponent } from '../../shared/toast/toast';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, Navbar, Sidebar, BottomNav, ToastComponent],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  private sidebar = inject(SidebarService);

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= 1024) {
      this.sidebar.close();
    }
  }
}

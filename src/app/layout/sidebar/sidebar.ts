import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarService } from './sidebar.service';

interface NavItem {
    label: string;
    icon: string;
    route: string;
}

@Component({
    selector: 'app-sidebar',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.css',
})
export class Sidebar {
    readonly sidebar = inject(SidebarService);

    readonly navItems: NavItem[] = [
        { label: 'Dashboard',        icon: 'dashboard',    route: '/dashboard' },
        { label: 'Auditoría',        icon: 'fact_check',   route: '/audit' },
        { label: 'Reg. de Riesgos',  icon: 'security',     route: '/risks' },
        { label: 'Tareas',           icon: 'assignment',   route: '/tasks' },
        { label: 'Reportes',         icon: 'analytics',    route: '/reports' },
    ];

    readonly bottomItems: NavItem[] = [
        { label: 'Configuración', icon: 'settings', route: '/settings' },
    ];

    closeOnMobile() {
        // On desktop the sidebar is always visible; close only on mobile overlay
        if (window.innerWidth < 1024) {
            this.sidebar.close();
        }
    }
}

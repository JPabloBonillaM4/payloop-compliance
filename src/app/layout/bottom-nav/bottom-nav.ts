import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
    label: string;
    icon: string;
    route: string;
}

@Component({
    selector: 'app-bottom-nav',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './bottom-nav.html',
    styleUrl: './bottom-nav.css',
})
export class BottomNav {
    readonly items: NavItem[] = [
        { label: 'Inicio',   icon: 'home',         route: '/dashboard' },
        { label: 'Auditoría',icon: 'fact_check',   route: '/audit' },
        { label: 'Tareas',   icon: 'assignment',   route: '/tasks' },
        { label: 'Perfil',   icon: 'person',       route: '/profile' },
    ];
}

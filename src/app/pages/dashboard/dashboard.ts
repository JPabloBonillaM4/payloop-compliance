import { Component, inject } from '@angular/core';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css',
})
export class Dashboard {
    readonly toast = inject(ToastService);
}

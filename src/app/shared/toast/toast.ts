import { Component, inject } from '@angular/core';
import { ToastService, Toast } from './toast.service';

@Component({
    selector: 'app-toast',
    templateUrl: './toast.html',
    styleUrl: './toast.css',
})
export class ToastComponent {
    readonly toastService = inject(ToastService);

    /** Metadata per variant: icon + accent color CSS class */
    readonly variantMeta: Record<Toast['variant'], { icon: string; cls: string }> = {
        success: { icon: 'check_circle', cls: 'toast--success' },
        error:   { icon: 'error',        cls: 'toast--error'   },
        warning: { icon: 'warning',      cls: 'toast--warning' },
        info:    { icon: 'info',         cls: 'toast--info'    },
    };

    trackById(_: number, t: Toast) {
        return t.id;
    }
}

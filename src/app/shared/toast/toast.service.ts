import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
    id: number;
    variant: ToastVariant;
    title: string;
    message?: string;
    /** Auto-dismiss delay in ms. Set to 0 to require manual close. Default: 5000 */
    duration: number;
}

/** Must match the CSS exit-animation duration */
const EXIT_MS = 380;

@Injectable({ providedIn: 'root' })
export class ToastService {
    private _counter = 0;

    readonly toasts = signal<Toast[]>([]);

    /** IDs currently playing their exit animation */
    private readonly _dismissingIds = signal<ReadonlySet<number>>(new Set());

    /** Returns true while the exit animation is playing for the given id */
    isDismissing(id: number): boolean {
        return this._dismissingIds().has(id);
    }

    /** Show a success toast */
    success(title: string, message?: string, duration = 5000) {
        this._add({ variant: 'success', title, message, duration });
    }

    /** Show an error toast */
    error(title: string, message?: string, duration = 7000) {
        this._add({ variant: 'error', title, message, duration });
    }

    /** Show a warning toast */
    warning(title: string, message?: string, duration = 6000) {
        this._add({ variant: 'warning', title, message, duration });
    }

    /** Show an info toast */
    info(title: string, message?: string, duration = 5000) {
        this._add({ variant: 'info', title, message, duration });
    }

    /**
     * Start the exit animation for a toast, then remove it from the list
     * after the animation completes.
     */
    dismiss(id: number) {
        // Already dismissing — ignore duplicate calls
        if (this._dismissingIds().has(id)) return;

        this._dismissingIds.update(set => {
            const next = new Set(set);
            next.add(id);
            return next;
        });

        setTimeout(() => {
            this.toasts.update(list => list.filter(t => t.id !== id));
            this._dismissingIds.update(set => {
                const next = new Set(set);
                next.delete(id);
                return next;
            });
        }, EXIT_MS);
    }

    /** Dismiss all visible toasts */
    dismissAll() {
        this.toasts().forEach(t => this.dismiss(t.id));
    }

    private _add(partial: Omit<Toast, 'id'>) {
        const id = ++this._counter;
        const toast: Toast = { ...partial, id };

        this.toasts.update(list => [...list, toast]);

        if (toast.duration > 0) {
            setTimeout(() => this.dismiss(id), toast.duration);
        }
    }
}

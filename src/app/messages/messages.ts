import { Component, inject } from '@angular/core';
import { MessageService } from './message.service';

@Component({
  selector: 'app-messages',
  template: `
    <div
      class="fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      @for (message of messageService.messages(); track message.id) {
        <div
          [attr.role]="message.type === 'error' ? 'alert' : 'status'"
          class="flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-white shadow-xl backdrop-blur-md"
          [class.border-white/25]="message.type === 'success'"
          [class.bg-[#1c1c22]/95]="message.type === 'success'"
          [class.border-red-400/40]="message.type === 'error'"
          [class.bg-red-600/90]="message.type === 'error'"
        >
          <p>{{ message.text }}</p>
          <button
            type="button"
            (click)="messageService.dismiss(message.id)"
            aria-label="Fermer le message"
            class="rounded px-2 font-bold hover:bg-black/20"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class MessagesComponent {
  readonly messageService = inject(MessageService);
}
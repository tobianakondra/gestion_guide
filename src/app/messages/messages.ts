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
          class="flex items-start justify-between gap-3 rounded-lg px-4 py-3 text-white shadow-lg"
          [class.bg-teal-700]="message.type === 'success'"
          [class.bg-red-700]="message.type === 'error'"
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
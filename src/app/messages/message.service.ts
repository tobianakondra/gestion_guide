import { Injectable, signal } from '@angular/core';

export interface Message {
  id: number;
  type: 'success' | 'error';
  text: string;
}

@Injectable({ providedIn: 'root' })
export class MessageService {
  private nextId = 1;
  readonly messages = signal<Message[]>([]);

  success(text: string): void {
    this.show('success', text, 5000);
  }

  error(text: string): void {
    this.show('error', text, 8000);
  }

  dismiss(id: number): void {
    this.messages.update((list) => list.filter((message) => message.id !== id));
   }

    private show(type: Message['type'], text: string, duration: number): void {
    const id = this.nextId++;
    this.messages.update((list) => [...list, { id, type, text }]);
    setTimeout(() => this.dismiss(id), duration);
    }
}
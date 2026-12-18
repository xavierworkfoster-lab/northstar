import { Component, signal } from '@angular/core';

type ContactStatus = 'idle' | 'sending' | 'submitted' | 'invalid' | 'pending-activation' | 'error';

interface FormSubmitResult {
  success?: boolean | string;
  message?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  protected readonly contactEmail = 'northstar.mail16@gmail.com';
  protected readonly status = signal<ContactStatus>('idle');

  protected async sendMessage(event: Event, form: HTMLFormElement): Promise<void> {
    event.preventDefault();

    if (this.status() === 'sending' || !form.reportValidity()) {
      return;
    }

    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const message = String(fields.get('message') ?? '').trim();

    if (!name || !message) {
      this.status.set('invalid');
      return;
    }

    this.status.set('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${this.contactEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: 'Software project conversation',
          _honey: fields.get('_honey'),
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result: FormSubmitResult = await response.json();

      if (typeof result?.message === 'string' && /activat|confirm your (form|email)/i.test(result.message)) {
        this.status.set('pending-activation');
      } else if (response.ok && (result?.success === true || result?.success === 'true')) {
        form.reset();
        this.status.set('submitted');
      } else {
        this.status.set('error');
      }
    } catch {
      this.status.set('error');
    }
  }
}

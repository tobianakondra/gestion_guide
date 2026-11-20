import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-guide-form-component',
  styleUrl: './guide-form-component.css',
  templateUrl: './guide-form-component.html',
})
export class GuideFormComponent {
  private router = inject(Router);

  isEditMode = false;

  guideForm = new FormGroup({
    prenom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    nom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    telephone: new FormControl('', Validators.required),
    region: new FormControl('', Validators.required),
    langues: new FormControl('', Validators.required),
    specialites: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
    ]),
    note: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(5),
    ]),
    statut: new FormControl('actif', { nonNullable: true }),
  });

  onSubmit(): void {
    if (this.guideForm.invalid) {
      this.guideForm.markAllAsTouched();
      return;
    }

    console.log(this.guideForm.value);
  }

  cancel(): void {
    this.router.navigateByUrl('/guides');
  }
}

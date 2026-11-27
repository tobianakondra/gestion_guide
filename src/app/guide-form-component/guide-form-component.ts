import { Component, OnInit, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GuideTouristiqueService } from '../guide-touristique-service';
import { GuideTouristique } from '../models/guide-touristique';
import { MessageService } from '../messages/message.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-guide-form-component',
  styleUrl: './guide-form-component.css',
  templateUrl: './guide-form-component.html',
})
export class GuideFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private guideService = inject(GuideTouristiqueService);
  private messages = inject(MessageService);

  isEditMode = false;
  successMessage = '';
  errorMessage = '';
  private guideId: number | null = null;
  isGuideLoaded = false;

  guideForm = new FormGroup({
    prenom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    nom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    telephone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?:(?:\+221|00221)[ .-]?)?(?:3[03]|7[0-8])(?:[ .-]?\d){7}$/),
    ]),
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
    statut: new FormControl<'actif' | 'inactif'>('actif', { nonNullable: true }),
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam === null) return;

      const id = Number(idParam);
      if (!Number.isInteger(id) || id <= 0) {
        this.errorMessage = 'L’identifiant du guide est invalide.';
        return;
      }

      this.isEditMode = true;
      this.guideId = id;
      this.guideService.getById(id).subscribe((guide) => {
        if (!guide) {
          this.errorMessage = 'Aucun guide ne correspond à cet identifiant.';
          return;
        }

        this.isGuideLoaded = true;
        this.guideForm.patchValue({
          prenom: guide.prenom,
          nom: guide.nom,
          email: guide.email,
          telephone: guide.telephone,
          region: guide.region,
          langues: guide.langues.join(', '),
          specialites: guide.specialites,
          note: guide.note,
          statut: guide.statut,
        });
      });
    });
  }

   onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.guideForm.invalid) {
      this.guideForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {
      if (this.guideId === null || !this.isGuideLoaded) {
        this.errorMessage = 'Le guide à modifier n’a pas pu être chargé.';
        return;
      }

      this.guideService.update(this.guideId, this.createGuide(this.guideId)).subscribe((guide) => {
        if (!guide) {
          this.messages.error('La mise à jour du guide a échoué.');
          return;
        }
        this.messages.success('Les modifications ont été enregistrées.');
        this.router.navigateByUrl('/guides');
      });
      return;
    }

    this.guideService.getAll().subscribe((guides) => {
      const nextId = Math.max(0, ...guides.map((guide) => guide.id)) + 1;
      this.guideService.add(this.createGuide(nextId)).subscribe(() => {
        this.messages.success('Le guide a été ajouté avec succès.');
        this.router.navigateByUrl('/guides');
      });
    });
  }

  private createGuide(id: number): GuideTouristique {
    const values = this.guideForm.getRawValue();
    return {
      id,
      prenom: values.prenom ?? '',
      nom: values.nom ?? '',
      email: values.email ?? '',
      telephone: values.telephone ?? '',
      region: values.region ?? '',
      langues: (values.langues ?? '')
        .split(',')
        .map((langue) => langue.trim())
        .filter((langue) => langue.length > 0),
      specialites: values.specialites ?? '',
      note: values.note ?? 0,
      statut: values.statut,
    };
  }

  cancel(): void {
    this.router.navigateByUrl('/guides');
  }
}

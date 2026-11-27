import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GuideTouristique } from './models/guide-touristique';

@Injectable({ providedIn: 'root' })
export class GuideTouristiqueService {
  private guides: GuideTouristique[] = [
    {
      id: 1,
      photo: 'awa.jpg',
      prenom: 'Awa',
      nom: 'Diop',
      email: 'awa.diop@example.com',
      telephone: '778567456',
      region: 'Dakar',
      langues: ['Français', 'Wolof'],
      specialites: 'Patrimoine historique',
      note: 4.5,
      statut: 'actif',
    },
    {
      id: 2,
      photo: 'moussa.jpg',
      prenom: 'Moussa',
      nom: 'Sarr',
      email: 'moussa.sarr@example.com',
      telephone: '784356578',
      region: 'Saint-Louis',
      langues: ['Français', 'Wolof', 'Anglais'],
      specialites: 'Architecture et histoire coloniale',
      note: 4.2,
      statut: 'actif',
    },
    {
      id: 3,
      photo: 'fatou.jpg',
      prenom: 'Fatou',
      nom: 'Ndiaye',
      email: 'fatou.ndiaye@example.com',
      telephone: '770000003',
      region: 'Thiès',
      langues: ['Français', 'Wolof'],
      specialites: 'Artisanat et marchés locaux',
      note: 4.2,
      statut: 'actif',
    },
    {
      id: 4,
      prenom: 'Ibrahima',
      photo: 'ibrahima.jpg',
      nom: 'Ba',
      email: 'ibrahima.ba@example.com',
      telephone: '770000004',
      region: 'Ziguinchor',
      langues: ['Français', 'Wolof', 'Diola'],
      specialites: 'Écotourisme et mangroves',
      note: 4.7,
      statut: 'actif',
    },
    {
      id: 5,
      prenom: 'Mariama',
      photo: 'mariama.jpg',
      nom: 'Fall',
      email: 'mariama.fall@example.com',
      telephone: '770000005',
      region: 'Kaolack',
      langues: ['Français', 'Wolof', 'Pulaar'],
      specialites: 'Culture et traditions du Saloum',
      note: 3.9,
      statut: 'inactif',
    },
    {
      id: 6,
      photo: 'assane.jpg',
      prenom: 'Ousmane',
      nom: 'Kane',
      email: 'ousmane.kane@example.com',
      telephone: '770000006',
      region: 'Tambacounda',
      langues: ['Français', 'Wolof', 'Anglais'],
      specialites: 'Parcs naturels et observation de la faune',
      note: 4.6,
      statut: 'actif',
    },
  ];

  getAll(): Observable<GuideTouristique[]> {
    return of(this.guides);
  }

  getById(id: number): Observable<GuideTouristique | undefined> {
    return of(this.guides.find((guide) => guide.id === id));
  }

  add(guide: GuideTouristique): Observable<GuideTouristique> {
    this.guides.push(guide);
    return of(guide);
  }

  update(
    id: number,
    guideModifie: GuideTouristique,
  ): Observable<GuideTouristique | undefined> {
    const index = this.guides.findIndex((guide) => guide.id === id);

    if (index === -1) {
      return of(undefined);
    }

    this.guides[index] = { ...guideModifie, id };
    return of(this.guides[index]);
  }

  delete(id: number): Observable<GuideTouristique[]> {
    this.guides = this.guides.filter((guide) => guide.id !== id);
    return of(this.guides);
  }
}

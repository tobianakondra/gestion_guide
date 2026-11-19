import { Injectable } from '@angular/core';
import {of} from 'rxjs';
import { GuideTouristique } from './models/guide-touristique';

@Injectable({
    providedIn: 'root' //demande a angular de fournir une instance partages du service dans toute l'application 
})
export class GuideTouristiqueService {
    private guides: GuideTouristique[] = [
        {
            id: 1,
            prenom: "Awa",
            nom: "Diop",
            region: "Dakar",
            langues: ['français', 'wolof'],
            specialites: 'Patrimoine historique',
            statut: "actif",
            email: "awa@gmail.com",
            note: 4.5,
        }
    ]

    getAll() {
        return of(this.guides)
    }

    
}

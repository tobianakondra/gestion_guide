import { Injectable } from '@angular/core';
import {of} from 'rxjs'; //bibliotheque utiliser par angular pour les observables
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

    //methode getAll
    getAll() {
        return of(this.guides)
    }
    
    //methode d'acces pour trouver un identifiant
    getById(id: number){
        return of(this.guides.find((g) => g.id === id));
    }

    //methode add
    add(guide: GuideTouristique){
        this.guides.push(guide);
        return of(guide);
    }
    
    //methode update
    update(id: number,  guideModifie: GuideTouristique){
        const i = this.guides.findIndex((g) => g.id === id);
        if(i !== -1){
            this.guides[i] = {...guideModifie, id};
        }
        return of(this.guides)
    }
    
    //methode delete
    delete(id: number){
        const i = this.guides.findIndex((g) => g.id = id);
        this.guides = this.guides.filter(item => item.id !== i);
        console.log(guides)
        return of(this.guides)
    }
}

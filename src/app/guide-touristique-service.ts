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
            telephone: "778567456",
            region: "Dakar",
            langues: ['français', 'wolof'],
            specialites: 'Patrimoine historique',
            statut: "actif",
            email: "awa@gmail.com",
            note: 4.5,
        },
        {
            id: 1,
            prenom: "Moussa",
            nom: "Sarr",
            region: "Saint-Louis",
            telephone: "784356578",
            langues: ['français', 'wolof','Anglais'],
            specialites: 'Architecture et histoire coloniale',
            statut: "actif",
            email: "moussa@gmail.com",
            note: 4.2,
        },
        {
            id: 3,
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
        nom: 'Ba',
        email: 'ibrahima.ba@example.com',
        telephone: '770000004',
        region: 'Ziguinchor',
        langues: ['Français', 'Wolof', 'Diola'],
        specialites: 'Écotourisme et mangroves',
        note: 4.7,
        statut: 'actif'
    },
    {
        id: 5,
        prenom: 'Mariama',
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
        return of(this.guides)
    }
}

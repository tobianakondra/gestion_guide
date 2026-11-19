export interface GuideTouristique {
    id: number;
    prenom: String;
    nom: string;
    region: string;
    langues: string[];
    specialites: string;
    actif: 'actif' | 'inactif';
    email: string;
    note: number;
}
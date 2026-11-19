export interface GuideTouristique {
    id: number;
    prenom: String;
    nom: string;
    region: string;
    langues: string[];
    specialites: string;
    statut: 'actif' | 'inactif';
    email: string;
    note: number;
}
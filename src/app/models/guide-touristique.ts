export interface GuideTouristique {
    id: number;
    prenom: String;
    nom: string;
    telephone: String;
    region: string;
    langues: string[];
    specialites: string;
    statut: 'actif' | 'inactif';
    email: string;
    note: number;
}
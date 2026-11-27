export interface GuideTouristique {
  id: number;
  photo?: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  region: string;
  langues: string[];
  specialites: string;
  note: number;
  statut: 'actif' | 'inactif';
}

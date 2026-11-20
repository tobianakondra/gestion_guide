export interface GuideTouristique {
  id: number;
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

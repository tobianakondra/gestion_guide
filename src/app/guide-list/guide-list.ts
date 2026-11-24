import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GuideTouristique } from '../models/guide-touristique';
import { GuideTouristiqueService } from '../guide-touristique-service';


@Component({
  selector: 'app-guide-list',
  templateUrl: './guide-list.html',
  imports: [FormsModule],
})

export class GuideListComponent implements OnInit {
  private guideService= inject(GuideTouristiqueService);

  guides: GuideTouristique [] =[];
  recherche = '';
  region = 'toutes';
  statut = 'tous';

  ngOnInit(): void {
    this.guideService.getAll().subscribe((guides) => {
      this.guides = guides;
    });
  }

  get guidesFiltres(): GuideTouristique[] {
  const q = this.recherche.trim().toLocaleLowerCase('fr');
  return this.guides.filter((g) =>{
    const correspondRegion = this.region === "toutes" || g.region === this.region;
    const correspondstatut = this.statut === 'tous' || g.statut === this.statut;
    const correspondRecherche = `${g.prenom} ${g.nom} ${g.specialites}`
      .toLocaleLowerCase('fr')
      .includes(q);
    return correspondRecherche && correspondRegion && correspondstatut;
  });
}
}

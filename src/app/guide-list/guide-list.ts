import { Component, inject, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GuideTouristique } from '../models/guide-touristique';
import { GuideTouristiqueService } from '../guide-touristique-service';
import { MessageService } from '../messages/message.service';

@Component({
  selector: 'app-guide-list',
  templateUrl: './guide-list.html',
  imports: [FormsModule, RouterLink, DecimalPipe],
})

export class GuideListComponent implements OnInit {
  private guideService= inject(GuideTouristiqueService);
  private messages = inject(MessageService);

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
  supprimer(guide: GuideTouristique): void {
    const confirme = confirm(
      `Voulez-vous vraiment supprimer ${guide.prenom} ${guide.nom} ?`,
    );
    if (!confirme) return;

    this.guideService.delete(guide.id).subscribe({
      next: (guides) => {
        this.guides = guides;
        this.messages.success(`Le guide ${guide.prenom} ${guide.nom} a été supprimé.`);
      },
      error: () => this.messages.error('La suppression a échoué.'),
 
    });
  }
}

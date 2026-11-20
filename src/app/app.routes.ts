import { Routes } from '@angular/router';
import { GuideFormComponent } from './guide-form-component/guide-form-component';
import { GuideListComponent } from './guide-list/guide-list';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'guides' },
  { path: 'guides', component: GuideListComponent },
  { path: 'guides/new', component: GuideFormComponent },
  { path: 'guides/:id/edit', component: GuideFormComponent },
  { path: '**', component: NotFoundComponent },
];

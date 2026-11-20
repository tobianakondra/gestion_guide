import { Routes } from '@angular/router';
import { GuideFormComponent } from './guide-form-component/guide-form-component';

export const routes: Routes = [
    { path: 'guides/new', component: GuideFormComponent},
    { path: 'guides/:id/edit', component: GuideFormComponent}
];

 

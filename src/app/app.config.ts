import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { CurriculoFormComponent } from './components/curriculo-form/curriculo-form.component';
import { CurriculoListComponent } from './components/curriculo-list/curriculo-list.component';

const routes: Routes = [
  { path: 'curriculos/novo', component: CurriculoFormComponent },
  { path: 'curriculos/editar/:id', component: CurriculoFormComponent },
  { path: 'meu-curriculo', component: CurriculoListComponent },
  { path: '', redirectTo: '/meu-curriculo', pathMatch: 'full' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes)
  ]
};

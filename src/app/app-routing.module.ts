import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CurriculoFormComponent } from './components/curriculo-form/curriculo-form.component';
import { CurriculoListComponent } from './components/curriculo-list/curriculo-list.component';

const routes: Routes = [
  { path: 'curriculos/novo', component: CurriculoFormComponent },
  { path: 'curriculos/editar/:id', component: CurriculoFormComponent },
  { path: 'meu-curriculo', component: CurriculoListComponent },
  { path: '', redirectTo: '/meu-curriculo', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

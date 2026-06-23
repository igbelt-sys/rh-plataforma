import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curriculo } from '../../models/curriculo.model';
import { CurriculoService } from '../../core/services/curriculo.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-curriculo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './curriculo-list.component.html'
})
export class CurriculoListComponent implements OnInit {
  curriculos: Curriculo[] = [];

  constructor(private service: CurriculoService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe(list => (this.curriculos = list));
  }

  delete(id?: number) {
    if (!id) return;
    this.service.deleteCurriculo(id).subscribe(() => (this.curriculos = this.curriculos.filter(c => c.id !== id)));
  }
}

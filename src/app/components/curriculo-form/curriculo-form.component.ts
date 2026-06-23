import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CurriculoService } from '../../core/services/curriculo.service';
import { Curriculo } from '../../models/curriculo.model';

@Component({
  selector: 'app-curriculo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './curriculo-form.component.html'
})
export class CurriculoFormComponent implements OnInit {
  form: FormGroup;
  editing = false;
  curriculoId?: number;
  message = '';
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private service: CurriculoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      usuarioId: [null, [Validators.required, Validators.min(1)]],
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      resumo: [''],
      formacao: [''],
      habilidades: [''],
      linkedin: ['', [Validators.pattern(/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/\S*)?$/)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.curriculoId = +id;
      // buscar currículo e popular form (implementar conforme backend)
      // exemplo de chamada:
      // this.service.getCurriculoById(this.curriculoId).subscribe(c => this.form.patchValue(c));
    }
  }

  get f() {
    return this.form.controls;
  }

  save() {
    this.submitted = true;
    this.message = '';

    if (this.form.invalid) {
      this.message = 'Por favor, corrija os erros do formulário antes de salvar.';
      return;
    }

    const formValue = this.form.value;
    const habilidadesField = formValue.habilidades;
    const habilidadesArr = typeof habilidadesField === 'string'
      ? habilidadesField.split(',').map((s: string) => s.trim()).filter(Boolean)
      : Array.isArray(habilidadesField)
        ? habilidadesField
        : [];

    const curriculo: Curriculo = {
      ...formValue,
      habilidades: habilidadesArr
    } as Curriculo;

    const request$ = this.editing && this.curriculoId
      ? this.service.putCurriculo({ ...curriculo, id: this.curriculoId })
      : this.service.postCurriculo(curriculo);

    request$.subscribe({
      next: () => {
        this.router.navigate(['/meu-curriculo']);
      },
      error: () => {
        this.message = 'Erro ao salvar o currículo. Tente novamente.';
      }
    });
  }
}

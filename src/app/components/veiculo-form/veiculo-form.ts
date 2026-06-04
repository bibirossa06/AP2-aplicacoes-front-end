import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Veiculo } from '../../models/veiculo';
import { VeiculoService } from '../../services/veiculo.service';

@Component({
  selector: 'app-veiculo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './veiculo-form.html',
  styleUrl: './veiculo-form.css'
})
export class VeiculoFormComponent implements OnChanges {
  @Input() veiculoEmEdicao: Veiculo | null = null;
  @Output() veiculoSalvo = new EventEmitter<void>();
  @Output() cancelarEdicao = new EventEmitter<void>();

  veiculo: Veiculo = this.obterNovoVeiculo();

  mensagemSucesso: string | null = null;
  mensagemErro: string | null = null;
  loading = false;

  constructor(private veiculoService: VeiculoService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['veiculoEmEdicao']) {
      if (this.veiculoEmEdicao) {
        this.veiculo = { ...this.veiculoEmEdicao };
        this.mensagemSucesso = null;
        this.mensagemErro = null;
      } else {
        this.limparFormulario();
      }
    }
  }

  obterNovoVeiculo(): Veiculo {
    return {
      marca: '',
      modelo: '',
      ano: new Date().getFullYear(),
      cor: '',
      placa: '',
      combustivel: '',
      disponivel: true
    };
  }

  onSubmit(formValido: boolean | null): void {
    if (!formValido) {
      this.mensagemErro = 'Por favor, preencha todos os campos obrigatórios corretamente.';
      this.mensagemSucesso = null;
      return;
    }

    this.loading = true;
    this.mensagemSucesso = null;
    this.mensagemErro = null;

    if (this.veiculo.id) {
      // Atualizar Veículo Existente
      this.veiculoService.atualizar(this.veiculo).subscribe({
        next: () => {
          this.mensagemSucesso = `Veículo "${this.veiculo.modelo}" atualizado com sucesso!`;
          this.loading = false;
          this.veiculoSalvo.emit();
          this.limparFormulario();
        },
        error: (err) => {
          console.error(err);
          this.mensagemErro = 'Erro ao atualizar veículo. Certifique-se de que a API (json-server) está ativa.';
          this.loading = false;
        }
      });
    } else {
      // Criar Novo Veículo
      this.veiculoService.criar(this.veiculo).subscribe({
        next: () => {
          this.mensagemSucesso = `Veículo "${this.veiculo.modelo}" cadastrado com sucesso!`;
          this.loading = false;
          this.veiculoSalvo.emit();
          this.limparFormulario();
        },
        error: (err) => {
          console.error(err);
          this.mensagemErro = 'Erro ao cadastrar veículo. Certifique-se de que a API (json-server) está ativa.';
          this.loading = false;
        }
      });
    }
  }

  limparFormulario(): void {
    this.veiculo = this.obterNovoVeiculo();
    this.mensagemErro = null;
    // Opcional: não limpar mensagem de sucesso imediatamente para o usuário conseguir ler
  }

  fecharAlertaSucesso(): void {
    this.mensagemSucesso = null;
  }

  fecharAlertaErro(): void {
    this.mensagemErro = null;
  }

  cancelar(): void {
    this.limparFormulario();
    this.mensagemSucesso = null;
    this.cancelarEdicao.emit();
  }
}

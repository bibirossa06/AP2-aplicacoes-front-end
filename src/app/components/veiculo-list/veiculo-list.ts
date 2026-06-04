import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Veiculo } from '../../models/veiculo';
import { VeiculoService } from '../../services/veiculo.service';

@Component({
  selector: 'app-veiculo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './veiculo-list.html',
  styleUrl: './veiculo-list.css'
})
export class VeiculoListComponent implements OnInit {
  @Output() editarVeiculo = new EventEmitter<Veiculo>();

  veiculos: Veiculo[] = [];
  loading = false;
  mensagemErro: string | null = null;

  constructor(private veiculoService: VeiculoService) {}

  ngOnInit(): void {
    this.carregarVeiculos();
  }

  carregarVeiculos(): void {
    this.loading = true;
    this.mensagemErro = null;

    this.veiculoService.listar().subscribe({
      next: (dados) => {
        this.veiculos = dados;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.mensagemErro = 'Não foi possível carregar a lista de veículos. Certifique-se de que a API (json-server) está ativa.';
        this.loading = false;
      }
    });
  }

  onEditar(veiculo: Veiculo): void {
    this.editarVeiculo.emit(veiculo);
  }

  onExcluir(id: number | string | undefined, modelo: string): void {
    if (id === undefined) return;

    const confirmado = confirm(`Tem certeza de que deseja excluir o veículo "${modelo}"?`);
    
    if (confirmado) {
      this.veiculoService.excluir(id).subscribe({
        next: () => {
          this.carregarVeiculos();
        },
        error: (err) => {
          console.error(err);
          this.mensagemErro = 'Erro ao excluir o veículo. Verifique a conexão com o servidor.';
        }
      });
    }
  }
}

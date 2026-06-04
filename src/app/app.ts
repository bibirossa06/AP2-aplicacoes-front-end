import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar';
import { VeiculoFormComponent } from './components/veiculo-form/veiculo-form';
import { VeiculoListComponent } from './components/veiculo-list/veiculo-list';
import { Veiculo } from './models/veiculo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    VeiculoFormComponent,
    VeiculoListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild(VeiculoListComponent) listComponent!: VeiculoListComponent;

  veiculoEmEdicao: Veiculo | null = null;

  selecionarVeiculoParaEdicao(veiculo: Veiculo): void {
    this.veiculoEmEdicao = veiculo;
    // Rola a tela suavemente para o topo onde o formulário está (melhora UX em telas mobile)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onVeiculoSalvo(): void {
    this.veiculoEmEdicao = null;
    if (this.listComponent) {
      this.listComponent.carregarVeiculos();
    }
  }

  onCancelarEdicao(): void {
    this.veiculoEmEdicao = null;
  }
}

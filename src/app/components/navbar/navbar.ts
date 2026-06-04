import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  titulo = 'Gerenciador de Veículos';
  subtitulo = 'Painel Veículos';
}

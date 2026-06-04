export interface Veiculo {
  id?: number | string;
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  placa: string;
  combustivel: string;
  disponivel: boolean;
}

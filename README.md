# AP2 - Aplicações Front-End

## Identificação

Instituição: Universidade Luterana do Brasil — ULBRA
Curso: Análise e Desenvolvimento de Sistemas
Disciplina: Aplicações Front-End
Avaliação: AP2
Valor: 3,0 pontos
Professor: Lucas Fogaça
Estudante: Bianca R. Vieira

## Tema do projeto

CRUD de Veículos com Angular e JSON Server.

## Descrição

Aplicação desenvolvida em Angular para cadastro, listagem, edição e exclusão de veículos da frota, utilizando uma API REST simulada localmente com JSON Server para persistência de dados.

## Tecnologias utilizadas

- Angular
- TypeScript
- HTML
- CSS
- JSON Server
- Concurrently
- Git e GitHub

## Estrutura do Projeto

src/
└── app/
    ├── components/
    │   ├── navbar/
    │   ├── veiculo-form/
    │   └── veiculo-list/
    ├── models/
    │   └── veiculo.ts
    ├── services/
    │   └── veiculo.service.ts
    └── app.config.ts

## Como executar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute a API (JSON Server):
   ```bash
   npm run api
   ```

3. Execute a aplicação Angular:
   ```bash
   npm start
   ```

4. Acesse a URL no navegador:
   http://localhost:4200

### Comando Alternativo (Opcional)

Para executar tanto o JSON Server quanto o Angular de forma simultânea e no mesmo terminal, utilize:
```bash
npm run start:all
```

## Vídeo demonstrativo
Devido a limitações de tempo e cronograma, o vídeo demonstrativo não pôde ser gravado para este envio. Todo o código-fonte, estrutura Angular (components, models, services) e persistência de dados via JSON Server encontram-se 100% implementados, funcionais e documentados neste repositório conforme os requisitos do edital.

## Funcionalidades

- Cadastro de registros (Create)
- Listagem de registros (Read)
- Edição de registros (Update)
- Exclusão de registros (Delete)
- Integração com JSON Server para persistência de dados
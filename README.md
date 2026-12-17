# BJJ Tournament — Front-end

Front-end em Angular do **BJJ Tournament**, sistema de gerenciamento de campeonatos de jiu-jítsu. A ideia é cadastrar atletas com nome, faixa, peso e equipe e, futuramente, montar categorias e chaves consumindo a [bjj_api](https://github.com/RafahDP/bjj_api) (Java/Spring Boot).

> ⚠️ **Status: em desenvolvimento, projeto de estudo.** Começou em 15/12/2026 para aprender Angular na prática, construindo a interface da minha própria API. Ainda não está ligado ao back-end — os dados vivem em memória e somem ao recarregar a página.

## O que já funciona

- Lista de atletas renderizada com `@for` e interpolação (`{{ }}`)
- Formulário de cadastro com two-way data binding (`[(ngModel)]`):
  - nome (texto)
  - faixa (`<select>` com union type no TypeScript: branca, azul, roxa, marrom, preta)
  - peso (número)
  - equipe (`<select>` com lista fixa por enquanto)
- Botão "adicionar atleta" que insere o atleta do formulário na lista, com proteção contra nome vazio e limpeza dos campos após adicionar
- Tema dark com variáveis de cor próprias no Tailwind CSS v4 (`@theme`)
- Header fixo de 72px seguindo especificação visual própria

## O que ainda não funciona / próximos passos

- [ ] Ligar na bjj_api de verdade (HttpClient: `GET /athletes`, `POST /athletes`) — hoje os atletas são dados fixos no código
- [ ] Cards de atleta em grid com badge colorido por faixa (layout já especificado, falta implementar)
- [ ] Layout em duas colunas: formulário à esquerda, atletas à direita
- [ ] Equipes e faixas vindas do banco de dados em vez de listas fixas (pensando em faixas infantis no futuro)
- [ ] Componentização (separar card e formulário em componentes próprios)
- [ ] Telas de categorias e chaves

## Tecnologias

- Angular 21 (componentes standalone)
- TypeScript
- Tailwind CSS v4
- Node.js 24

## Como rodar

Pré-requisitos: Node.js e Angular CLI instalados.

```bash
npm install
ng serve
```

Depois abra `http://localhost:4200/` no navegador.

## Autor

**Rafah de Paula** — desenvolvedor backend Java/Spring Boot aprendendo Angular.
[GitHub](https://github.com/RafahDP) · [LinkedIn](https://www.linkedin.com/in/profissional-rafah-de-paula)

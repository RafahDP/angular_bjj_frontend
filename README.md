# BJJ Tournament — Front-end

Front-end em Angular do **BJJ Tournament**, sistema de gerenciamento de campeonatos de jiu-jítsu. A interface lista atletas, categorias e chaves consumindo a [bjj_api](https://github.com/RafahDP/bjj_api), uma API REST em Java/Spring Boot construída por mim.

## Status do projeto

🚧 **Em desenvolvimento** — iniciado em 15/12/2026 como projeto de estudo de Angular.

O que já funciona:

- Ambiente configurado com Angular CLI e Tailwind CSS
- Tela inicial com listagem de atletas usando `@for` e binding (`{{ }}`)
- Dados ainda fixos no código (mock), para validar componente e template

Próximos passos:

- [ ] Consumir o `GET /athletes` da bjj_api via HttpClient
- [ ] Formulário de cadastro de atleta (`POST /athletes`)
- [ ] Telas de categorias e chaves
- [ ] Componentização (separar lista de atletas em componente próprio)

## Tecnologias

- Angular 21
- TypeScript
- Tailwind CSS
- Node.js 24

Backend: Java 21 + Spring Boot + MySQL, containerizado com Docker — ver [bjj_api](https://github.com/RafahDP/bjj_api).

## Como rodar

Pré-requisitos: Node.js instalado.

```bash
npm install -g @angular/cli
npm install
ng serve
```

Depois abra `http://localhost:4200/` no navegador. O servidor recarrega automaticamente a cada alteração nos arquivos.

## Autor

Rafah de Paula — [GitHub](https://github.com/RafahDP) · [LinkedIn](https://www.linkedin.com/in/profissional-rafah-de-paula)

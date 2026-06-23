# RhPlatform

Este projeto é o frontend da Plataforma de RH, gerado com [Angular CLI](https://github.com/angular/angular-cli) versão 21.2.16.

## Servidor de desenvolvimento

Para iniciar a aplicação localmente, execute:

```bash
npm install
ng serve --open
```

Depois que o servidor iniciar, abra o navegador em `http://localhost:4200/`.

## Backend de teste

Para usar a API mock com o `json-server`, execute em outro terminal:

```bash
json-server --watch db.json --port 3000
```

A API estará em `http://localhost:3000/curriculos`.

## Estrutura do projeto

- `src/app/models/curriculo.model.ts`: modelo de dados do currículo
- `src/app/core/services/curriculo.service.ts`: serviço HTTP com operações CRUD
- `src/app/components/curriculo-form`: componente de formulário de currículo
- `src/app/components/curriculo-list`: componente de lista de currículos
- `db.json`: dados de exemplo para o backend mock

## Build

Para gerar a versão de produção, execute:

```bash
ng build
```

Os arquivos compilados serão criados em `dist/`.

## Testes

Para executar testes unitários, use:

```bash
ng test
```

Para testes de ponta a ponta (e2e), use:

```bash
ng e2e
```

## Recursos adicionais

Para mais informações sobre o Angular CLI, acesse: https://angular.dev/tools/cli

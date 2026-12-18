# Lode Manutenções - Frontend

Interface para consultar e gerenciar os equipamentos dos poços artesianos da Lode Manutenções. Consome a API do backend.

O backend está em: https://github.com/leandroghisibs-maker/lodemanutencoes-back

## Tecnologias

- Vue 3 (Composition API com `<script setup>`)
- Vite
- JavaScript e CSS puro

## Funcionalidades

- Lista os equipamentos em cards
- Cor diferente para cada status:
  - verde: Operacional
  - amarelo: Manutenção Necessária
  - vermelho: Crítico
- Busca por nome em tempo real (o filtro é feito no próprio front)
- Cadastro e edição de equipamentos por formulário
- Troca de status direto no card
- Exclusão com confirmação

## Como rodar

Pré-requisitos: Node.js 22 ou superior e o backend rodando em `http://localhost:8080` (veja o README do backend).

```
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

Para gerar a versão de produção:

```
npm run build
```

## Estrutura

```
src
├── components
│   ├── EquipamentoCard.vue    card de um equipamento
│   └── EquipamentoForm.vue    formulário de cadastro e edição
├── services
│   └── api.js                 chamadas para o backend
├── App.vue                    tela principal (lista, busca e formulário)
├── main.js
└── style.css
```

## Observação

O endereço da API está fixo em `src/services/api.js` (`http://localhost:8080/equipamentos`). Se o backend rodar em outra porta, é só alterar essa constante.

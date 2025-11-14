# 🌍 Sistema de Gerenciamento de Descarte de Resíduos

Uma API NestJS para registrar e consultar dados sobre o descarte de resíduos, alinhada ao ODS 12 (Consumo e Produção Responsáveis) da ONU.

## 📋 Funcionalidades

### 1. Cadastro de Pontos de Descarte
- Registrar novos pontos de descarte com informações:
  - Nome do local
  - Bairro
  - Tipo de local (público/privado)
  - Categorias de resíduos aceitos
  - Geolocalização (latitude/longitude)

### 2. Registro de Descartes
- Enviar informações sobre descartes realizados
- Cada registro contém:
  - Nome do usuário
  - ID do ponto de descarte
  - Tipo de resíduo (plástico, papel, orgânico, eletrônico, vidro)
  - Data (automática)

### 3. Consulta de Histórico
- Filtrar por:
  - Ponto de descarte
  - Tipo de resíduo
  - Nome do usuário
  - Intervalo de datas

### 4. Dashboard de Relatórios
- Estatísticas automáticas:
  - Local com maior número de registros
  - Tipo de resíduo mais frequente
  - Média de descartes/dia (últimos 30 dias)
  - Total de usuários
  - Total de pontos cadastrados
  - Percentual de crescimento vs. mês anterior

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js v18+
- npm ou yarn

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Executar em desenvolvimento
npm run start:dev

# 3. Build para produção
npm build

# 4. Testes
npm test
npm run test:e2e
```

## 📡 Endpoints da API

### Points (Pontos de Descarte)
```
POST   /points              - Criar novo ponto
GET    /points              - Listar todos os pontos
GET    /points/:id          - Obter ponto específico
DELETE /points/:id          - Deletar ponto
```

### Discards (Descartes)
```
POST   /discards                    - Registrar novo descarte
GET    /discards                    - Listar descartes
GET    /discards?pointId=xxx        - Filtrar por ponto
GET    /discards?userName=xxx       - Filtrar por usuário
GET    /discards?residueType=xxx    - Filtrar por tipo de resíduo
```

### Reports (Relatórios)
```
GET    /relatorio          - Obter dashboard resumido
```

## 📝 Exemplos de Uso

### Criar um Ponto de Descarte
```bash
curl -X POST http://localhost:3000/points \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ponto Central de Reciclagem",
    "neighborhood": "Centro",
    "type": "public",
    "residueCategories": ["plástico", "papel", "vidro"],
    "latitude": -23.5505,
    "longitude": -46.6333
  }'
```

### Registrar um Descarte
```bash
curl -X POST http://localhost:3000/discards \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "João Silva",
    "pointId": "id-do-ponto",
    "residueType": "plástico"
  }'
```

### Obter Relatório
```bash
curl http://localhost:3000/relatorio
```

## 📊 Estrutura de Pastas

```
src/
├── points/
│   ├── point.entity.ts
│   ├── points.service.ts
│   └── points.controller.ts
├── discards/
│   ├── discard.entity.ts
│   ├── discards.service.ts
│   └── discards.controller.ts
├── reports/
│   ├── reports.service.ts
│   └── reports.controller.ts
├── dtos/
│   ├── create-point.dto.ts
│   └── create-discard.dto.ts
├── app.module.ts
├── app.controller.ts
├── app.service.ts
└── main.ts

test/
└── app.e2e-spec.ts
```

## 🧪 Testes

A aplicação inclui testes unitários e e2e para validar:
- Criação de pontos
- Registro de descartes
- Geração de relatórios
- Filtros e consultas

Execute com:
```bash
npm run test
npm run test:e2e
```

## 🌱 Impacto Ambiental

Esta ferramenta contribui para:
- ♻️ Monitoramento do descarte de resíduos
- 🌍 Conscientização ambiental
- 📊 Dados para políticas públicas de sustentabilidade
- 👥 Engajamento da comunidade

Alinhada ao **ODS 12: Consumo e Produção Responsáveis** da ONU.

## 📄 Licença

MIT

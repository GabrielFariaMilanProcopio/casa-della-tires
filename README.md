# Casa Della Tires

![Logo Casa Della Tires](docs/assets/logo.svg)

Sistema web de gestão de aluguel de automóveis, desenvolvido como Trabalho Prático 2 — Aplicação Final, do curso de Engenharia de Software da PUC Minas.

## Status do projeto

![Versao](https://img.shields.io/badge/versao-1.0.0-green)
![Node](https://img.shields.io/badge/Node.js-24.13.0-green)
![Express](https://img.shields.io/badge/Express-5.3.0-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Arquitetura](https://img.shields.io/badge/Arquitetura-MVC-blue)

Protótipo acadêmico funcional desenvolvido em três Sprints.

## Índice

- [Links úteis](#links-úteis)
- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades principais](#funcionalidades-principais)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Instalação e execução](#instalação-e-execução)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Demonstração](#demonstração)
- [Testes](#testes)
- [Evolução do projeto](#evolução-do-projeto)
- [Documentações utilizadas](#documentações-utilizadas)
- [Autor](#autor)
- [Contribuição](#contribuição)
- [Agradecimentos](#agradecimentos)
- [Licença](#licença)

## Links úteis

- [Repositório GitHub](https://github.com/GabrielFariaMilanProcopio/casa-della-tires)
- [Decisões técnicas](docs/decisoes-tecnicas.md)
- [Histórias de usuário](docs/historias-de-usuario.md)
- [Evolução das Sprints](docs/evolucao-sprints.md)
- [Testes e limitações](docs/testes-validacao.md)

## Sobre o projeto

A Casa Della Tires centraliza o processo de aluguel de automóveis, desde o cadastro de clientes até a avaliação financeira e execução de contratos.

O sistema permite que clientes solicitem veículos, acompanhem pedidos e consultem contratos. Agentes empresariais e bancários possuem responsabilidades específicas no processo de avaliação, contratação e financiamento.

O projeto foi desenvolvido em contexto acadêmico, priorizando arquitetura MVC, modularização, persistência de dados, segurança e rastreabilidade das decisões técnicas.

A identidade visual utiliza elementos genéricos da cultura automobilística italiana, com as cores verde, branco e vermelho.

## Funcionalidades principais

### Cliente

- Cadastro, login e encerramento de sessão.
- Consulta, atualização e desativação do próprio cadastro.
- Cadastro de até três vínculos empregatícios.
- Consulta de automóveis disponíveis.
- Criação, consulta, edição e cancelamento de pedidos.
- Acompanhamento dos estados dos pedidos.
- Consulta dos próprios contratos de aluguel e crédito.

### Agente

- Autenticação e gerenciamento do próprio cadastro.
- Gerenciamento de automóveis.
- Consulta de pedidos pendentes.
- Avaliação financeira com justificativa.
- Aprovação ou reprovação de pedidos.
- Consulta do histórico de avaliações.

### Agente empresarial

- Execução de contratos de aluguel previamente aprovados.

### Agente bancário

- Concessão de contratos de crédito.
- Consulta e atualização de crédito.
- Cancelamento e quitação de crédito.
- Associação opcional de financiamento ao aluguel.

### Integridade e segurança

- Hash de senhas com bcrypt.
- Sessões persistidas no MongoDB.
- Autorização por perfil.
- Proteção CSRF.
- Validação de dados no servidor.
- Exclusão lógica.
- Transações para operações relacionadas.
- Bloqueio de reservas conflitantes.
- Proteção contra desativação de automóveis com pedidos ativos.

## Tecnologias utilizadas

| Tecnologia | Versão utilizada | Finalidade |
|---|---|---|
| Node.js | 24.13.0 | Ambiente de execução |
| Express | 5.3.0 | Servidor e roteamento |
| EJS | 7.0.2 | Renderização de interfaces |
| CSS | - | Estilização responsiva |
| MongoDB Atlas | - | Banco de dados |
| Mongoose | 9.13.1 | Modelagem e persistência |
| bcrypt | 6.0.0 | Proteção de senhas |
| express-session | 1.19.0 | Gerenciamento de sessões |
| connect-mongo | 6.0.0 | Persistência de sessões |
| express-validator | 7.3.2 | Validação de entradas |
| Helmet | 8.3.0 | Cabeçalhos de segurança |
| dotenv | 18.0.10 | Variáveis de ambiente |
| Nodemon | 3.1.14 | Desenvolvimento |
| PlantUML | - | Modelagem UML |
| Git e GitHub | - | Versionamento |

## Arquitetura

O sistema utiliza uma arquitetura MVC complementada por uma camada de serviços.

- **Models:** schemas e persistência de dados.
- **Views:** interfaces EJS e componentes reutilizáveis.
- **Controllers:** coordenação das requisições e respostas.
- **Routes:** organização dos endpoints.
- **Services:** regras de negócio e transações.
- **Validators:** validação de entradas.
- **Middlewares:** autenticação, autorização e proteção CSRF.
- **Constants:** estados e valores compartilhados.
- **Config:** conexão com banco e gerenciamento de sessões.

### Fluxo de uma requisição

```mermaid
flowchart TD
    A[Navegador] --> B[Express]
    B --> C[Routes]
    C --> D[Middlewares e Validators]
    D --> E[Controllers]
    E --> F[Services]
    F --> G[Models Mongoose]
    G --> H[MongoDB Atlas]
    E --> I[Views EJS]
    I --> A
```

A separação de responsabilidades reduz o acoplamento, facilita a manutenção e evita concentrar regras de negócio nas interfaces.

### Diagramas UML finais

| Casos de uso | Classes |
|---|---|
| ![Casos de uso](docs/uml/sprint3/casos-de-uso.png) | ![Classes](docs/uml/sprint3/classes.png) |

| Pacotes | Componentes |
|---|---|
| ![Pacotes](docs/uml/sprint3/pacotes.png) | ![Componentes](docs/uml/sprint3/componentes.png) |

### Histórico da modelagem

- [Sprint 1](docs/uml/sprint1)
- [Sprint 2](docs/uml/sprint2)
- [Sprint 3](docs/uml/sprint3)

Os arquivos PlantUML e suas imagens foram preservados para demonstrar a evolução do sistema.

### Estados dos pedidos

```mermaid
stateDiagram-v2
    [*] --> EM_ANALISE
    EM_ANALISE --> APROVADO
    EM_ANALISE --> REPROVADO
    EM_ANALISE --> CANCELADO
    APROVADO --> CANCELADO
    APROVADO --> CONTRATO_EM_EXECUCAO
```

## Instalação e execução

### Pré-requisitos

- Node.js 24.13.0 ou versão compatível.
- npm.
- Git.
- MongoDB Atlas ou MongoDB configurado como replica set, com suporte a transações.
- Conexão com a internet para utilização do Atlas.

### Instalação das dependências

```bash
git clone https://github.com/GabrielFariaMilanProcopio/casa-della-tires.git
cd casa-della-tires
npm ci
```

### Variáveis de ambiente

No PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure o arquivo `.env` com os valores do seu ambiente.

| Variável | Descrição |
|---|---|
| PORT | Porta HTTP da aplicação |
| MONGO_URI | URI de conexão com MongoDB |
| SESSION_SECRET | Chave secreta das sessões |
| SEED_AGENT_PASSWORD | Senha inicial dos agentes de demonstração |

Exemplo sem credenciais reais:

```env
PORT=3000
MONGO_URI=mongodb+srv://USUARIO:SENHA@CLUSTER/casa_della_tires?retryWrites=true&w=majority
SESSION_SECRET=substitua_por_uma_chave_segura
SEED_AGENT_PASSWORD=defina_uma_senha_segura
```

Nunca publique o arquivo `.env`.

### Inicialização do banco de dados

1. Crie um projeto e um cluster no MongoDB Atlas.
2. Configure um usuário de banco de dados.
3. Autorize o endereço IP do ambiente de execução.
4. Configure a URI de conexão no arquivo `.env`.
5. Execute o seed de agentes.

```bash
npm run seed:agentes
```

Contas de demonstração:

| Perfil | E-mail |
|---|---|
| Empresa | empresa@example.com |
| Banco | banco@example.com |

A senha inicial corresponde ao valor configurado em `SEED_AGENT_PASSWORD`.

Clientes podem realizar seu cadastro diretamente pela interface.

### Como executar a aplicação

Modo de desenvolvimento:

```bash
npm run dev
```

Execução convencional:

```bash
npm start
```

Acesse http://localhost:3000.

### Deploy

A aplicação foi validada em ambiente local com persistência no MongoDB Atlas. Não há deploy público documentado nesta versão.

## Estrutura de pastas

```text
casa-della-tires/
├── docs/
│   ├── assets/
│   ├── uml/
│   │   ├── sprint1/
│   │   ├── sprint2/
│   │   └── sprint3/
│   ├── decisoes-tecnicas.md
│   ├── historias-de-usuario.md
│   ├── evolucao-sprints.md
│   └── testes-validacao.md
├── scripts/
│   └── seedAgentes.js
├── src/
│   ├── config/
│   ├── constants/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── public/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── views/
│   │   ├── agentes/
│   │   ├── auth/
│   │   ├── automoveis/
│   │   ├── avaliacoes/
│   │   ├── clientes/
│   │   ├── contratos/
│   │   ├── partials/
│   │   └── pedidos/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Demonstração

Roteiro para demonstração do fluxo completo:

1. Cadastrar um cliente.
2. Atualizar seus vínculos empregatícios.
3. Entrar como agente empresarial e cadastrar um automóvel.
4. Entrar como cliente e solicitar um aluguel.
5. Entrar como agente e aprovar o pedido.
6. Entrar como agente bancário e conceder crédito.
7. Entrar como agente empresarial e executar o contrato.
8. Entrar como cliente e consultar o contrato.

Também é possível demonstrar o bloqueio de reservas conflitantes, cancelamento de pedidos, edição de crédito e quitação.

## Testes

Foram realizadas verificações de sintaxe JavaScript, compilação de templates EJS, carregamento da aplicação e testes funcionais manuais.

O projeto ainda não possui uma suíte automatizada de testes configurada. O script npm test permanece como placeholder.

Os resultados e limitações estão registrados em [Testes e validação](docs/testes-validacao.md).

## Evolução do projeto

| Sprint | Entregas |
|---|---|
| Sprint 1 | Requisitos, histórias de usuário, modelagem UML e estrutura inicial |
| Sprint 2 | MVC, MongoDB, autenticação, CRUD de clientes e revisão UML |
| Sprint 3 | Automóveis, agentes, pedidos, avaliações, contratos, crédito e documentação final |

Mais detalhes em [Evolução das Sprints](docs/evolucao-sprints.md).

## Documentações utilizadas

- [Node.js](https://nodejs.org/docs/latest/api/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/)
- [EJS](https://ejs.co/)
- [Express Validator](https://express-validator.github.io/docs/)
- [Helmet](https://helmetjs.github.io/)
- [PlantUML](https://plantuml.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Template de README do professor](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)

## Autor

**Gabriel Faria Milan Procópio**

- Curso: Engenharia de Software — PUC Minas.
- [GitHub](https://github.com/GabrielFariaMilanProcopio)

## Contribuição

As contribuições devem preservar a arquitetura, a separação de responsabilidades e as regras de negócio.

1. Crie uma branch específica.
2. Implemente e valide as alterações.
3. Utilize mensagens de commit descritivas.
4. Envie as alterações ao GitHub.
5. Atualize a documentação quando necessário.

## Agradecimentos

À PUC Minas e ao Prof. Dr. João Paulo Aramuni, pela orientação acadêmica e pelos conhecimentos relacionados ao desenvolvimento de aplicações e à arquitetura de software.

## Licença

O package.json declara ISC. Não há arquivo LICENSE independente nesta versão.

Projeto desenvolvido para fins acadêmicos.

## Capturas de tela da aplicacao

![Demonstração](docs/assets/screenshots/Captura de tela 2026-12-06 165637.png)

![Demonstração](docs/assets/screenshots/Captura de tela 2026-12-06 165825.png)

![Demonstração](docs/assets/screenshots/Captura de tela 2026-12-06 165902.png)

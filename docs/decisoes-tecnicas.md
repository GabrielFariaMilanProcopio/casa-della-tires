# Casa Della Tires — Decisões Técnicas

## 1. Identificação do projeto

**Nome:** Casa Della Tires

**Finalidade:** Sistema Web de Gestão de Aluguel de Automóveis.

**Contexto:** Trabalho Prático 2 — Aplicação Final.

## 2. Tecnologias

- Node.js: ambiente de execução.
- Express: servidor web e roteamento.
- EJS: camada de apresentação.
- CSS: estilização e responsividade.
- MongoDB: persistência de dados.
- Mongoose: modelagem e acesso ao banco.
- bcrypt: proteção das senhas.
- Express Session: gerenciamento de sessões.
- PlantUML: modelagem UML.
- Git e GitHub: versionamento.

## 3. Arquitetura

A aplicação adotará a arquitetura MVC, complementada por serviços, validadores e middlewares.

- Models: estrutura e persistência dos dados.
- Views: apresentação das informações.
- Controllers: coordenação das requisições.
- Routes: definição dos endpoints.
- Services: regras de negócio.
- Validators: validação dos dados recebidos.
- Middlewares: autenticação, autorização e tratamento de erros.
- Constants: valores compartilhados e estados do sistema.

## 4. Princípios de qualidade

- Responsabilidade única.
- Modularização por domínio.
- Separação entre interface, dados e regras de negócio.
- Reutilização de componentes visuais.
- Roteamento organizado.
- Validação no servidor.
- Testes das regras de negócio.
- Coerência entre documentação e implementação.

## 5. Identidade visual

A identidade visual será inspirada na cultura automobilística italiana.

Paleta principal:

- Verde: #009246
- Branco: #FFFFFF
- Vermelho: #CE2B37

Cores neutras serão utilizadas para garantir legibilidade e contraste.

A aplicação poderá utilizar elementos gráficos genéricos relacionados a pneus, rodas e automóveis, sem utilizar imagens, personagens ou logotipos do filme Carros.

## 6. Decisões de negócio iniciais

- Pedidos serão criados com status Em análise.
- A edição de pedidos será permitida enquanto estiverem Em análise.
- Clientes poderão acessar somente seus próprios pedidos.
- Agentes serão responsáveis pela avaliação financeira e pelo gerenciamento de automóveis.
- A execução de um contrato dependerá da aprovação prévia do pedido.
- Somente agentes bancários poderão conceder contratos de crédito.
- Exclusões deverão preservar a integridade dos registros associados.
- O cancelamento será permitido para pedidos Em análise ou Aprovados, antes da execução.
- O cadastro de agentes para demonstração deverá ocorrer de forma controlada, evitando que clientes atribuam a si mesmos permissões financeiras.

## 7. Evolução do projeto

Os diagramas UML serão armazenados em diretórios separados por sprint, preservando as versões produzidas durante o desenvolvimento.

Alterações relevantes deverão ser documentadas e refletidas na implementação final.
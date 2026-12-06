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

## Decisões técnicas — Sprint 2

### Arquitetura MVC e separação de responsabilidades

A aplicação utiliza Node.js, Express, EJS e Mongoose. As responsabilidades foram distribuídas entre Routes, Controllers, Services, Models, Validators e Middlewares, evitando a concentração de regras de negócio nas interfaces.

### Persistência

O MongoDB Atlas foi adotado como banco de dados. A conexão é centralizada no módulo de configuração, utilizando variáveis de ambiente para proteger as credenciais.

Foi adotada uma configuração explícita de servidores DNS para contornar problemas de resolução SRV identificados no ambiente de desenvolvimento.

### Autenticação e autorização

As senhas são protegidas por hash bcrypt. A autenticação utiliza sessões persistidas no MongoDB, com express-session e connect-mongo.

As rotas restritas verificam a identidade, a situação da conta e o perfil do usuário autenticado.

### Integridade cadastral

As entidades Usuario e Cliente são armazenadas separadamente e relacionadas por identificador. A criação conjunta utiliza uma transação para preservar a consistência dos registros.

### Exclusão lógica

A exclusão de clientes foi implementada por meio da desativação da conta, preservando os dados necessários ao histórico de pedidos e contratos.

Durante os testes, uma conta desativada foi reativada diretamente no banco de dados, recuperando o acesso sem necessidade de um novo cadastro.

### Restrições cadastrais

O CPF e o e-mail permanecem fixos durante a edição cadastral nesta versão.

Cada cliente pode cadastrar até três vínculos empregatícios, contendo empregador e rendimento mensal. O limite é aplicado na interface, na validação do servidor e na modelagem de dados.

### Evolução da documentação

Os diagramas da Sprint 1 foram preservados. A Sprint 2 apresenta a revisão dos diagramas de classes, pacotes e casos de uso, além da criação do diagrama de componentes.

## Decisões técnicas — Sprint 3

### Modularização dos domínios

Foram implementados módulos especializados para automóveis,
agentes, pedidos, avaliações financeiras e contratos.

As regras de negócio permanecem concentradas nos serviços,
enquanto os controllers coordenam as requisições e as views
são responsáveis pela apresentação.

### Controle de acesso

Clientes possuem acesso aos próprios registros e pedidos.

Agentes empresariais podem executar contratos de aluguel.
Agentes bancários são responsáveis pelo gerenciamento de crédito.

O cadastro inicial de agentes ocorre por meio de um seed
controlado, evitando a atribuição indevida de privilégios.

### Integridade dos pedidos

As alterações de estado respeitam o ciclo de vida dos pedidos.

Pedidos cancelados ou reprovados não podem ser executados.

A aprovação financeira verifica conflitos de reserva para
o mesmo automóvel e período.

Automóveis com pedidos ativos não podem ser desativados.

### Contratos de aluguel e crédito

Os contratos são representados por entidades independentes,
associadas aos respectivos pedidos.

A contratação de crédito é opcional e restrita aos agentes
bancários.

O crédito pode ser atualizado, cancelado ou quitado,
respeitando as condições de negócio implementadas.

### Consistência e segurança

Operações relacionadas utilizam transações do MongoDB.

A aplicação utiliza proteção CSRF, validação no servidor,
autorização por perfil e exclusão lógica de registros.

### Reutilização das interfaces

Os templates EJS utilizam componentes parciais reutilizáveis,
reduzindo duplicações de formulários, alertas, cabeçalhos,
rodapés e informações contratuais.

### Documentação final

Os diagramas UML foram atualizados para representar
a implementação final, preservando as versões anteriores.

Os testes realizados e as limitações conhecidas estão
registrados em testes-validacao.md.

A evolução do desenvolvimento está registrada em
evolucao-sprints.md.

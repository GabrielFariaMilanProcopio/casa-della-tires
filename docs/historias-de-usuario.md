# Casa Della Tires — Histórias de Usuário

## 1. Objetivo

Documentar as necessidades dos usuários do Sistema Web de Gestão de Aluguel de Automóveis, orientando a modelagem, a implementação e os testes da aplicação.

## 2. Perfil Cliente

### HU01 — Cadastro de cliente

Como cliente, quero realizar meu cadastro para utilizar o sistema de aluguel de automóveis.

**Critérios de aceitação:**
- Registrar nome, CPF, RG, endereço e profissão.
- Permitir o registro de até três vínculos empregatícios, com seus respectivos rendimentos.
- Impedir o cadastro de CPF ou e-mail duplicado.
- Armazenar a senha de maneira segura.

### HU02 — Autenticação

Como cliente, quero acessar minha conta para utilizar as funcionalidades disponíveis ao meu perfil.

**Critérios de aceitação:**
- Validar as credenciais informadas.
- Impedir o acesso de usuários não autenticados às áreas restritas.
- Disponibilizar apenas operações autorizadas ao perfil.

### HU03 — Gerenciamento cadastral

Como cliente, quero consultar, editar e excluir meu cadastro para manter minhas informações atualizadas.

**Critérios de aceitação:**
- Permitir a consulta e edição dos próprios dados.
- Validar as informações alteradas.
- Impedir alterações em cadastros de outros clientes.
- Impedir exclusões que comprometam a integridade dos registros associados.

### HU04 — Consulta de automóveis

Como cliente, quero consultar os automóveis cadastrados para escolher um veículo adequado às minhas necessidades.

**Critérios de aceitação:**
- Exibir marca, modelo e ano do automóvel.
- Permitir a seleção de um automóvel para solicitação de aluguel.

### HU05 — Criação de pedido de aluguel

Como cliente, quero solicitar o aluguel de um automóvel para utilizá-lo durante determinado período.

**Critérios de aceitação:**
- Associar o pedido ao cliente autenticado.
- Identificar o automóvel solicitado.
- Validar o período de aluguel.
- Registrar a data de criação.
- Definir o status inicial como Em análise.

### HU06 — Consulta de pedidos

Como cliente, quero consultar meus pedidos para acompanhar seus respectivos status.

**Critérios de aceitação:**
- Exibir somente os pedidos do cliente autenticado.
- Apresentar automóvel, período e status atualizado.
- Exibir o resultado da avaliação financeira, quando existente.

### HU07 — Edição de pedido

Como cliente, quero editar meus pedidos pendentes para corrigir informações antes da avaliação financeira.

**Critérios de aceitação:**
- Permitir alterações somente em pedidos próprios.
- Permitir edição enquanto o pedido estiver Em análise.
- Validar novamente os dados alterados.

### HU08 — Cancelamento de pedido

Como cliente, quero cancelar meus pedidos elegíveis para desistir de uma solicitação de aluguel.

**Critérios de aceitação:**
- Permitir cancelamento somente de pedidos próprios.
- Atualizar o status para Cancelado.
- Impedir aprovação ou execução de pedidos cancelados.

## 3. Perfil Agente

### HU09 — Cadastro de agente

Como representante de uma empresa ou banco, quero possuir um cadastro para participar do processo de avaliação financeira.

**Critérios de aceitação:**
- Registrar nome, CNPJ, endereço e tipo de agente.
- Classificar o agente como Empresa ou Banco.
- Impedir duplicidade de CNPJ ou e-mail.

### HU10 — Autenticação de agente

Como agente, quero acessar minha conta para utilizar as funcionalidades financeiras do sistema.

**Critérios de aceitação:**
- Validar as credenciais.
- Restringir as operações conforme o perfil autenticado.

### HU11 — Gerenciamento de automóveis

Como agente, quero cadastrar, consultar, editar e excluir automóveis para manter os registros dos veículos atualizados.

**Critérios de aceitação:**
- Registrar marca, modelo, ano, placa e identificador.
- Identificar o proprietário como cliente, empresa ou banco.
- Impedir duplicidade de placa e identificador.
- Impedir exclusões que comprometam registros associados.

### HU12 — Consulta de pedidos pendentes

Como agente, quero consultar pedidos em análise para identificar solicitações que necessitam de avaliação financeira.

**Critérios de aceitação:**
- Listar pedidos com status Em análise.
- Exibir as informações necessárias à avaliação.

### HU13 — Avaliação financeira

Como agente, quero aprovar ou reprovar pedidos para registrar o resultado da análise financeira.

**Critérios de aceitação:**
- Restringir a operação aos agentes autenticados.
- Registrar agente responsável, data, parecer e justificativa.
- Atualizar o status do pedido.
- Impedir a avaliação de pedidos cancelados.

### HU14 — Execução do contrato

Como agente, quero confirmar a execução de um pedido aprovado para registrar o início do contrato de aluguel.

**Critérios de aceitação:**
- Permitir a execução somente de pedidos aprovados.
- Atualizar o status para Contrato em execução.
- Impedir a execução de pedidos cancelados ou reprovados.

### HU15 — Contrato de crédito

Como agente bancário, quero associar um contrato de crédito a um pedido de aluguel para registrar seu financiamento.

**Critérios de aceitação:**
- Associar o contrato ao pedido de aluguel.
- Identificar o banco responsável.
- Registrar valor financiado, prazo e situação do crédito.
- Impedir a concessão de crédito por agentes do tipo Empresa.

## 4. Requisitos transversais

- Controle de acesso por perfil.
- Validação de dados no servidor.
- Persistência de dados no MongoDB.
- Arquitetura MVC.
- Separação de responsabilidades.
- Versionamento do código e dos diagramas UML.
- Proteção das credenciais dos usuários.
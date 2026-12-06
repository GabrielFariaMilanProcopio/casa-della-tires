# Evolução das Sprints

## Sprint 1 — Planejamento e modelagem

- Levantamento de requisitos.
- Definição dos atores Cliente e Agente.
- Elaboração de histórias de usuário.
- Diagramas de casos de uso, classes e pacotes.
- Definição da arquitetura MVC.
- Criação da estrutura inicial do projeto.

Commit de referência: a3e0ceb.

## Sprint 2 — Primeiro incremento

- Integração com MongoDB Atlas.
- Implementação da arquitetura MVC.
- Cadastro e autenticação de clientes.
- Sessões persistidas.
- CRUD cadastral de clientes.
- Validação dos vínculos empregatícios.
- Revisão dos diagramas anteriores.
- Criação do diagrama de componentes.

Commits de referência: f7d7cf3 e 381e937.

## Sprint 3 — Protótipo final

- Gerenciamento de automóveis.
- Cadastro controlado e gerenciamento de agentes.
- CRUD de pedidos.
- Avaliação financeira.
- Contratos de aluguel.
- Contratos de crédito.
- Cancelamento e quitação de crédito.
- Proteção contra reservas conflitantes.
- Proteção contra desativação de veículos com pedidos ativos.
- Reutilização de componentes EJS.
- Atualização da documentação UML.

| Commit | Entrega |
|---|---|
| 607c472 | CRUD de automóveis e seed de agentes |
| b66a140 | Gerenciamento cadastral de agentes |
| 39c78f2 | Pedidos e avaliação financeira |
| 3f4f248 | Contratos de aluguel e crédito |
| 00ca3d4 | CRUD de crédito e integridade das reservas |

## Comparação entre modelagem inicial e final

A modelagem evoluiu para refletir os schemas efetivamente implementados no Mongoose.

As principais mudanças foram:

- Inclusão da entidade ContratoAluguel.
- Associação explícita entre Usuario e Agente.
- Representação polimórfica dos proprietários de automóveis.
- Diferenciação entre agentes empresariais e bancários.
- Atualização dos atributos das entidades financeiras.
- Transferência das regras de negócio para serviços especializados.
- Inclusão de proteção CSRF e transações.
- Preservação do histórico por exclusão lógica.

Os diagramas de cada etapa estão disponíveis em:

- [Sprint 1](uml/sprint1)
- [Sprint 2](uml/sprint2)
- [Sprint 3](uml/sprint3)

A separação dos arquivos por Sprint permite comparar as decisões iniciais com a implementação definitiva.

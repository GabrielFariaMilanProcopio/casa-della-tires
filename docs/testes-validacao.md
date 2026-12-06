# Testes e validação

## Estratégia

A validação foi realizada por testes funcionais manuais, verificações de sintaxe JavaScript, compilação dos templates EJS e carregamento da aplicação.

## Resultados

| Cenário | Resultado |
|---|---|
| Conexão com MongoDB Atlas | Validado |
| Cadastro e autenticação de cliente | Validado |
| Atualização cadastral | Validado |
| Cadastro de três vínculos empregatícios | Validado |
| Desativação de conta de cliente | Validado |
| Cadastro inicial de agentes por seed | Validado |
| Consulta e atualização cadastral de agente | Validado |
| Cadastro e listagem de automóveis | Validado |
| Restrição de gerenciamento de automóveis para clientes | Validado |
| Criação de pedidos | Validado |
| Edição de pedidos em análise | Validado |
| Cancelamento de pedidos | Validado |
| Aprovação financeira | Validado |
| Consulta de histórico de avaliações | Validado |
| Concessão de crédito | Validado |
| Atualização de crédito | Validado |
| Cancelamento de crédito | Validado |
| Quitação de crédito | Validado |
| Execução de contrato de aluguel | Validado |
| Consulta de contratos pelo cliente | Validado |
| Cancelamento de crédito associado a pedido cancelado | Validado |
| Bloqueio de edição de crédito quitado | Validado |
| Bloqueio sequencial de reservas conflitantes | Validado |
| Bloqueio de desativação de automóvel com pedidos ativos | Validado |

## Limitações e trabalhos futuros

- Ausência de suíte automatizada de testes.
- Testes de concorrência efetivamente simultânea ainda pendentes.
- Possível condição de corrida entre criação de pedidos e desativação de automóveis.
- Testes complementares de autorização e isolamento entre clientes.
- Cenários adicionais de reprovação financeira e desativação de agentes.
- Cadastro inicial de agentes realizado por seed controlado.
- Ausência de estado específico para encerramento do contrato de aluguel.
- Ausência de deploy público documentado.
- Operações financeiras simuladas, sem integração bancária real.

## Verificação técnica

```powershell
Get-ChildItem src,scripts -Recurse -Filter *.js |
    ForEach-Object { node --check $_.FullName }

node -e "require('./src/app'); console.log('Aplicacao carregada com sucesso!');"
```

Os resultados registrados correspondem aos testes realizados durante o desenvolvimento e não representam certificação de segurança ou cobertura integral.

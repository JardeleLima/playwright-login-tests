# Projeto Playwright - Testes de Login

Projeto de automação de testes end-to-end com Playwright, utilizando o padrão Page Object.

## Cenários automatizados

- Login com campos obrigatórios vazios
- Login com e-mail em formato inválido
- Login com senha em branco
- Validação de mensagem de erro para login inválido
- Validação de redirecionamento após login com sucesso
- Validação de bloqueio após múltiplas tentativas inválidas
- Validação de acesso à área restrita sem autenticação

## Como rodar os testes

```bash
npx playwright test --project=chrome
```

## Como abrir o relatório

```bash
npx playwright show-report
```

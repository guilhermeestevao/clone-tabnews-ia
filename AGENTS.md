# AGENTS.md

## Convenções do projeto

- **Next.js com Pages Router (`pages/`)**, escolhido de propósito pela menor quantidade de código. Não migre para App Router sem pedido.
- **Minimalismo é requisito.** Prefira a solução com menos código e menos arquivos. Não adicione dependências, configs, TypeScript, linters ou estilos globais sem pedido.

## Testes

- **Toda rota criada precisa de um teste e2e** em `tests/`, que acessa o servidor e o banco de dados de verdade, sem mocks.
- Antes de `npm test`, suba o banco com `docker compose up -d --wait`.

## Ambiente

- O desenvolvimento acontece em um **GitHub Codespace**, não em máquina local. `localhost:3000` não abre direto no navegador do usuário. A porta 3000 precisa aparecer na aba PORTS do VS Code, e isso só acontece com `npm run dev` rodando. Se a porta não aparecer, use _Forward a Port_.

## Fluxo de trabalho

- O usuário se comunica em **português (pt-BR)**. Responda no mesmo idioma.
- Commit e push só quando o usuário pedir. Os commits levam o trailer `Co-Authored-By` do agente.

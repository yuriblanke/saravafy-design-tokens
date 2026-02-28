# @saravafy/design-tokens

Design tokens do Saravafy como um package TypeScript **puro** (sem React, React Native, Expo, CSS, etc.).

## Instalação (via GitHub dependency)

No seu app:

```bash
npm install @saravafy/design-tokens@github:yuriblanke/saravafy-design-tokens#v0.1.0
```

Ou apontando para `main` (não recomendado para releases):

```bash
npm install @saravafy/design-tokens@github:yuriblanke/saravafy-design-tokens#main
```

## Build

```bash
npm run build
```

Gera `dist/` com `.js` e `.d.ts`.

## Versionamento (tags)

Release inicial:

```bash
git tag v0.1.0
git push origin v0.1.0
```

Atualização:

1. Ajuste tokens em `src/`
2. Bump em `package.json` (ex.: `0.1.1`)
3. Commit
4. Crie e faça push da tag `v0.1.1`

## Regras

- Este repo deve exportar **apenas constantes/tipos/funções puras**.
- Não importar `react`, `react-native`, `expo`, nem módulos web.

// IMPORTANT: Este repo é "puro" e não pode importar React Native/Expo.
// Para manter o mesmo shape de `shadows` usado no app, usamos resolução
// por plataforma do Metro (arquivos `.ios.ts` / `.android.ts` / `.web.ts`).
//
// Este arquivo é o fallback (default) para plataformas que não tenham
// arquivo dedicado.

export const shadows = {
  sm: {},
  md: {},
  lg: {},
} as const;

export type SaravafyShadows = typeof shadows;

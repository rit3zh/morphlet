/// <reference types="vite/client" />

declare module 'virtual:client' {
  /** The bundled browser script, inlined into every page. */
  const script: string;
  export default script;
}

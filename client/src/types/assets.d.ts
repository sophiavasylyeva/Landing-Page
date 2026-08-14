// Vite's built-in types only cover lowercase image extensions.
declare module "*.PNG" {
  const src: string;
  export default src;
}

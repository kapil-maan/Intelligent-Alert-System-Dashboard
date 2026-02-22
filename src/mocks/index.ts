// export async function initMocks() {
//   // Only start MSW in development
//   if (import.meta.env.DEV) {
//     const { worker } = await import('./browser');
//     return worker.start({
//       onUnhandledRequest: 'bypass', // Don't warn about unhandled requests (like static assets)
//     });
//   }
// }

export async function initMocks() {
  // Only start MSW in development
  //if (import.meta.env.DEV) {
  if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCKS === 'true') {
    const { worker } = await import('./browser');
    return worker.start({
      onUnhandledRequest: 'bypass', // Don't warn about unhandled requests (like static assets)
    });
  }
}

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
  if (import.meta.env.DEV) {
    const { worker } = await import('./browser');
    return worker.start({
      onUnhandledRequest: 'bypass', // Don't warn about unhandled requests (like static assets)
    });
  }
}
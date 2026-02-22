import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// This sets up a Service Worker that intercepts requests
export const worker = setupWorker(...handlers);
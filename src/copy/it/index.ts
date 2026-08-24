import type { LanguageContent } from '../types';
import { home } from './home';
import { brokers } from './brokers';
import { pricing, security, faq } from './pages';
import { legal } from './legal';

/** Italian, the master language and the site root. */
export const it: LanguageContent = { home, brokers, pricing, security, faq, legal };

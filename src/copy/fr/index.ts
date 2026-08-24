import type { LanguageContent } from '../types';
import { home } from './home';
import { brokers } from './brokers';
import { pricing, security, faq } from './pages';
import { legal } from './legal';

/** French, translated from the Italian master. */
export const fr: LanguageContent = { home, brokers, pricing, security, faq, legal };

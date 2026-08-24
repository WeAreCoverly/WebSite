import type { Lang } from '../i18n/config';
import type { LanguageContent } from './types';
import { it } from './it';
import { de } from './de';
import { fr } from './fr';
import { en } from './en';

/**
 * Content registry. Every page template takes a Lang and reads its copy from here, so a page
 * exists in four languages or in none: TypeScript refuses a language that is missing a section.
 */
export const CONTENT: Record<Lang, LanguageContent> = { it, de, fr, en };

export function content(lang: Lang): LanguageContent {
	return CONTENT[lang];
}

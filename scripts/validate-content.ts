/**
 * Content validation (spec §5). Phase 0 placeholder: confirms the content folder exists.
 * Phase 1 replaces this with zod schemas, duplicate-id and cross-reference checks.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const contentDir = resolve(process.cwd(), 'content');
if (!existsSync(contentDir)) {
  console.error('✗ content/ folder is missing');
  process.exit(1);
}
console.log('✓ content/ present (full validation arrives in phase 1)');

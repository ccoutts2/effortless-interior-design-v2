// Fails if any .env file other than .env.example is tracked or staged in git.
import { execSync } from 'node:child_process';

const files = new Set(
	[
		execSync('git ls-files', { encoding: 'utf8' }),
		execSync('git diff --cached --name-only --diff-filter=ACMR', { encoding: 'utf8' })
	]
		.join('\n')
		.split('\n')
		.filter(Boolean)
);
const bad = [...files].filter((f) => /(^|\/)\.env(\..+)?$/.test(f) && !f.endsWith('.env.example'));
if (bad.length) {
	console.error(`✖ Environment files must never be committed: ${bad.join(', ')}`);
	console.error('  Remove them with: git rm --cached <file>');
	process.exit(1);
}

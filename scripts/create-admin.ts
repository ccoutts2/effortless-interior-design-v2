/**
 * Create an admin (or reset an admin's password). Run it yourself in a terminal so the
 * password is typed there and never appears in chat, logs or code:
 *
 *   npm run admin:create
 *
 * Only emails listed in ADMIN_EMAILS can become admins. Uses the database in .env (dev);
 * the database guard refuses production unless ALLOW_PROD_WRITE=yes is set deliberately.
 */
import 'dotenv/config';
import { PrismaNeon } from '@prisma/adapter-neon';
import { createInterface } from 'node:readline';
import { parseAdminEmails } from '../src/lib/server/admin.ts';
import { createAuth } from '../src/lib/server/auth-config.ts';
import { checkDestructiveAllowed, hostOf } from '../src/lib/server/db-guard.ts';
import { PrismaClient } from '../src/lib/server/generated/prisma/client.ts';

function ask(question: string, hidden = false): Promise<string> {
	const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
	if (hidden) {
		const write = (rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput;
		(rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput = (s: string) =>
			write.call(rl, s.startsWith(question) ? s : s.replace(/[^\r\n]/g, '•'));
	}
	return new Promise((resolve) =>
		rl.question(question, (answer) => {
			rl.close();
			if (hidden) process.stdout.write('\n');
			resolve(answer);
		})
	);
}

const guard = checkDestructiveAllowed(process.env);
if (!guard.ok) {
	console.error(`✖ ${guard.reason}`);
	process.exit(1);
}

const allowed = parseAdminEmails(process.env.ADMIN_EMAILS);
const db = new PrismaClient({
	adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL ?? '' })
});
const auth = createAuth({
	db,
	secret: process.env.BETTER_AUTH_SECRET ?? '',
	baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:5173'
});

console.log(`Database: ${hostOf(process.env.DATABASE_URL)}`);
console.log(`Allowed admins: ${allowed.join(', ') || '(none: set ADMIN_EMAILS)'}\n`);

const email = (await ask('Admin email: ')).trim().toLowerCase();
if (!allowed.includes(email)) {
	console.error('✖ That email is not in ADMIN_EMAILS.');
	process.exit(1);
}
const name = (await ask('Name (e.g. Holly Lomax): ')).trim() || email;
const password = await ask('Password (min 12 characters): ', true);
const confirm = await ask('Repeat password: ', true);
if (password !== confirm) {
	console.error('✖ Passwords do not match.');
	process.exit(1);
}
if (password.length < 12 || password.length > 128) {
	console.error('✖ Passwords must be 12 to 128 characters.');
	process.exit(1);
}

const ctx = await auth.$context;
const hash = await ctx.password.hash(password);
const existing = await db.user.findUnique({ where: { email }, include: { accounts: true } });

if (existing) {
	await db.user.update({ where: { id: existing.id }, data: { role: 'admin', name } });
	const credential = existing.accounts.find((a) => a.providerId === 'credential');
	if (credential)
		await db.account.update({ where: { id: credential.id }, data: { password: hash } });
	else
		await ctx.internalAdapter.linkAccount({
			userId: existing.id,
			providerId: 'credential',
			accountId: existing.id,
			password: hash
		});
	await db.session.deleteMany({ where: { userId: existing.id } });
	console.log(
		`✔ Updated ${email}: admin role confirmed, password reset, other sessions signed out.`
	);
} else {
	const user = await ctx.internalAdapter.createUser(
		{ email, name, emailVerified: true },
		{ method: 'admin' }
	);
	await db.user.update({ where: { id: user.id }, data: { role: 'admin' } });
	await ctx.internalAdapter.linkAccount({
		userId: user.id,
		providerId: 'credential',
		accountId: user.id,
		password: hash
	});
	console.log(`✔ Created admin ${email}.`);
}
await db.$disconnect();

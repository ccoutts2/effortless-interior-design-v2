/** Escape a value for CSV, neutralising spreadsheet formula injection (=, +, -, @, tab, CR). */
export function csvCell(value: unknown): string {
	let text = value == null ? '' : value instanceof Date ? value.toISOString() : String(value);
	if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
	return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(headers: string[], rows: unknown[][]): string {
	return [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

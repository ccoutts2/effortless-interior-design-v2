const dateFormat = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	timeZone: 'Europe/London'
});
export const formatLongDate = (iso: string) => dateFormat.format(new Date(iso));

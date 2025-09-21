export async function getCountries() {
	const endpoint =
		'https://restcountries.com/v3.1/all?status=true&fields=languages,capital,area,population,continents,currencies,name';

	const res = await fetch(endpoint, {
		next: { revalidate: 3600 },
	});
	if (!res.ok) {
		const text = await res.text();
		throw new Error(
			`Failed to fetch countries: ${res.status} ${text}`,
		);
	}
	const data = await res.json();

	const normalized = data.map((c) => ({
		name: c?.name?.common || c?.name?.official || 'Unknown',
		languages: c?.languages || null,
		capital: c?.capital || null,
		area: typeof c?.area === 'number' ? c.area : null,
		population:
			typeof c?.population === 'number'
				? c.population
				: null,
		continents: c?.continents || [],
		currencies: c?.currencies || null,
	}));

	normalized.sort((a, b) => a.name.localeCompare(b.name));
	return normalized;
}

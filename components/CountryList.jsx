'use client';

import React, { useMemo, useState } from 'react';
import CountryCard from './CountryCard';
import SearchBar from './SearchBar';

export default function CountryList({
	initialCountries = [],
}) {
	const [query, setQuery] = useState('');

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return initialCountries;

		return initialCountries.filter((c) => {
			const name = (c.name || '').toLowerCase();
			const langs = c.languages
				? Object.values(c.languages).join(' ').toLowerCase()
				: '';
			const caps = c.capital
				? c.capital.join(' ').toLowerCase()
				: '';
			const cont = (c.continents || [])
				.join(' ')
				.toLowerCase();
			return (
				name.includes(q) ||
				langs.includes(q) ||
				caps.includes(q) ||
				cont.includes(q)
			);
		});
	}, [query, initialCountries]);

	return (
		<section>
			<div className="mb-4 flex items-center justify-between gap-4">
				<p className="text-sm text-gray-600">
					Showing {filtered.length} of{' '}
					{initialCountries.length} countries
				</p>
				<SearchBar value={query} onChange={setQuery} />
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{filtered.map((country, idx) => (
					<CountryCard
						key={`${country.name}-${idx}`}
						country={country}
					/>
				))}
			</div>
		</section>
	);
}

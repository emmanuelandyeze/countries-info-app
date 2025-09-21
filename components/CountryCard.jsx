'use client';
import React from 'react';

function renderLanguages(langs) {
	if (!langs || typeof langs !== 'object') return '—';
	return Object.values(langs).join(', ');
}

function renderCurrencies(currencies) {
	if (!currencies || typeof currencies !== 'object')
		return '—';
	return Object.values(currencies)
		.map(
			(c) =>
				`${c.name || ''}${
					c.symbol ? ` (${c.symbol})` : ''
				}`,
		)
		.join(', ');
}

export default function CountryCard({ country }) {
	const nf = new Intl.NumberFormat();
	const name = country.name || 'Unknown';
	const languages = renderLanguages(country.languages);
	const capital = country.capital
		? country.capital.join(', ')
		: '—';
	const area = country.area
		? `${nf.format(country.area)} km²`
		: '—';
	const population = country.population
		? nf.format(country.population)
		: '—';
	const continent =
		(country.continents && country.continents[0]) || '—';
	const currencies = renderCurrencies(country.currencies);

	return (
		<article className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100">
			<div className="flex items-start justify-between gap-2">
				<h2 className="text-lg font-medium text-gray-900">
					{name}
				</h2>
				<span className="text-xs py-1 px-2 rounded-full bg-indigo-50 text-indigo-700">
					{continent}
				</span>
			</div>

			<dl className="mt-3 grid grid-cols-1 gap-2 text-sm text-gray-700">
				<div className="flex justify-between">
					<dt className="font-medium">Languages</dt>
					<dd className="text-right">{languages}</dd>
				</div>

				<div className="flex justify-between">
					<dt className="font-medium">Capital</dt>
					<dd className="text-right">{capital}</dd>
				</div>

				<div className="flex justify-between">
					<dt className="font-medium">Area</dt>
					<dd className="text-right">{area}</dd>
				</div>

				<div className="flex justify-between">
					<dt className="font-medium">Population</dt>
					<dd className="text-right">{population}</dd>
				</div>

				<div className="flex justify-between">
					<dt className="font-medium">Currencies</dt>
					<dd className="text-right">{currencies}</dd>
				</div>
			</dl>
		</article>
	);
}

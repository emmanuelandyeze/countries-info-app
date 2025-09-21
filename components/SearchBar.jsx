'use client';
import React from 'react';

export default function SearchBar({ value, onChange }) {
	return (
		<div className="w-full sm:w-96">
			<label htmlFor="search" className="sr-only">
				Search countries
			</label>
			<input
				id="search"
				type="search"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder="Search by name, language, capital or continent"
				className="w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
			/>
		</div>
	);
}

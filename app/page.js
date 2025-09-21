import { getCountries } from '../lib/getCountries';
import CountryList from '../components/CountryList';

export default async function Page() {
	let countries = [];
	try {
		countries = await getCountries();
	} catch (err) {
		console.error(err);
	}

	return (
		<div>
			<header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h1 className="text-2xl sm:text-3xl font-semibold">
						Country Info
					</h1>
					<p className="text-sm text-gray-600 mt-1">
						Browse countries and view key information.
					</p>
				</div>
			</header>

			<CountryList initialCountries={countries} />
		</div>
	);
}

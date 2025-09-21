import './globals.css';

export const metadata = {
	title: 'Country Info App - React.js Interview',
	description:
		'Interview Submission - Browse countries and view key information',
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<div className="min-h-screen p-4 sm:p-6 md:p-10">
					<main className="mx-auto max-w-6xl">
						{children}
					</main>
				</div>
			</body>
		</html>
	);
}

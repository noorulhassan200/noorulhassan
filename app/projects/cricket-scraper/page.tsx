import Link from "next/link";

export const metadata = {
	title: "Live Cricket Score Scraper | Portfolio",
	description: "Python-based app to scrape live scores from Cricbuzz.",
};

export default function CricketScraperPage() {
	return (
		<div className="page-shell min-h-screen pb-20 pt-10">
			<div className="content-layer mx-auto max-w-4xl px-6 md:px-10">
				<nav className="mb-12 animate-fade-in">
					<Link
						href="/"
						className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors"
					>
						← Back to Home
					</Link>
				</nav>

				<article className="animate-fade-up">
					<h1 className="hero-title font-semibold mb-6">Live Cricket Score Scraper</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							A Python-based application using BeautifulSoup wrapped in a Flask API to actively poll Cricbuzz for live match updates.
						</p>
						<p className="mt-4">
							This underlying data pipeline was originally built for the Sportify app. By developing an independent scraping solution, it allowed the overall Sportify platform to serve real-time cricket scores seamlessly to its user base while eliminating the need for expensive third-party sports APIs.
						</p>
					</section>

				</article>
			</div>
		</div>
	);
}
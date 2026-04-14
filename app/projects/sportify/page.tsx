import Link from "next/link";

export const metadata = {
	title: "Sportify Project Details | Portfolio",
	description: "Comprehensive details about the Sportify cricket management platform project.",
};

export default function SportifyProjectPage() {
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
					<h1 className="hero-title font-semibold mb-6">Sportify (Academic Project)</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							The scope of our project encompasses the development of a comprehensive
							cricket management and engagement platform tailored specifically for
							cricket enthusiasts and administrators. The main functionalities of the
							proposed project include providing real-time live scores, detailed player
							and team profiles, and in-depth match statistics, ensuring users have
							access to the most up-to-date and relevant cricket-related information.
						</p>
						<p className="mt-4">
							Additionally, the platform will offer curated news articles, live voting,
							match predictions, and social interaction features such as community forums
							and social media integration. An integrated online store for cricket
							merchandise will be included, offering secure purchasing options. Fans
							will be able to receive personalized notifications, interact with other
							cricket fans, and stay informed about upcoming matches.
						</p>
						<p className="mt-4">
							Administrators will have access to powerful content management tools,
							analytics dashboards, and real-time monitoring features to efficiently
							manage the platform. The project will prioritize a user-friendly interface,
							smooth navigation, and robust features that enhance the cricket fan
							experience, while allowing for future scalability to meet the evolving
							demands of the cricket community and stakeholders in the industry.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="section-title mb-6">Project Video</h2>
						<div className="glow-card rounded-3xl overflow-hidden shadow-2xl relative w-full" style={{ paddingBottom: '56.25%' }}>
							<iframe
								src="https://drive.google.com/file/d/1AVOQsA81WPKOP48GkquH57-ROQdCZuXP/preview"
								className="absolute top-0 left-0 w-full h-full border-0"
								allow="autoplay"
								title="Sportify Project Video"
							></iframe>
						</div>
					</section>

					<section className="glow-card rounded-2xl p-8 text-center bg-gray-900/40">
						<h2 className="text-xl font-semibold mb-4">Final SRS Report</h2>
						<p className="text-sm text-[var(--muted)] mb-6">
							Download the full Software Requirements Specification document to dive deeper into the project architecture and features.
						</p>
						<a
							href="/Sprtify_Final_Report_update.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-primary px-8 py-3 rounded-full font-medium"
							download
						>
							Download SRS Document (PDF)
						</a>
					</section>
				</article>
			</div>
		</div>
	);
}

import Link from "next/link";

export const metadata = {
	title: "OpenAI CV Parser | Portfolio",
	description: "Python tool using OpenAI API to parse resumes into structured JSON.",
};

export default function CVParserPage() {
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
					<h1 className="hero-title font-semibold mb-6">OpenAI CV Parser</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							This Python tool relies on the OpenAI API to extract and structure data from resumes. It was specifically made to parse CVs in bulk, which are then saved in a database.
						</p>
						<p className="mt-4">
							By structuring candidates into a searchable database format, the tool allows the client to easily search for and find the right people for companies that hired them to handle employee candidate selection. This automation dramatically reduces manual HR screening time while maintaining exceptional field extraction accuracy.
						</p>
					</section>

				</article>
			</div>
		</div>
	);
}
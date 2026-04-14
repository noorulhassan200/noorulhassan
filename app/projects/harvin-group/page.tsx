import Link from "next/link";
import Image from "next/image";

export const metadata = {
	title: "Harvin Group & Logistics | Portfolio",
	description: "Corporate web platforms for a business consulting client.",
};

export default function HarvinGroupPage() {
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
					<h1 className="hero-title font-semibold mb-6">Harvin Group & Logistics</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							I developed official corporate web platforms for a business consulting client, significantly improving their brand presence and digital footprint. The project involved designing and building two distinct but cohesive websites: one for their main consulting group and another dedicated to their logistics division.
						</p>
						<p className="mt-4">
							Both platforms were built with modern web standards in mind, achieving exceptional Lighthouse scores via Next.js optimization and server-side rendering (SSR). This ensures that the client's online presence is not only visually striking but also extremely fast, accessible, and SEO-friendly.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="section-title mb-8">Live Websites</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{/* Harvin Group Card */}
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/harvingroup.JPG"
										alt="Harvin Group Website Preview"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 50vw"
									/>
								</div>
								<div className="p-6 flex flex-col flex-grow">
									<h3 className="text-xl font-bold mb-2">Harvin Group</h3>
									<p className="text-sm text-[var(--muted)] mb-6 flex-grow">
										The primary corporate website showcasing business consulting services, corporate values, and leadership details.
									</p>
									<a
										href="https://www.harvingroup.com/"
										target="_blank"
										rel="noopener noreferrer"
										className="btn btn-primary w-full text-center"
									>
										Visit harvingroup.com ↗
									</a>
								</div>
							</div>

							{/* Harvin Logistics Card */}
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/harvinlogistics.jpg"
										alt="Harvin Logistics Website Preview"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 50vw"
									/>
								</div>
								<div className="p-6 flex flex-col flex-grow">
									<h3 className="text-xl font-bold mb-2">Harvin Logistics</h3>
									<p className="text-sm text-[var(--muted)] mb-6 flex-grow">
										A dedicated platform for their logistics division, tailored to highlight supply chain solutions, freight, and transport services.
									</p>
									<a
										href="https://www.harvinlogistics.com/"
										target="_blank"
										rel="noopener noreferrer"
										className="btn btn-primary w-full text-center"
									>
										Visit harvinlogistics.com ↗
									</a>
								</div>
							</div>
						</div>
					</section>
				</article>
			</div>
		</div>
	);
}

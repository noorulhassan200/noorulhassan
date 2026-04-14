import Link from "next/link";
import Image from "next/image";

export const metadata = {
	title: "Roshni Foundation | Portfolio",
	description: "Next.js website for an NGO to showcase mission and projects.",
};

export default function RoshniFoundationPage() {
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
					<h1 className="hero-title font-semibold mb-6">Roshni Foundation Website</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							I developed a comprehensive Next.js website for the Roshni Foundation, an NGO dedicated to supporting communities and showcasing their impactful mission and diverse projects.
						</p>
						<p className="mt-4">
							The platform features an accessible, responsive UI built with Next.js and Tailwind CSS, ensuring a seamless experience across all devices. A dynamic integration allows the foundation to easily manage news updates and donation campaigns, empowering them to focus on their core mission while maintaining a strong digital presence.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="section-title mb-8">Project Gallery</h2>
						<div className="grid md:grid-cols-1 gap-8">
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/roshnifoundation.JPG"
										alt="Roshni Foundation Project Preview 1"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 100vw"
									/>
								</div>
							</div>
							
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/roshnifoundation2.JPG"
										alt="Roshni Foundation Project Preview 2"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 100vw"
									/>
								</div>
							</div>

							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/roshnifoundation3.JPG"
										alt="Roshni Foundation Project Preview 3"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 100vw"
									/>
								</div>
							</div>
						</div>
					</section>
				</article>
			</div>
		</div>
	);
}

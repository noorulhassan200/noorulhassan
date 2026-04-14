import Link from "next/link";
import Image from "next/image";

export const metadata = {
	title: "Housing Price Predictor | Portfolio",
	description: "ML pipeline predicting housing prices using XGBoost and Streamlit UI.",
};

export default function PricePredictorPage() {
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
					<h1 className="hero-title font-semibold mb-6">California Housing Price Predictor</h1>

					<section className="glow-card rounded-2xl p-6 mb-10 text-[var(--muted)] leading-relaxed text-sm md:text-base">
						<p>
							An end-to-end Machine Learning pipeline designed to predict housing prices using the California Housing dataset. This project features a robust model built with XGBoost that processes and analyzes real estate data with high precision.
						</p>
						<p className="mt-4">
							The model interacts with users through a clean, interactive Streamlit interface. It handles data preprocessing, feature engineering, and model training seamlessly, allowing individuals to get real-time price predictions based on varying housing metrics.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="section-title mb-8">Project Gallery</h2>
						<div className="grid md:grid-cols-1 gap-8">
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/calforniapriceprediction.JPG"
										alt="California Price Predictor App Interface 1"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 100vw"
									/>
								</div>
							</div>
							
							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/calforniapriceprediction2.JPG"
										alt="California Price Predictor Project Dashboard 2"
										fill
										className="object-cover border-b border-[var(--card-border)]"
										sizes="(max-width: 768px) 100vw, 100vw"
									/>
								</div>
							</div>

							<div className="glow-card rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:-translate-y-2">
								<div className="relative aspect-[16/9] w-full bg-[#1a1206]">
									<Image
										src="/calforniapriceprediction3.JPG"
										alt="California Price Predictor Application View 3"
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

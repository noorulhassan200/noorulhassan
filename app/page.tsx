import type { CSSProperties } from "react";

type DelayStyle = CSSProperties & { ["--delay"]?: string };

const delayStyle = (delay: number): DelayStyle => ({
	"--delay": `${delay}ms`,
});

const experience = [
	{
		role: "Software Intern",
		timeframe: "Sep 2025 -- Dec 2025",
		company: "National Radio Telecommunication Corporation (NRTC)",
		location: "Islamabad, Pakistan",
		points: [
			"Developed and optimized internal web tools using React.js and Node.js, streamlining departmental workflows.",
			"Engineered REST APIs and refactored backend logic to reduce data retrieval time by 30%.",
			"Revamped UI components using modern CSS practices, improving application usability and responsiveness.",
		],
	},
	{
		role: "Freelance Developer",
		timeframe: "Jan 2024 -- Present",
		company: "Fiverr",
		location: "Remote",
		points: [
			"Delivered 3+ full-stack applications (Flutter, React) for clients in e-commerce and education sectors.",
			"Automated repetitive data entry tasks using Python scripts, reducing manual client effort by 40%.",
			"Provided end-to-end technical support, including deployment on Vercel and AWS.",
		],
	},
];

const projects = [
	{
		name: "Sportify (Academic Project)",
		summary:
			"MERN stack platform for sports engagement with live scores, media, and merchandise.",
		href: "/projects/sportify",
		points: [
			"Built 4 core modules (Live Scores, News, Store, Social Feed), boosting user engagement metrics by 60%.",
			"Architected a scalable backend using Node.js, Express, and MongoDB to handle concurrent user requests.",
		],
	},
	{
		name: "Harvin Group & Logistics Websites (Client Work)",
		summary: "Corporate web platforms for a business consulting client.",
		href: "/projects/harvin-group",
		points: [
			"Developed official sites improving brand presence: harvingroup.com & harvinlogistics.com.",
			"Achieved strong Lighthouse scores via Next.js optimization and server-side rendering (SSR).",
		],
	},
	{
		name: "California Housing Price Predictor (GitHub)",
		summary: "ML pipeline predicting housing prices using XGBoost and Streamlit UI.",
		href: "/projects/price-predictor",
		points: [
			"Developed an end-to-end pipeline including data preprocessing, feature engineering, and model evaluation.",
			"Deployed an interactive Streamlit interface for real-time predictions.",
		],
	},
	{
		name: "Roshni Foundation Website (Client Work)",
		summary: "Next.js website for an NGO to showcase mission and projects.",
		href: "/projects/roshni-foundation",
		points: [
			"Designed an accessible, responsive UI using Next.js and Tailwind CSS.",
			"Integrated a dynamic CMS for managing news and donation campaigns.",
		],
	},
	{
		name: "OpenAI CV Parser (Freelance)",
		summary:
			"Python tool using OpenAI API to parse resumes into structured JSON.",
		href: "/projects/cv-parser",
		points: [
			"Parsed 300+ resumes for automated screening, saving 80+ hours of manual HR work.",
			"Delivered results via JSON API with >95% field extraction accuracy.",
		],
	},
	{
		name: "Live Cricket Score Scraper (Personal)",
		summary: "Python-based app to scrape live scores from Cricbuzz.",
		href: "/projects/cricket-scraper",
		points: [
			"Engineered a scraper using BeautifulSoup to fetch live match data every 30 seconds.",
			"Built a Flask API wrapper to serve data, eliminating the need for paid APIs (saving ~$300/year).",
		],
	},
];

const skills = [
	{
		title: "Languages",
		items: ["JavaScript (ES6+)", "TypeScript", "Python", "C++", "SQL", "Java"],
	},
	{
		title: "Frontend",
		items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Redux"],
	},
	{
		title: "Backend",
		items: ["Node.js", "Express.js", "Flask", "FastAPI"],
	},
	{
		title: "Databases",
		items: ["MongoDB", "MySQL", "PostgreSQL"],
	},
	{
		title: "Tools & Cloud",
		items: ["Git", "GitHub", "Docker", "AWS", "Firebase", "Vercel", "Postman"],
	},
	{
		title: "Key Competencies",
		items: [
			"API Integration",
			"RESTful Architecture",
			"SEO Optimization",
			"Automation",
		],
	},
];

const certifications = [
	"Intermediate Machine Learning – Kaggle",
	"Intro to Machine Learning – Kaggle",
	"CCNA: Introduction to Networks – Cisco",
	"Certificate of Recognition – Symposium on Security & Stability in South Asia",
];

const services = [
	{
		title: "Full-stack Product Builds",
		description:
			"From concept to deployment with React, Next.js, Node.js, and cloud-ready architectures.",
	},
	{
		title: "Automation & AI Workflows",
		description:
			"Python automation, API integrations, and ML-backed tooling that saves time and cost.",
	},
	{
		title: "Performance & SEO",
		description:
			"Speed-focused experiences with measurable Lighthouse wins and thoughtful UI polish.",
	},
];


export default function Page() {
	return (
		<div className="page-shell min-h-screen">
			<div className="content-layer">
				<header className="px-6 pb-16 pt-10 md:px-10">
					<div className="mx-auto max-w-6xl space-y-12">
						<nav
							className="animate-fade-in flex flex-wrap items-center justify-between gap-4"
							style={delayStyle(40)}
						>
							<div className="section-kicker">
								Noor Ul Hassan Tariq
							</div>
							<div className="nav-shell flex flex-wrap items-center gap-4 rounded-full px-5 py-2 text-xs text-[var(--muted)]">
								<a href="#projects">Work</a>
								<a href="#services">Services</a>
								<a href="#experience">Experience</a>
								<a href="#skills">Skills</a>
							</div>
							<a className="btn btn-primary" href="mailto:noorulhassan200@gmail.com">
								Let’s talk
							</a>
						</nav>

						<div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
							<div
								className="glow-card animate-fade-up rounded-3xl px-8 py-10"
								style={delayStyle(120)}
							>
								<p className="section-kicker">
									Software Engineer | Full Stack Developer | Python Automation
								</p>
								<h1 className="hero-title mt-4 font-semibold">
									Building modern products and automation that scale.
								</h1>
								<p className="hero-subtitle mt-5 max-w-2xl">
									I help teams deliver high-impact web experiences, automation pipelines, and
									data-driven tools with crisp UX and reliable APIs.
								</p>
								<div className="mt-8 flex flex-wrap items-center gap-3">
									<a className="btn btn-primary" href="/Resume_noorulhassan.pdf" download>
										Download Resume
									</a>
									<a className="btn btn-ghost" href="mailto:noorulhassan200@gmail.com">
										Email me
									</a>
								</div>
								<div className="mt-8 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
									<span className="badge rounded-full px-3 py-1">Next.js</span>
									<span className="badge rounded-full px-3 py-1">React</span>
									<span className="badge rounded-full px-3 py-1">Python Automation</span>
									<span className="badge rounded-full px-3 py-1">APIs</span>
								</div>
							</div>

							<div className="grid gap-4">
								<div
									className="glow-card animate-fade-up rounded-2xl p-6"
									style={delayStyle(220)}
								>
									<p className="section-kicker">Availability</p>
									<h3 className="mt-3 text-xl font-semibold">
										Open to work in Lahore & Islamabad
									</h3>
									<p className="mt-2 text-sm text-[var(--muted)]">
										Remote, hybrid, or on-site collaborations.
									</p>
								</div>
								<div
									className="glow-card animate-fade-up rounded-2xl p-6"
									style={delayStyle(380)}
								>
									<p className="section-kicker">Contact</p>
									<div className="mt-4 space-y-3 text-sm">
										<a className="badge inline-flex rounded-full px-4 py-2" href="mailto:noorulhassan200@gmail.com">
											noorulhassan200@gmail.com
										</a>
										<a className="badge inline-flex rounded-full px-4 py-2" href="tel:+923126133969">
											+92 312 6133969
										</a>
										<a
											className="badge inline-flex rounded-full px-4 py-2"
											href="https://linkedin.com/in/noorulhassan200"
											target="_blank"
											rel="noreferrer"
										>
											LinkedIn
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</header>

				<main className="px-6 pb-20 md:px-10">
					<div className="mx-auto max-w-6xl space-y-20">
						<section
							id="projects"
							className="animate-fade-up space-y-8"
							style={delayStyle(160)}
						>
							<h2 className="section-title">Projects</h2>
							<div className="grid gap-6 lg:grid-cols-3">
								{projects.map((project, index) => {
									const CardContent = (
										<>
											<h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
											<p className="mt-3 text-sm text-[var(--muted)]">
												{project.summary}
											</p>
											<ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
												{project.points.map((point) => (
													<li key={point}>• {point}</li>
												))}
											</ul>
										</>
									);

									return project.href ? (
										<a
											key={project.name}
											href={project.href}
											className="glow-card animate-fade-up block rounded-2xl p-6 transition-transform hover:-translate-y-1 hover:shadow-lg"
											style={delayStyle(200 + index * 100)}
										>
											{CardContent}
										</a>
									) : (
										<div
											key={project.name}
											className="glow-card animate-fade-up rounded-2xl p-6"
											style={delayStyle(200 + index * 100)}
										>
											{CardContent}
										</div>
									);
								})}
							</div>
						</section>

						<section
							id="services"
							className="animate-fade-up space-y-8"
							style={delayStyle(200)}
						>
							<h2 className="section-title">What I Do</h2>
							<div className="grid gap-6 md:grid-cols-3">
								{services.map((service, index) => (
									<div
										key={service.title}
										className="glow-card animate-fade-up rounded-2xl p-6"
										style={delayStyle(240 + index * 90)}
									>
										<h3 className="text-lg font-semibold">{service.title}</h3>
										<p className="mt-3 text-sm text-[var(--muted)]">
											{service.description}
										</p>
									</div>
								))}
							</div>
						</section>

						<section
							id="experience"
							className="animate-fade-up space-y-8"
							style={delayStyle(220)}
						>
							<h2 className="section-title">Work Highlights</h2>
							<div className="grid gap-6 md:grid-cols-2">
								{experience.map((item, index) => (
									<div
										key={item.role}
										className="glow-card animate-fade-up rounded-2xl p-6"
										style={delayStyle(260 + index * 120)}
									>
										<p className="section-kicker">{item.company}</p>
										<h3 className="mt-3 text-xl font-semibold">{item.role}</h3>
										<p className="mt-2 text-sm text-[var(--muted)]">
											{item.location} · {item.timeframe}
										</p>
										<ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
											{item.points.map((point) => (
												<li key={point}>• {point}</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</section>

						<section
							id="skills"
							className="animate-fade-up space-y-8"
							style={delayStyle(240)}
						>
							<h2 className="section-title">Toolbox</h2>
							<div className="grid gap-6 md:grid-cols-2">
								{skills.map((group, index) => (
									<div
										key={group.title}
										className="glow-card animate-fade-up rounded-2xl p-6"
										style={delayStyle(280 + index * 90)}
									>
										<h3 className="text-lg font-semibold">{group.title}</h3>
										<div className="mt-4 flex flex-wrap gap-2">
											{group.items.map((item) => (
												<span
													key={item}
													className="badge rounded-full px-3 py-1 text-xs text-[var(--muted)]"
												>
													{item}
												</span>
											))}
										</div>
									</div>
								))}
							</div>
						</section>

						<section
							id="education"
							className="animate-fade-up space-y-8"
							style={delayStyle(280)}
						>
							<h2 className="section-title">Education & Credentials</h2>
							<div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
								<div className="glow-card rounded-2xl p-6">
									<h3 className="text-xl font-semibold">
										Bachelor in Software Engineering
									</h3>
									<p className="mt-2 text-sm text-[var(--muted)]">
										COMSATS University, Islamabad · 2021 -- 2025
									</p>
								</div>
								<div className="glow-card rounded-2xl p-6">
									<p className="section-kicker">Certifications</p>
									<ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
										{certifications.map((item) => (
											<li key={item}>• {item}</li>
										))}
									</ul>
								</div>
							</div>
						</section>

						<section
							id="community"
							className="animate-fade-up space-y-8"
							style={delayStyle(300)}
						>
							<h2 className="section-title">Community</h2>
							<div className="glow-card rounded-2xl p-6">
								<h3 className="text-xl font-semibold">
									Marketing Member — CSS Society
								</h3>
								<p className="mt-2 text-sm text-[var(--muted)]">
									COMSATS University, Islamabad · 2022 -- 2023
								</p>
								<ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
									<li>
										• Executed marketing campaigns for 6+ events, reaching 150+ students.
									</li>
									<li>
										• Managed social media content strategy, increasing event turnout by 40%.
									</li>
								</ul>
							</div>
						</section>

						<section
							className="animate-fade-up"
							style={delayStyle(320)}
						>
							<div className="glow-card rounded-2xl p-8 text-center">
								<p className="section-kicker">Let’s collaborate</p>
								<h2 className="mt-4 text-3xl font-semibold">
									Ready to ship something meaningful?
								</h2>
								<p className="mt-3 text-sm text-[var(--muted)]">
									I’m available for product builds, automation, and consulting.
								</p>
								<div className="mt-6 flex flex-wrap justify-center gap-3">
									<a className="btn btn-primary" href="mailto:noorulhassan200@gmail.com">
										Start a project
									</a>
									<a className="btn btn-ghost" href="https://linkedin.com/in/noorulhassan200" target="_blank" rel="noreferrer">
										LinkedIn
									</a>
								</div>
							</div>
						</section>
					</div>
				</main>

				<footer className="px-6 pb-12 md:px-10">
					<div className="mx-auto max-w-6xl border-t border-white/10 pt-8 text-sm text-[var(--muted)]">
						<div
							className="animate-fade-in flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
							style={delayStyle(200)}
						>
							<p>Let’s build something memorable.</p>
							<div className="flex flex-wrap gap-4">
								<a href="mailto:noorulhassan200@gmail.com">Email</a>
								<a href="https://linkedin.com/in/noorulhassan200" target="_blank" rel="noreferrer">
									LinkedIn
								</a>
								<span>Lahore · Islamabad</span>
							</div>
						</div>
					</div>
				</footer>
			</div>
		</div>
	);
}

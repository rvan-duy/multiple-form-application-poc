import Image from "next/image";
import Link from "next/link";
import stedinLogo from "./stedin_logo.jpg";
import { allFormDefinitions } from "@/lib/forms/definitions";
import { dummyApis, statusBadgeClass } from "@/lib/apis/dummy";

 

export default function Home() {
	return (
		
		<div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-950">
			<header className="mx-auto max-w-6xl px-6 pt-10 flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Image src={stedinLogo} alt="Stedin" className="h-10 w-auto" priority />
					<div>
						<h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">API Catalog</h1>
						<p className="text-sm text-black/60 dark:text-white/60">Discover, explore, and manage your APIs</p>
					</div>
				</div>
				<nav className="hidden sm:flex items-center gap-3">
					{allFormDefinitions.map((def) => (
						<Link
							key={def.slug}
							href={`/forms/${def.slug}`}
							className="inline-flex items-center rounded-full border border-black/10 dark:border-white/15 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition"
						>
							{`Create ${def.title}`}
						</Link>
					))}
				</nav>
			</header>

			<main className="mx-auto max-w-6xl px-6 py-10">
				<section className="mb-8">
					<div className="flex items-end justify-between gap-4">
						<div>
							<h2 className="text-xl font-semibold">Current APIs</h2>
							<p className="text-sm text-black/60 dark:text-white/60">Showing {dummyApis.length} APIs (dummy data)</p>
						</div>
						<Link
							href={`/forms/new-api`}
							className="inline-flex items-center rounded-full bg-black text-white px-4 py-2 text-sm font-medium hover:bg-black/85"
						>
							Create New API
						</Link>
					</div>
				</section>

				<section>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{dummyApis.map((api) => (
							<article
								key={api.id}
								className="rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur shadow-sm hover:shadow-md transition"
							>
								<div className="p-5 flex flex-col gap-3">
									<div className="flex items-start justify-between gap-3">
										<div>
											<h3 className="text-base font-semibold leading-tight">{api.name}</h3>
											<p className="text-xs text-black/60 dark:text-white/60">Owned by {api.owner}</p>
										</div>
										
									</div>
									<p className="text-sm text-black/75 dark:text-white/75 min-h-10">{api.description}</p>
									<div className="flex items-center gap-2 flex-wrap">
										<span className="text-xs rounded-full border border-black/10 dark:border-white/15 px-2 py-0.5">{api.type}</span>
										<span className="text-xs rounded-full border border-black/10 dark:border-white/15 px-2 py-0.5">{api.version}</span>
										<span className={`text-xs rounded-full border px-2 py-0.5 ${statusBadgeClass(api.status)}`}>{api.status}</span>
									</div>
									<div className="pt-2">
										<Link href={`/apis/${api.id}`} className="text-sm font-medium text-black hover:underline dark:text-white">
											View details
										</Link>
									</div>
								</div>
							</article>
						))}
					</div>
				</section>

				<section className="mt-12">
					<h2 className="text-xl font-semibold mb-4">Create</h2>
					<div className="flex flex-wrap items-center gap-3">
						{allFormDefinitions.map((def) => (
							<Link
								key={def.slug}
								href={`/forms/${def.slug}`}
								className="inline-flex items-center rounded-full bg-black text-white px-5 py-2 text-sm font-medium hover:bg-black/85"
							>
								{`Create ${def.title}`}
							</Link>
						))}
					</div>
				</section>
			</main>
		</div>
	);
}

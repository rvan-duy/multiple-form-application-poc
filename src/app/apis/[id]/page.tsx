import { notFound } from "next/navigation";
import Link from "next/link";
import { getApiById, statusBadgeClass } from "@/lib/apis/dummy";

export default async function ApiDetailsPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	const api = getApiById(id);
	if (!api) return notFound();

	return (
		<div className="mx-auto max-w-4xl p-6">
			<nav className="mb-6">
				<Link href="/" className="text-sm text-black/70 hover:underline dark:text-white/70">← Back to catalog</Link>
			</nav>
			<header className="mb-6 flex items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-semibold tracking-tight">{api.name}</h1>
					<p className="text-sm text-black/60 dark:text-white/60">Owned by {api.owner}</p>
				</div>
				<span className={`text-xs rounded-full border px-2 py-0.5 ${statusBadgeClass(api.status)}`}>{api.status}</span>
			</header>
			<section className="rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
					<div>
						<p className="text-xs text-black/60 dark:text-white/60">Type</p>
						<p className="text-sm font-medium">{api.type}</p>
					</div>
					<div>
						<p className="text-xs text-black/60 dark:text-white/60">Version</p>
						<p className="text-sm font-medium">{api.version}</p>
					</div>
					<div>
						<p className="text-xs text-black/60 dark:text-white/60">Owner</p>
						<p className="text-sm font-medium">{api.owner}</p>
					</div>
				</div>
				<p className="text-sm text-black/80 dark:text-white/80">{api.description}</p>
			</section>
			<section className="mt-8">
				<h2 className="text-lg font-semibold mb-3">Actions</h2>
				<div className="flex flex-wrap items-center gap-3">
					<Link href="#" className="inline-flex items-center rounded-full border border-black/10 dark:border-white/15 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5">Test in Console</Link>
					<Link href="#" className="inline-flex items-center rounded-full border border-black/10 dark:border-white/15 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5">View Docs</Link>
					<Link href="#" className="inline-flex items-center rounded-full bg-black text-white px-4 py-2 text-sm font-medium hover:bg-black/85">Request Access</Link>
				</div>
			</section>
		</div>
	);
}



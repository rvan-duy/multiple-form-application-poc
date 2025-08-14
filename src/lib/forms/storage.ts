"use client";

type Draft = Record<string, unknown>;

const getDraftKey = (slug: string) => `form:draft:${slug}`;

export function saveDraft(slug: string, values: Draft) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(getDraftKey(slug), JSON.stringify(values));
	} catch {}
}

export function loadDraft<TDraft extends Draft>(slug: string): TDraft | null {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(getDraftKey(slug));
		return raw ? (JSON.parse(raw) as TDraft) : null;
	} catch {
		return null;
	}
}

export function clearDraft(slug: string) {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(getDraftKey(slug));
	} catch {}
}



import { type FormDefinition } from "./types";

export const formRegistry = new Map<string, FormDefinition<unknown>>();

export function registerForm(def: FormDefinition<unknown>) {
	formRegistry.set(def.slug, def);
}

export function getForm(slug: string) {
	return formRegistry.get(slug);
}



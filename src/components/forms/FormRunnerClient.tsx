"use client";

import FormWizard from "@/components/forms/FormWizard";
import { customerIntakeSchema } from "@/lib/forms/schemas/customerIntake";
import { newApiSchema } from "@/lib/forms/schemas/newApi";
import { type SectionDefinition } from "@/lib/forms/types";
import type { FieldValues } from "react-hook-form";

type Props = {
	def: {
		slug: string;
		title: string;
		description?: string;
		sections: SectionDefinition[];
	};
};

function getSchemaForSlug(slug: string) {
	if (slug === "customer-intake") return customerIntakeSchema;
	if (slug === "new-api") return newApiSchema;
	throw new Error("Unknown form schema");
}

export default function FormRunnerClient({ def }: Props) {
	async function submit(values: Record<string, unknown>) {
		const res = await fetch(`/api/forms/${def.slug}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(values),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			alert(`Submission failed: ${body.error ? JSON.stringify(body.error) : res.status}`);
			return;
		}
		alert("Submitted! Draft cleared.");
	}

    return (
        <FormWizard
            formSlug={def.slug}
            sections={def.sections}
            zodSchema={getSchemaForSlug(def.slug) as unknown as import("zod").ZodType<FieldValues>}
            onSubmit={submit}
        />
    );
}



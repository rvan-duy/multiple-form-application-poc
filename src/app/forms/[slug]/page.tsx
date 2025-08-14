import { notFound } from "next/navigation";
import { registerAllForms } from "@/lib/forms/definitions";
import { getForm } from "@/lib/forms/registry";
import FormRunnerClient from "@/components/forms/FormRunnerClient";
import type { FormDefinition } from "@/lib/forms/types";

registerAllForms();

export default async function DynamicFormPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const def = getForm(slug);
    if (!def) return notFound();

	const clientDef = {
		slug: def.slug,
		title: def.title,
		description: def.description,
		sections: def.sections,
	};

    return (
        <div className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
            <h1 className="text-2xl font-semibold">{def.title}</h1>
            {def.description ? (
                <p className="text-black/70 dark:text-white/70">{def.description}</p>
            ) : null}
			<FormRunnerClient def={clientDef} />
            {/* Render current section fields inside FormWizard via SectionRenderer */}
            {/* For simplicity in this POC, SectionRenderer is used by pages to show active section fields */}
            {/* In a fuller implementation, FormWizard could accept a render prop to render fields. */}
        </div>
    );
}



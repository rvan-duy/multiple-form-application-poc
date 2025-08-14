"use client";

import { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm, type FieldValues, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type SectionDefinition } from "@/lib/forms/types";
import { clearDraft, loadDraft, saveDraft } from "@/lib/forms/storage";
import SectionRenderer from "./SectionRenderer";

type Props = {
	formSlug: string;
	sections: SectionDefinition[];
    zodSchema: unknown; // z.ZodObject-like
	onSubmit: (values: Record<string, unknown>) => Promise<void> | void;
};

export default function FormWizard({ formSlug, sections, zodSchema, onSubmit }: Props) {
    const methods = useForm({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(zodSchema as any) as any,
		mode: "onBlur",
		defaultValues: useMemo(() => loadDraft(formSlug) ?? {}, [formSlug]),
	});

	const [currentIndex, setCurrentIndex] = useState(0);
	const currentSection = sections[currentIndex];
	const isLast = currentIndex === sections.length - 1;

	useEffect(() => {
		const subscription = methods.watch((values) => {
			saveDraft(formSlug, values as Record<string, unknown>);
		});
		return () => subscription.unsubscribe();
	}, [formSlug, methods]);

	async function handleNext() {
		const isValid = await methods.trigger(
			currentSection.fields.map((f) => f.id as Path<FieldValues>)
		);
		if (!isValid) return;
		setCurrentIndex((i) => Math.min(i + 1, sections.length - 1));
	}

	function handlePrev() {
		setCurrentIndex((i) => Math.max(i - 1, 0));
	}

	async function handleSubmit(values: Record<string, unknown>) {
		await onSubmit(values);
		clearDraft(formSlug);
	}

	return (
		<FormProvider {...methods}>
			<form
				className="flex flex-col gap-6 max-w-2xl w-full"
				onSubmit={methods.handleSubmit(handleSubmit)}
			>
				<div className="flex items-center justify-between">
					<div className="text-sm text-black/70 dark:text-white/70">
						Step {currentIndex + 1} of {sections.length}
					</div>
					<div className="font-medium">{currentSection.title}</div>
				</div>

				{currentSection.description ? (
					<p className="text-sm text-black/60 dark:text-white/60">
						{currentSection.description}
					</p>
				) : null}

				<div className="flex flex-col gap-4">
					<SectionRenderer section={currentSection} />
				</div>

				<div className="flex items-center gap-3 pt-2">
					<button
						type="button"
						onClick={handlePrev}
						disabled={currentIndex === 0}
						className="h-10 px-4 rounded-md border border-black/10 dark:border-white/15 disabled:opacity-50"
					>
						Previous
					</button>
					{isLast ? (
						<button
							type="submit"
							className="h-10 px-4 rounded-md bg-black text-white dark:bg-white dark:text-black"
						>
							Submit
						</button>
					) : (
						<button
							type="button"
							onClick={handleNext}
							className="h-10 px-4 rounded-md bg-black text-white dark:bg-white dark:text-black"
						>
							Next
						</button>
					)}
				</div>
			</form>
		</FormProvider>
	);
}



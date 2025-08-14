"use client";

import { useFormContext, type FieldErrors } from "react-hook-form";

type Option = { value: string; label: string };

type Props = {
	name: string;
	label: string;
	options: Option[];
};

export default function SelectField({ name, label, options }: Props) {
	const {
		register,
		formState: { errors },
	} = useFormContext();

	const fieldError = (errors as FieldErrors)[name as keyof FieldErrors]?.message as
		| string
		| undefined;

	return (
		<div className="flex flex-col gap-1">
			<label className="text-sm font-medium" htmlFor={name}>
				{label}
			</label>
			<select
				id={name}
				{...register(name)}
				className="h-10 px-3 rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-black/20"
			>
				<option value="">Select...</option>
				{options.map((opt) => (
					<option key={opt.value} value={opt.value}>
						{opt.label}
					</option>
				))}
			</select>
			{fieldError ? <p className="text-red-600 text-xs">{fieldError}</p> : null}
		</div>
	);
}



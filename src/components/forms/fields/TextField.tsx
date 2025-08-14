"use client";

import { useFormContext, type FieldErrors } from "react-hook-form";

type Props = {
	name: string;
	label: string;
	placeholder?: string;
	type?: "text" | "email" | "number";
};

export default function TextField({ name, label, placeholder, type = "text" }: Props) {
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
			<input
				id={name}
				{...register(name)}
				type={type}
				placeholder={placeholder}
				className="h-10 px-3 rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-black/20"
			/>
			{fieldError ? <p className="text-red-600 text-xs">{fieldError}</p> : null}
		</div>
	);
}



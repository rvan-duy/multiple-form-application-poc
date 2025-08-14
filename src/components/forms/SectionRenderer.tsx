"use client";

import { type SectionDefinition } from "@/lib/forms/types";
import TextField from "./fields/TextField";
import SelectField from "./fields/SelectField";

type Props = {
	section: SectionDefinition;
};

export default function SectionRenderer({ section }: Props) {
	return (
		<div className="flex flex-col gap-4">
			{section.fields.map((field) => {
				if (field.kind === "text" || field.kind === "email" || field.kind === "number") {
					return (
						<TextField
							key={field.id}
							name={field.id}
							label={field.label}
							placeholder={field.placeholder}
							type={field.kind === "email" ? "email" : field.kind === "number" ? "number" : "text"}
						/>
					);
				}
				if (field.kind === "select") {
					return (
						<SelectField
							key={field.id}
							name={field.id}
							label={field.label}
							options={field.options ?? []}
						/>
					);
				}
				return (
					<div key={field.id} className="text-sm text-red-600">
						Unsupported field: {field.kind}
					</div>
				);
			})}
		</div>
	);
}



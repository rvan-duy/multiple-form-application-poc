import { type FormDefinition } from "@/lib/forms/types";
import { customerIntakeSchema, type CustomerIntake } from "@/lib/forms/schemas/customerIntake";

export const customerIntakeDefinition: FormDefinition<typeof customerIntakeSchema> = {
	slug: "customer-intake",
	title: "Customer Intake",
	description: "Provide your details to get started.",
	sections: [
		{
			id: "personal",
			title: "Personal Information",
			description: "Tell us who you are.",
			fields: [
				{ id: "firstName", label: "First name", kind: "text", placeholder: "Jane", required: true },
				{ id: "lastName", label: "Last name", kind: "text", placeholder: "Doe", required: true },
				{ id: "email", label: "Email", kind: "email", placeholder: "jane@example.com", required: true },
			],
		},
		{
			id: "address",
			title: "Address",
			description: "Where can we reach you?",
			fields: [
				{ id: "street", label: "Street", kind: "text", required: true },
				{ id: "city", label: "City", kind: "text", required: true },
				{ id: "postalCode", label: "Postal code", kind: "text", required: true },
			],
		},
		{
			id: "preferences",
			title: "Preferences",
			fields: [
				{
					id: "contactMethod",
					label: "Preferred contact method",
					kind: "select",
					options: [
						{ value: "email", label: "Email" },
						{ value: "phone", label: "Phone" },
						{ value: "none", label: "No preference" },
					],
				},
			],
		},
	],
	schema: customerIntakeSchema,
};

export type { CustomerIntake };



export type FieldKind = "text" | "email" | "number" | "select" | "checkboxGroup";

export type Option = {
	value: string;
	label: string;
};

export type FieldDefinition = {
	id: string;
	label: string;
	kind: FieldKind;
	placeholder?: string;
	required?: boolean;
	options?: Option[];
};

export type SectionDefinition = {
	id: string;
	title: string;
	description?: string;
	fields: FieldDefinition[];
};

export type FormDefinition<SchemaType> = {
	slug: string;
	title: string;
	description?: string;
	sections: SectionDefinition[];
	/** Zod schema type, kept generic to avoid direct zod import here */
	schema: SchemaType;
};



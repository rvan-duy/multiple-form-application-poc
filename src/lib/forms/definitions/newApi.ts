import { type FormDefinition } from "@/lib/forms/types";
import { newApiSchema, type NewApi } from "@/lib/forms/schemas/newApi";

export const newApiDefinition: FormDefinition<typeof newApiSchema> = {
	slug: "new-api",
	title: "New API",
	description: "Create a new API",
	sections: [
        {
            id: "apiType",
            title: "API Type",
            description: "Select the type of API you want to create",
            fields: [
                {
                    id: "apiType",
                    label: "API Type",
                    kind: "select",
                    options: [
                        { label: "Regular", value: "regular" },
                        { label: "Internal", value: "internal" },
                        { label: "External", value: "external" },
                        { label: "Third-party", value: "third-party" },
                        { label: "SAP", value: "sap" },
                    ],
                    required: true,
                },
            ],
        },  
        {
            id: "apiDetails",
            title: "API Details",
            description: "Enter the details of the API",
            fields: [
                {
                    id: "requester",
                    label: "Requester",
                    kind: "text",
                    required: true,
                },
                {
                    id: "apiName",
                    label: "API Name",
                    kind: "text",
                    required: true,
                },
                {
                    id: "apiVersion",
                    label: "API Version",
                    kind: "number",
                    required: true,
                },
                {
                    id: "apiDescription",
                    label: "API Description",
                    kind: "text",
                    required: true,
                },
            ],
        }
    ],
    schema: newApiSchema,
};

export type { NewApi };
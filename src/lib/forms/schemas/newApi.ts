import { z } from "zod";

export const newApiSchema = z.object({
	apiType: z.enum(["regular", "internal", "external", "third-party", "sap"]).default("regular"),
	requester: z.string().min(1, "Requester is required"),
	apiName: z.string().min(1, "API name is required"),
	apiVersion: z.number().min(1, "API version is required"),
	apiDescription: z.string().min(1, "API description is required"),
	devOpsItem: z.object({
		devOpsItemId: z.string().min(1, "DevOps item ID is required"),
		devOpsItemName: z.string().min(1, "DevOps item name is required"),
	}).optional(),
});

export type NewApi = z.infer<typeof newApiSchema>;
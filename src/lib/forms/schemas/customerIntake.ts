import { z } from "zod";

export const customerIntakeSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	email: z.email("Invalid email address"),
	street: z.string().min(1, "Street is required"),
	city: z.string().min(1, "City is required"),
	postalCode: z.string().min(1, "Postal code is required"),
	contactMethod: z.enum(["email", "phone", "none"]).optional().default("email"),
});

export type CustomerIntake = z.infer<typeof customerIntakeSchema>;



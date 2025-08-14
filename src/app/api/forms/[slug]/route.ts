import { NextResponse } from "next/server";
import { customerIntakeSchema } from "@/lib/forms/schemas/customerIntake";
import type { ZodTypeAny } from "zod";

// Simple in-memory storage for POC
const memoryStore = new Map<string, Array<Record<string, unknown>>>();

function getSchema(slug: string): ZodTypeAny | null {
	if (slug === "customer-intake") return customerIntakeSchema;
	return null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function POST(request: Request, { params }: { params: { slug: string } }) {
	const { slug } = params;
	const schema = getSchema(slug);
	if (!schema) return NextResponse.json({ error: "Unknown form" }, { status: 404 });

	const body = await request.json();
	const parsed = schema.safeParse(body);
	if (!parsed.success) {
		return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
	}

	const list = memoryStore.get(slug) ?? [];
	const record = {
		id: `${slug}-${Date.now()}`,
		...(parsed.data as Record<string, unknown>),
	};
	list.push(record);
	memoryStore.set(slug, list);

	return NextResponse.json({ id: record.id });
}



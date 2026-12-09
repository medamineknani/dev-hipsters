"use server";

import { headers } from "next/headers";
import type { ContactResult } from "@/lib/contact-schema";
import { processContactSubmission } from "@/lib/contact-service";

async function clientIp() {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

export async function submitContact(formData: FormData): Promise<ContactResult> {
  return processContactSubmission(formData, await clientIp());
}

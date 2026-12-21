import { NextRequest, NextResponse } from "next/server";
import {
    formspreePayload,
    isHoneypotFilled,
    parseConsultationForm,
} from "@/lib/consultation-lead";

export const runtime = "nodejs";
export const maxDuration = 30;

function configured(name: string) {
    return process.env[name]?.trim() ?? "";
}

export async function POST(request: NextRequest) {
    const contentLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > 64_000) {
        return NextResponse.json({ error: "Submission is too large." }, { status: 413 });
    }

    const data = await request.formData().catch(() => null);
    if (!data) {
        return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
    }

    // Give spambots a normal-looking response without notifying staff.
    if (isHoneypotFilled(data)) {
        return NextResponse.json({ accepted: true });
    }

    const parsed = parseConsultationForm(data);
    if (!parsed.ok) {
        return NextResponse.json({ error: parsed.error }, { status: 422 });
    }

    const formspreeId = configured("NEXT_PUBLIC_FORMSPREE_ID");
    if (!formspreeId) {
        console.error("NEXT_PUBLIC_FORMSPREE_ID is not configured");
        return NextResponse.json(
            { error: "Consultation submissions are temporarily unavailable." },
            { status: 503 },
        );
    }

    try {
        const formspreeResponse = await fetch(`https://formspree.io/f/${formspreeId}`, {
            method: "POST",
            body: formspreePayload(parsed.lead),
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(10_000),
        });
        if (!formspreeResponse.ok) {
            console.error("Formspree consultation submission failed", {
                status: formspreeResponse.status,
                submissionId: parsed.lead.submissionId,
            });
            return NextResponse.json(
                { error: "Could not send the consultation request." },
                { status: 502 },
            );
        }

        return NextResponse.json({ accepted: true });
    } catch (error) {
        console.error("Consultation submission failed", {
            submissionId: parsed.lead.submissionId,
            error: error instanceof Error ? error.message : "Unknown error",
        });
        return NextResponse.json(
            { error: "Could not send the consultation request." },
            { status: 502 },
        );
    }
}

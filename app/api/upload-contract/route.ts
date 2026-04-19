import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import { createServerSupabase } from "@/lib/supabase-server";
import { createServiceSupabase } from "@/lib/supabase";
import { countWords, sanitizeContractText } from "@/lib/sanitize";
import { encryptContractText } from "@/lib/encryption";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const supabaseAuth = await createServerSupabase();
  const { data } = await supabaseAuth.auth.getUser();
  const user = data.user;
  if (!user) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const service = createServiceSupabase();
  if (!service) {
    return NextResponse.json(
      { ok: false, error: "Server storage is not configured." },
      { status: 503 }
    );
  }

  const form = await request.formData();
  const file = form.get("file");
  const nameField = form.get("name");

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "Missing PDF file." }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ ok: false, error: "Only PDF uploads are supported." }, { status: 400 });
  }

  const name =
    typeof nameField === "string" && nameField.trim().length > 0
      ? nameField.trim().slice(0, 120)
      : "Untitled contract";

  const buffer = Buffer.from(await file.arrayBuffer());
  let text = "";
  try {
    const parser = new PDFParse({ data: buffer });
    const textResult = await parser.getText();
    text = textResult.text ?? "";
    await parser.destroy();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read that PDF. Try a text-based export." },
      { status: 400 }
    );
  }

  const sanitized = sanitizeContractText(text);
  if (!sanitized.ok) {
    return NextResponse.json({ ok: false, error: sanitized.error }, { status: 400 });
  }

  const storedText = encryptContractText(sanitized.text) ?? sanitized.text;

  const { data: inserted, error } = await service
    .from("contracts")
    .insert({
      user_id: user.id,
      name,
      original_text: storedText,
      word_count: countWords(sanitized.text),
      is_active: true,
    })
    .select("id, name, original_text")
    .single();

  if (error || !inserted) {
    return NextResponse.json(
      { ok: false, error: "Could not save contract to database." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    contract: { name: inserted.name as string, original_text: sanitized.text },
  });
}

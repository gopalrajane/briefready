import { analyzeRequest } from "@/lib/gemini";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const input = body && typeof body === "object" ? body as { originalText?: unknown; briefId?: unknown } : null;
    if (
      !input ||
      typeof input.originalText !== "string" ||
      input.originalText.trim().length === 0 ||
      input.originalText.length > 5000 ||
      (input.briefId !== undefined && (typeof input.briefId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.briefId)))
    ) {
      return Response.json({ error: "Enter a request of 1 to 5000 characters." }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const originalText = input.originalText.trim();
    const analysis = await analyzeRequest(originalText);
    const values = {
      title: originalText.slice(0, 60),
      original_request: originalText,
      analysis,
      draft_message: analysis.draftMessage,
    };
    const select = "id, user_id, title, original_request, analysis, draft_message, created_at";

    if (input.briefId) {
      const { data: brief, error } = await supabase
        .from("briefs")
        .update(values)
        .eq("id", input.briefId)
        .select(select)
        .single();
      if (error?.code === "PGRST116") return Response.json({ error: "This saved brief could not be found." }, { status: 404 });
      if (error || !brief) throw error ?? new Error("Brief was not updated");
      return Response.json({ brief });
    }

    const { data: brief, error } = await supabase
      .from("briefs")
      .insert({ user_id: user.id, ...values })
      .select(select)
      .single();

    if (error || !brief) throw error ?? new Error("Brief was not saved");
    return Response.json({ brief });
  } catch (error) {
    console.error("Brief analysis failed:", error);
    return Response.json({ error: "Unable to analyze this request right now." }, { status: 500 });
  }
}

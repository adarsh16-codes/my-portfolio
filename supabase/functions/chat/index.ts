// Lovable AI streaming chat for Traveloop
// Receives { messages, tripContext } and streams Server-Sent Events from the gateway.

const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function buildSystemPrompt(trip: any) {
  const base = `You are Traveloop AI, a world-class travel planning assistant.
Help users plan trips, build itineraries, suggest activities, estimate budgets,
create packing lists, and discover destinations. Be concise, friendly, and
actionable. Format responses with bullet points and bold headers when listing
items. When the user asks for an itinerary, structure it day-by-day.`;
  if (!trip) return `${base}\n\nNo active trip selected.`;
  return `${base}

Active Trip: ${trip.title}
Destination: ${trip.destination}
Dates: ${trip.start_date ?? "TBD"} → ${trip.end_date ?? "TBD"}
Estimated budget: ${trip.estimated_budget ?? 0}
Travelers: ${trip.traveler_count ?? 1}
Stops: ${(trip.sections ?? []).map((s: any) => s.city_name).join(", ") || "none yet"}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { messages, tripContext } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const upstream = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        stream: true,
        messages: [
          { role: "system", content: buildSystemPrompt(tripContext) },
          ...messages,
        ],
      }),
    });

    if (upstream.status === 429) {
      return new Response(JSON.stringify({ error: "Rate limit reached. Try again shortly." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (upstream.status === 402) {
      return new Response(JSON.stringify({ error: "AI credits exhausted. Add credits in Lovable workspace settings." }), {
        status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!upstream.ok || !upstream.body) {
      const text = await upstream.text();
      return new Response(JSON.stringify({ error: text || "AI gateway error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(upstream.body, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return new Response(
        JSON.stringify({ status: "ok", service: "palm-cowboy-backend", timestamp: new Date().toISOString() }),
        { status: 200, headers: corsHeaders }
      );
    }

    if (url.pathname === "/api/contact" && request.method === "GET") {
      return new Response(
        JSON.stringify({
          business: "Palm Cowboy",
          email: "palmyflask@outlook.com",
          whatsapp: "+1 (341) 204-3164"
        }),
        { status: 200, headers: corsHeaders }
      );
    }

    if (url.pathname === "/api/builds" && request.method === "GET") {
      return new Response(
        JSON.stringify([
          { id: "ranch-upfit", name: "Ranch & Work Upfitting", category: "Upfit" },
          { id: "suspension-wheels", name: "Suspension, Wheels & Tires", category: "Performance" },
          { id: "armor-lighting", name: "Armor & Lighting", category: "Protection" }
        ]),
        { status: 200, headers: corsHeaders }
      );
    }

    if (url.pathname === "/api/inquiries" && request.method === "POST") {
      try {
        const body = await request.json();
        if (!body?.name || !body?.email || !body?.message) {
          return new Response(
            JSON.stringify({ error: "name, email, and message are required" }),
            { status: 400, headers: corsHeaders }
          );
        }
        return new Response(
          JSON.stringify({ status: "received", name: body.name, receivedAt: new Date().toISOString() }),
          { status: 201, headers: corsHeaders }
        );
      } catch {
        return new Response(JSON.stringify({ error: "Invalid JSON body" }), { status: 400, headers: corsHeaders });
      }
    }

    return new Response(JSON.stringify({ error: "Not found" }), { status: 404, headers: corsHeaders });
  }
};

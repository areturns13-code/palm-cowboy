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
        JSON.stringify({ status: "ok", service: "palm-cowboy-api", timestamp: new Date().toISOString() }),
        { status: 200, headers: corsHeaders }
      );
    }

    if (url.pathname === "/api/trucks" && request.method === "GET") {
      const trucks = [
        {
          id: "f150-raptor",
          name: "Ford F-150 & Raptor",
          category: "Light-Duty Icon",
          summary: "EcoBoost and V8 powertrains, leveled stances, and all-terrain tires."
        },
        {
          id: "super-duty",
          name: "F-250 & F-350 Super Duty",
          category: "Heavy Hauler",
          summary: "Power Stroke diesel torque built for trailers and heavy loads."
        },
        {
          id: "custom-classic",
          name: "Custom & Classic Trucks",
          category: "All Makes Welcome",
          summary: "Lift kits, wheels & tires, saddle-inspired leather interiors, and ranch outfitting."
        }
      ];
      return new Response(JSON.stringify(trucks), { status: 200, headers: corsHeaders });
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

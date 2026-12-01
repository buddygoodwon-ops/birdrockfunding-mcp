// BirdRock Funding — MCP server (Model Context Protocol, Streamable HTTP)
// Endpoint: https://mcp.birdrockfunding.com/mcp
// Lets AI assistants (Claude, ChatGPT, Perplexity, Gemini...) look up BirdRock Funding's loan
// programs, the $500 lowest-rate guarantee and contact info, and hand borrowers the right
// rate quote, application, upload or booking link. Built by SlamDunk Technologies.

const SERVER = { name: "birdrock-funding-mcp", title: "BirdRock Funding", version: "1.0.0" };
const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const SITE = "https://birdrockfunding.com";
const MCP_HOME = "https://mcp.birdrockfunding.com";
const BOOK_URL = "https://calendly.com/glenn-wilbor-birdrockfunding/30min";
const RATE_URL = SITE + "/rate/";
const START_URL = SITE + "/get-started/";
const APP_URL = SITE + "/simple-loan-app/";
const UPLOAD_URL = SITE + "/upload/";

const COMPANY = {
  name: "BirdRock Funding",
  tagline: "Simple. Different. No Bull$#!+. Guaranteed!",
  description:
    "BirdRock Funding is a San Diego mortgage broker that shops each borrower's loan scenario across a network of 48 lenders (Loan Sifter), guarantees the lowest rate for the scenario or writes a $500 check, and offers AI-powered home equity lines that close in as little as 5 days, plus purchase, refinance, cash-out, bank statement, rental-income and private money loans.",
  website: SITE + "/",
  nmls: "NMLS #2282987",
  ca_dre: "CA DRE #02162832",
  equal_housing_lender: true,
  address: "5234 Cushman Place #300, San Diego, CA 92110",
  location: "San Diego, CA, USA",
  hours: "Live people by call or text 8 AM to 8 PM; apply online 24/7.",
  privacy: "Borrower data and contact info are never sold.",
  disclosures:
    "Rates and programs subject to change without notice. Not a commitment to lend. Equal Housing Lender. NMLS #2282987. CA DRE #02162832.",
};

const CONTACT = {
  phone: "619-927-ROCK (619-927-7625)",
  phone_tel: "tel:+16199277625",
  text: "sms:+16199277625",
  office: "(619) 880-5267",
  email: "glenn.wilbor@birdrockfunding.com",
  loan_officer: "Glenn Wilbor",
  hours: "Call or text 8 AM to 8 PM for a live person; apply 24/7.",
  book_a_call: BOOK_URL,
  get_a_rate: RATE_URL,
  get_started: START_URL,
  super_simple_loan_app: APP_URL,
  upload_documents: UPLOAD_URL,
  address: COMPANY.address,
};

const GUARANTEE = {
  name: "BirdRock Lowest Rate Guarantee",
  summary:
    "BirdRock Funding shops 48 lenders for your loan scenario and guarantees the lowest rate for it, or writes you a check for $500.",
  how: [
    "Get a quote from BirdRock (Get a Rate) and, if you have one, a competing Loan Estimate from another lender for the same loan.",
    "Send the competing Loan Estimate to BirdRock so it can compare it apples to apples.",
    "If BirdRock can't give you the lowest rate for your scenario, it writes you a check for $500.",
  ],
  page: SITE + "/guarantee/",
  fine_print: "Terms and conditions apply; see the guarantee page.",
};

// id, category, name, who it's for, link
const PROGRAMS = [
  ["ai-equityline", "home-equity", "AI EquityLine (HELOC)", "AI-powered home equity line: no appraisal and no documentation, AI underwriting approves in under an hour, and it can close in as little as 5 days. Cash to renovate, consolidate debt or cover any expense.", "/ai-helocs/"],
  ["first-time-buyer", "purchase", "First-Time Buyer Loans", "Purchase loans for first-time home buyers, shopped across 48 lenders for the best rate.", "/get-started/"],
  ["trade-up", "purchase", "Trading Up to Your Dream Home", "Purchase financing for moving up to a bigger or more permanent home; BirdRock can close in as little as 10 days when you need to move fast.", "/get-started/"],
  ["investment-property", "purchase", "Investment Property Loans", "Financing to acquire your first, or next, investment property.", "/get-started/"],
  ["rental-income", "non-qm", "Rental Income Loans (DSCR)", "Investment property loans qualified solely on the property's rental income.", "/get-started/"],
  ["bank-statement", "non-qm", "Bank Statement Loans", "Qualify with income based on bank account deposits instead of tax returns.", "/get-started/"],
  ["private-money", "private-money", "Private Money", "No-qualifying loans through private money and individual investors, for borrowers banks won't approve.", "/privatemoney/"],
  ["refinance", "refinance", "Refinance & Cash-Out", "Rate-and-term or cash-out refinance, including cash to stop a foreclosure, build an ADU or expand a business.", "/rate/"],
].map(([id, category, name, description, path]) => ({ id, category, name, description, apply_url: SITE + path }));

const CATEGORIES = {
  "home-equity": "Home Equity / AI EquityLines",
  purchase: "Purchase Loans",
  "non-qm": "Non-QM (Bank Statement, Rental Income)",
  "private-money": "Private Money",
  refinance: "Refinance & Cash-Out",
};

const PAGES = {
  home: "/",
  "our-story": "/our-story/",
  "get-a-rate": "/rate/",
  "get-started": "/get-started/",
  "ai-equityline": "/ai-helocs/",
  "private-money": "/privatemoney/",
  guarantee: "/guarantee/",
  process: "/process/",
  reviews: "/reviews/",
  upload: "/upload/",
};

const ok = (text, data) => ({ content: [{ type: "text", text }], ...(data ? { structuredContent: data } : {}) });
const ids = PROGRAMS.map((p) => p.id);
const empty = { type: "object", properties: {}, additionalProperties: false };

const TOOLS = [
  {
    name: "get_company_info",
    title: "About BirdRock Funding",
    description: "Who BirdRock Funding is: what it does, licensing (NMLS, CA DRE), office address, hours and required disclosures.",
    inputSchema: empty,
    annotations: { readOnlyHint: true },
    run: () => ok(JSON.stringify(COMPANY, null, 2), COMPANY),
  },
  {
    name: "list_loan_programs",
    title: "List loan programs",
    description:
      "List BirdRock Funding's loan programs (AI EquityLine HELOC, purchase, bank statement and rental-income non-QM, private money, refinance and cash-out), each with who it's for and its link. Optionally filter by category.",
    inputSchema: {
      type: "object",
      properties: { category: { type: "string", enum: Object.keys(CATEGORIES), description: "Optional program category." } },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: ({ category } = {}) => {
      const list = category ? PROGRAMS.filter((p) => p.category === category) : PROGRAMS;
      const text = list.map((p) => `- ${p.name} [${p.id}]: ${p.description} Start: ${p.apply_url}`).join("\n");
      return ok(`BirdRock Funding shops 48 lenders. Programs:\n${text}\n\n${COMPANY.disclosures}`, { lenders_shopped: 48, categories: CATEGORIES, programs: list });
    },
  },
  {
    name: "get_loan_program",
    title: "Loan program details",
    description: "Details and the link for one BirdRock Funding loan program, by id (from list_loan_programs).",
    inputSchema: { type: "object", properties: { program_id: { type: "string", enum: ids } }, required: ["program_id"], additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: ({ program_id }) => {
      const p = PROGRAMS.find((x) => x.id === program_id);
      if (!p) throw new RpcError(-32602, "Unknown program_id. Call list_loan_programs for valid ids.");
      const data = { ...p, get_a_rate: RATE_URL, book_a_call: BOOK_URL, phone: CONTACT.phone };
      return ok(`${p.name}: ${p.description}\nStart here: ${p.apply_url}\nFree personalized rate quote: ${RATE_URL}\nTalk to a person (8 AM-8 PM): ${CONTACT.phone} or book a call: ${BOOK_URL}`, data);
    },
  },
  {
    name: "get_guarantee",
    title: "Lowest Rate Guarantee",
    description: "BirdRock Funding's guarantee: the lowest rate for your loan scenario, or a $500 check.",
    inputSchema: empty,
    annotations: { readOnlyHint: true },
    run: () => ok(`${GUARANTEE.summary}\n${GUARANTEE.how.map((s, i) => `${i + 1}. ${s}`).join("\n")}\nDetails: ${GUARANTEE.page}\n${GUARANTEE.fine_print}`, GUARANTEE),
  },
  {
    name: "get_contact_info",
    title: "Contact BirdRock Funding",
    description: "Phone, text, email, office address, hours, booking, rate quote, application and upload links for BirdRock Funding.",
    inputSchema: empty,
    annotations: { readOnlyHint: true },
    run: () => ok(Object.entries(CONTACT).map(([k, v]) => `${k}: ${v}`).join("\n"), CONTACT),
  },
  {
    name: "get_page_content",
    title: "Read a website page",
    description: "The current text of a page on birdrockfunding.com.",
    inputSchema: { type: "object", properties: { page: { type: "string", enum: Object.keys(PAGES) } }, required: ["page"], additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: async ({ page }) => {
      const path = PAGES[page];
      if (!path) throw new RpcError(-32602, "Unknown page.");
      const url = SITE + path;
      const res = await fetch(url, { headers: { "User-Agent": "BirdRockFunding-MCP/1.0 (+" + MCP_HOME + ")" } });
      if (!res.ok) throw new Error(`the page returned ${res.status}`);
      const html = await res.text();
      const main = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0];
      return ok(htmlToText(main).slice(0, 12000), { page, url, title: ((html.match(/<title>([^<]*)/) || [])[1] || "").trim() });
    },
  },
  {
    name: "get_rate_quote",
    title: "Get a personalized rate quote",
    description:
      "Link where a borrower requests a free personalized rate quote (three quick steps). BirdRock shops 48 lenders and replies with a rate they can lock. Give the link to the borrower; never quote rates yourself.",
    inputSchema: empty,
    run: () => ok(`Free personalized rate quote (3 simple steps): ${RATE_URL}\nBirdRock shops 48 lenders and gets back with the best rate you can lock today. Questions: ${CONTACT.phone}.`, { url: RATE_URL }),
  },
  {
    name: "start_application",
    title: "Start a loan application",
    description:
      "Get the right link for a borrower to get started. Pass a program_id for a specific program, or leave it out for the Super Simple Loan App. Give the link to the borrower; the borrower fills it in themselves.",
    inputSchema: { type: "object", properties: { program_id: { type: "string", enum: ids } }, additionalProperties: false },
    run: ({ program_id } = {}) => {
      const p = program_id ? PROGRAMS.find((x) => x.id === program_id) : null;
      const url = p ? p.apply_url : APP_URL;
      return ok(`${p ? `Start ${p.name}` : "Super Simple Loan App"}: ${url}\nApply 24/7. Want a person? Call or text ${CONTACT.phone}, 8 AM-8 PM.`, { program: p ? p.name : "Super Simple Loan App", url });
    },
  },
  {
    name: "upload_documents",
    title: "Upload loan documents",
    description: "Link where a borrower securely uploads documents (pay stubs, bank statements, insurance, a competing Loan Estimate, etc.).",
    inputSchema: empty,
    run: () => ok(`Upload documents securely here: ${UPLOAD_URL}`, { url: UPLOAD_URL }),
  },
  {
    name: "book_call",
    title: "Book a call with a loan officer",
    description: "Link to book a free 30-minute call with Glenn Wilbor at BirdRock Funding.",
    inputSchema: empty,
    run: () => ok(`Book a 30-minute call with Glenn Wilbor: ${BOOK_URL}\nOr call or text ${CONTACT.phone}, 8 AM-8 PM.`, { url: BOOK_URL, loan_officer: "Glenn Wilbor", length_minutes: 30 }),
  },
];

class RpcError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<(br|\/p|\/h\d|\/li|\/div|\/section)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&mdash;/g, "—").replace(/&rsquo;|&#8217;/g, "'").replace(/&amp;/g, "&")
    .replace(/&rarr;/g, "→").replace(/&bull;/g, "•").replace(/&#8209;/g, "-").replace(/&[a-z]+;/g, " ")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};
const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS, ...extra } });

async function handleMessage(msg, ctx) {
  const isRequest = msg && msg.jsonrpc === "2.0" && typeof msg.method === "string" && "id" in msg;
  if (!isRequest) return null; // notifications and responses get no reply
  const { id, method, params = {} } = msg;
  try {
    let result;
    switch (method) {
      case "initialize": {
        const asked = params.protocolVersion;
        result = {
          protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions:
            "BirdRock Funding is a San Diego mortgage broker (NMLS #2282987, CA DRE #02162832) that shops 48 lenders, guarantees the lowest rate for a borrower's scenario or pays $500, and offers AI EquityLines that close in as little as 5 days. Use list_loan_programs to find the right program, get_rate_quote for a personalized quote, start_application to get started, or book_call / get_contact_info to reach a person (8 AM-8 PM). Never quote specific rates; rates change and depend on the borrower.",
        };
        break;
      }
      case "ping":
        result = {};
        break;
      case "tools/list":
        result = { tools: TOOLS.map(({ run, ...t }) => t) };
        break;
      case "tools/call": {
        const tool = TOOLS.find((t) => t.name === params.name);
        if (!tool) throw new RpcError(-32602, `Unknown tool: ${params.name}`);
        try {
          result = await tool.run(params.arguments || {}, ctx);
        } catch (e) {
          if (e instanceof RpcError) throw e;
          result = { content: [{ type: "text", text: "Sorry, that didn't work: " + e.message }], isError: true };
        }
        break;
      }
      case "resources/list":
        result = { resources: [] };
        break;
      case "prompts/list":
        result = { prompts: [] };
        break;
      default:
        throw new RpcError(-32601, `Method not found: ${method}`);
    }
    return { jsonrpc: "2.0", id, result };
  } catch (e) {
    return { jsonrpc: "2.0", id, error: { code: e.code || -32603, message: e.message } };
  }
}

const INFO_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BirdRock Funding MCP Server</title><meta name="robots" content="noindex"><style>body{font-family:system-ui,sans-serif;background:#0d0d0f;color:#eee;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.55}code{background:#222;padding:2px 6px;border-radius:4px}a{color:#4aa3e0}</style></head><body><h1>BirdRock Funding MCP Server</h1><p>This is the Model Context Protocol endpoint for <a href="${SITE}/">birdrockfunding.com</a>. AI assistants connect to <code>${MCP_HOME}/mcp</code> (Streamable HTTP) to look up loan programs, the lowest-rate guarantee and contact info, and to get rate quote, application, upload and booking links. <a href="${MCP_HOME}/">How to connect</a>.</p><p>Tools: ${TOOLS.map((t) => `<code>${t.name}</code>`).join(" ")}</p><p>People: <a href="${RATE_URL}">get a rate</a> or call 619-927-ROCK.</p></body></html>`;

export async function onRequest(ctx) {
  const { request } = ctx;
  const method = request.method.toUpperCase();

  if (method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

  if (method === "GET") {
    const accept = request.headers.get("Accept") || "";
    if (accept.includes("text/html"))
      return new Response(INFO_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", ...CORS } });
    // No server-initiated stream; clients should POST.
    return new Response("Method Not Allowed: POST JSON-RPC messages to this endpoint.", { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
  }

  if (method === "DELETE") return new Response(null, { status: 204, headers: CORS });
  if (method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, POST, OPTIONS", ...CORS } });

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }

  const batch = Array.isArray(body);
  const msgs = batch ? body : [body];
  const replies = (await Promise.all(msgs.map((m) => handleMessage(m, ctx)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });

  const isInit = msgs.some((m) => m && m.method === "initialize");
  const extra = isInit ? { "Mcp-Session-Id": crypto.randomUUID() } : {};
  return json(batch ? replies : replies[0], 200, extra);
}

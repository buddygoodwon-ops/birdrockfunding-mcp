/* See Like AI Sees — the AI's-eye view of each BirdRock Funding page.
   Served from mcp.birdrockfunding.com and loaded on birdrockfunding.com with one script tag.
   Adds a floating "See Like an AI MCP" button. Clicking it (or opening
   any page with ?view=ai) shows what ChatGPT, Claude, Perplexity & Gemini read on this page:
   summary, entities, structured data, actions an AI can take, headings, links, and the
   live tools from our MCP server at mcp.birdrockfunding.com/mcp. Everything is read from the page itself. */
(function () {
  if (window.__brfSeeLikeAI) return;
  window.__brfSeeLikeAI = true;

  // Use whichever host served this script (mcp.birdrockfunding.com, or birdrockfunding-mcp.pages.dev until DNS is set up).
  var BASE = (function () { try { return new URL(document.currentScript.src).origin; } catch (e) { return "https://mcp.birdrockfunding.com"; } })();
  var MCP_URL = BASE + "/mcp";
  var MCP_HOME = BASE + "/";
  var LOGO = "https://birdrockfunding.com/wp-content/uploads/2023/08/Birdrock-Funding.png";
  var PAGES = [
    ["Home", "/"],
    ["Get a Rate", "/rate/"],
    ["AI EquityLines", "/ai-helocs/"],
    ["Private Money", "/privatemoney/"],
    ["Get Started", "/get-started/"],
    ["Lowest Rate Guarantee", "/guarantee/"],
  ];

  var CSS =
    ".slai-btn{display:inline-flex;align-items:center;gap:8px;margin:18px auto 0;padding:11px 22px;border:0;border-radius:999px;cursor:pointer;" +
    "font:600 14.5px Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#fff;" +
    "background:linear-gradient(90deg,#1f6fb2,#4aa3e0);box-shadow:0 6px 18px rgba(74,163,224,.35);transition:transform .15s,box-shadow .15s}" +
    ".slai-btn:hover,.slai-btn:focus-visible{transform:translateY(-1px);box-shadow:0 8px 24px rgba(74,163,224,.5);outline:none}" +
    ".slai-wrap{text-align:center}" +
    ".slai-fab{position:fixed;left:18px;bottom:72px;z-index:2147482000;margin:0;padding:10px 18px;font-size:13.5px}" +
    "@media(max-width:600px){.slai-fab{left:12px;bottom:68px;padding:9px 14px;font-size:12.5px}}" +
    "html.slai-open .slai-fab{display:none}" +
    ".slai-ov{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:radial-gradient(1200px 600px at 20% -10%,#1d2330 0%,#0d0d0f 55%) fixed;" +
    "color:#e8ecf5;font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased}" +
    ".slai-in{max-width:1040px;margin:0 auto;padding:28px 20px 90px}" +
    ".slai-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px}" +
    ".slai-brand{display:flex;align-items:center;gap:12px}.slai-brand img{width:96px;height:54px;object-fit:contain;border-radius:10px;background:#fff;padding:4px}" +
    ".slai-brand h2{margin:0;font:700 28px/1 Oswald,Impact,sans-serif;letter-spacing:.02em;text-transform:uppercase;color:#fff;text-shadow:2px 2px 0 #000}" +
    ".slai-brand h2 span{color:#4aa3e0}.slai-sub{color:#98a2ba;font-size:12.5px;margin-top:4px}" +
    ".slai-back{border:0;border-radius:999px;padding:12px 22px;cursor:pointer;font:600 14px Inter,sans-serif;color:#fff;" +
    "background:linear-gradient(90deg,#d7263d,#ef3a50);box-shadow:0 6px 18px rgba(215,38,61,.35)}" +
    ".slai-card{background:rgba(24,25,30,.92);border:1px solid rgba(120,140,190,.22);border-radius:16px;padding:16px 18px;margin-bottom:16px}" +
    ".slai-h{font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#98a2ba;margin:0 0 10px}" +
    ".slai-score{display:flex;align-items:center;gap:16px}" +
    ".slai-ring{--p:0;--c:#2ecc71;width:66px;height:66px;border-radius:50%;flex:none;display:grid;place-items:center;" +
    "background:conic-gradient(var(--c) calc(var(--p)*1%),rgba(255,255,255,.08) 0)}" +
    ".slai-ring b{width:52px;height:52px;border-radius:50%;background:#16171b;display:grid;place-items:center;font-size:19px;color:#fff}" +
    ".slai-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.slai-grid{grid-template-columns:1fr}}" +
    ".slai-row{background:rgba(255,255,255,.035);border:1px solid rgba(120,140,190,.18);border-radius:10px;padding:7px 11px;margin-bottom:7px;font-size:13px;word-break:break-word}" +
    ".slai-k{color:#4aa3e0;font-weight:600}.slai-row a{color:#e8ecf5;text-decoration:none}.slai-row a:hover{color:#4aa3e0}" +
    ".slai-act{display:flex;align-items:center;gap:10px}" +
    ".slai-tag{flex:none;min-width:54px;text-align:center;font-size:10px;font-weight:700;letter-spacing:.08em;padding:3px 8px;border-radius:999px;background:rgba(74,163,224,.14);color:#4aa3e0}" +
    ".slai-tag.red{background:rgba(239,58,80,.15);color:#ff6b7d}.slai-dim{color:#98a2ba;font-size:12px}" +
    ".slai-h3{margin:12px 0 8px;font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#98a2ba}" +
    ".slai-pre{margin:0;max-height:420px;overflow:auto;background:#070b17;border-radius:10px;padding:12px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;color:#bcd7ff;white-space:pre-wrap;word-break:break-word}" +
    ".slai-chk{display:flex;gap:10px;align-items:flex-start}.slai-pass{color:#2ecc71;font-weight:700;font-size:11px;letter-spacing:.08em;flex:none;width:38px}" +
    ".slai-fail{color:#ff6b7d;font-weight:700;font-size:11px;letter-spacing:.08em;flex:none;width:38px}" +
    ".slai-foot{text-align:center;color:#98a2ba;font-size:12.5px;margin-top:22px}" +
    "html.slai-open,html.slai-open body{overflow:hidden}";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function txt(el) { return (el && (el.innerText || el.textContent) || "").replace(/\s+/g, " ").trim(); }
  function inOverlay(el) { return !!(el.closest && el.closest(".slai-ov,.slai-wrap")); }

  function jsonLd() {
    var out = [];
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
      try { var j = JSON.parse(s.textContent); (Array.isArray(j) ? j : [j]).forEach(function (x) { out.push(x); }); } catch (e) {}
    });
    return out;
  }

  function actions() {
    var seen = {}, list = [];
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (inOverlay(a)) return;
      var h = a.getAttribute("href"), tag = null, label = txt(a);
      if (/^tel:/i.test(h)) tag = "PHONE";
      else if (/^sms:/i.test(h)) tag = "SMS";
      else if (/^mailto:/i.test(h)) tag = "EMAIL";
      else if (/calendly\.com/i.test(h)) tag = "BOOK";
      else if (/\/upload\/?$/i.test(h)) tag = "UPLOAD";
      else if (/\/rate\/?$/i.test(h)) tag = "QUOTE";
      else if (/\/(get-started|simple-loan-app|ai-helocs|privatemoney)\/?$/i.test(h)) tag = "APPLY";
      if (!tag) return;
      var key = tag === "APPLY" || tag === "UPLOAD" || tag === "BOOK" || tag === "QUOTE" ? h.replace(/\/$/, "") : h;
      if (seen[key]) return;
      seen[key] = 1;
      if (!label) label = a.getAttribute("aria-label") || a.title || tag;
      if (tag === "PHONE" && !/\d/.test(label)) label = "Call " + label;
      list.push({ tag: tag, label: label, href: h });
    });
    var order = { BOOK: 0, QUOTE: 1, APPLY: 2, UPLOAD: 3, PHONE: 4, SMS: 5, EMAIL: 6 };
    return list.sort(function (a, b) { return order[a.tag] - order[b.tag]; });
  }

  function build() {
    var path = location.pathname;
    var title = document.title;
    var desc = (document.querySelector('meta[name="description"]') || {}).content || "";
    var heads = [].slice.call(document.querySelectorAll("h1,h2,h3,h4")).filter(function (h) { return !inOverlay(h) && txt(h); });
    var h1s = heads.filter(function (h) { return h.tagName === "H1"; });
    var links = [].slice.call(document.querySelectorAll("a[href]")).filter(function (a) { return !inOverlay(a) && txt(a); });
    var ld = jsonLd();
    var acts = actions();

    var checks = [
      [!!title, "Page title", title ? "Title set: " + title : "No <title>."],
      [desc.length >= 50, "Meta description", desc ? "Summary AI can quote (" + desc.length + " characters)." : "No meta description."],
      [ld.length > 0, "Structured data", "JSON-LD present (" + ld.length + " block" + (ld.length === 1 ? "" : "s") + ")."],
      [h1s.length >= 1, "Semantic H1", h1s.length ? "Page exposes a primary heading." : "No H1 heading."],
      [heads.length >= 3, "Content extractability", heads.length + " headings give a clear structure for extraction."],
      [acts.length > 0, "Machine actions", acts.length + " actionable endpoint(s) exposed for AI to book, apply, upload, call, text or email."],
      [true, "MCP server", "Live MCP endpoint at " + MCP_URL + " for AI agents."],
    ];
    var passed = checks.filter(function (c) { return c[0]; }).length;
    var score = Math.round((passed / checks.length) * 100);
    var verdict = score >= 85 ? "Strong — AI can readily cite this page." : score >= 60 ? "Fair — AI can read this page, with gaps." : "Weak — AI will struggle to cite this page.";
    var ring = score >= 85 ? "#2ecc71" : score >= 60 ? "#f1c40f" : "#ef3a50";

    var ents = ['<div class="slai-row"><span class="slai-k">Title:</span> ' + esc(title) + "</div>"];
    ld.forEach(function (x) {
      var t = [].concat(x["@type"] || "Thing").join("/");
      ents.push('<div class="slai-row"><span class="slai-k">schema:' + esc(t) + ":</span> " + esc(x.name || x.headline || x.url || "") + "</div>");
    });
    ents.push('<div class="slai-row"><span class="slai-k">headings:</span> ' + heads.length + "</div>");
    ents.push('<div class="slai-row"><span class="slai-k">links:</span> ' + links.length + "</div>");

    var pages = PAGES.map(function (p) {
      var here = location.pathname === p[1];
      return '<div class="slai-row"><span class="slai-k">' + (here ? "this page:" : "page:") + '</span> <a href="' + p[1] + '?view=ai">' + esc(p[0]) + "</a></div>";
    }).join("");

    var actHtml = acts.length
      ? acts.map(function (a) {
          return '<div class="slai-row slai-act"><span class="slai-tag' + (a.tag === "BOOK" || a.tag === "APPLY" || a.tag === "QUOTE" ? " red" : "") + '">' + a.tag +
            '</span><span>' + esc(a.label) + '</span> <span class="slai-dim">' + esc(a.href) + "</span></div>";
        }).join("")
      : '<div class="slai-row slai-dim">No actions found on this page.</div>';

    var outline = heads.map(function (h) {
      var lvl = +h.tagName[1];
      return '<div class="slai-row" style="margin-left:' + (lvl - 1) * 14 + 'px"><span class="slai-k">' + h.tagName + "</span> " + esc(txt(h)) + "</div>";
    }).join("");

    var seenL = {};
    var linkHtml = links.filter(function (a) {
      var k = txt(a) + "|" + a.getAttribute("href");
      if (seenL[k]) return false;
      seenL[k] = 1;
      return true;
    }).map(function (a) {
      return '<div class="slai-row">' + esc(txt(a)) + ' <span class="slai-dim">→ ' + esc(a.getAttribute("href")) + "</span></div>";
    }).join("");

    var chk = checks.map(function (c) {
      return '<div class="slai-row slai-chk"><span class="' + (c[0] ? "slai-pass" : "slai-fail") + '">' + (c[0] ? "PASS" : "FIX") + "</span><span><b>" + esc(c[1]) + ".</b> " + esc(c[2]) + "</span></div>";
    }).join("");

    return (
      '<div class="slai-in">' +
      '<div class="slai-top"><div class="slai-brand"><img src="' + LOGO + '" alt=""><div><h2>See Like <span>AI</span> Sees</h2>' +
      '<div class="slai-sub">The AI’s-eye view of this page — ' + esc(path) + "</div></div></div>" +
      '<button type="button" class="slai-back">Back to Human View</button></div>' +
      '<div class="slai-card slai-score"><div class="slai-ring" style="--p:' + score + ";--c:" + ring + '"><b>' + score + "</b></div>" +
      "<div><b>AI-readability: " + score + "/100.</b> " + esc(verdict) + "</div></div>" +
      '<div class="slai-card"><div class="slai-h">Summary</div>' + esc(desc || txt(document.querySelector(".lede")) || "No summary found.") + "</div>" +
      '<div class="slai-grid"><div class="slai-card"><div class="slai-h">Entities &amp; Structure</div>' + ents.join("") +
      '<div class="slai-h3">Site Structure — ' + PAGES.length + " pages</div>" + pages + "</div>" +
      '<div><div class="slai-card"><div class="slai-h">Actions an AI can take</div>' + actHtml + "</div>" +
      '<div class="slai-card"><div class="slai-h">MCP Server</div>' +
      '<div class="slai-row slai-act"><span class="slai-tag">MCP</span><span>' + esc(MCP_URL) + "</span></div>" +
      '<div class="slai-dim" style="margin:4px 0 8px">AI agents connect here (Streamable HTTP) to look up programs and get rate quote, application, upload and booking links. <a href="' + MCP_HOME + '" style="color:#4aa3e0">How to connect →</a></div>' +
      '<div class="slai-mcp-tools"><div class="slai-row slai-dim">Loading live tools…</div></div></div></div></div>' +
      '<div class="slai-grid"><div class="slai-card"><div class="slai-h">Heading Outline</div>' + outline + "</div>" +
      '<div class="slai-card"><div class="slai-h">Links Exposed</div>' + linkHtml + "</div></div>" +
      '<div class="slai-card"><div class="slai-h">Structured Data (JSON-LD)</div><pre class="slai-pre">' + esc(JSON.stringify(ld, null, 2)) + "</pre></div>" +
      '<div class="slai-card"><div class="slai-h">AI-Readability Checks</div>' + chk + "</div>" +
      '<div class="slai-foot">BirdRock Funding · MCP Server Mode · Built by SlamDunk Technologies — how ChatGPT, Claude, Perplexity &amp; Gemini read our site.</div>' +
      "</div>"
    );
  }

  function loadTools(ov) {
    var box = ov.querySelector(".slai-mcp-tools");
    fetch(MCP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var tools = (j.result && j.result.tools) || [];
        box.innerHTML = '<div class="slai-h3">' + tools.length + " live tools</div>" + tools.map(function (t) {
          return '<div class="slai-row"><span class="slai-k">' + esc(t.name) + "</span> " + '<span class="slai-dim">' + esc(t.description) + "</span></div>";
        }).join("");
      })
      .catch(function () { box.innerHTML = '<div class="slai-row slai-dim">Couldn’t reach the MCP server right now.</div>'; });
  }

  var ov = null, lastFocus = null;
  function setParam(on) {
    try {
      var u = new URL(location.href);
      if (on) u.searchParams.set("view", "ai"); else u.searchParams.delete("view");
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  function open() {
    if (ov) return;
    lastFocus = document.activeElement;
    ov = document.createElement("div");
    ov.className = "slai-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "See Like AI Sees");
    ov.innerHTML = build();
    document.body.appendChild(ov);
    document.documentElement.classList.add("slai-open");
    ov.querySelector(".slai-back").addEventListener("click", close);
    ov.querySelector(".slai-back").focus();
    loadTools(ov);
    setParam(true);
  }
  function close() {
    if (!ov) return;
    ov.remove();
    ov = null;
    document.documentElement.classList.remove("slai-open");
    setParam(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function init() {
    var st = document.createElement("style");
    st.id = "see-like-ai-css";
    st.textContent = CSS;
    document.head.appendChild(st);

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "slai-btn slai-fab";
    fab.setAttribute("aria-label", "See this page like an AI sees it");
    fab.textContent = "See Like an AI MCP";
    fab.addEventListener("click", open);
    document.body.appendChild(fab);

    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    if (/[?&]view=ai\b/.test(location.search)) open();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

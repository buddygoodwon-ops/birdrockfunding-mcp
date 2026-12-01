# BirdRock Funding MCP Server

The MCP server and "See Like AI Sees" view for birdrockfunding.com. It is a copy of the America's Best Lenders and SlamDunk Technologies setup, built by SlamDunk Technologies.

| URL | What it is |
|---|---|
| `https://mcp.birdrockfunding.com/mcp` | MCP endpoint (Streamable HTTP, public, no auth), 10 tools |
| `https://mcp.birdrockfunding.com/` | "See Like AI Sees" page: how to connect Claude or ChatGPT, the tools, sample questions |
| `https://mcp.birdrockfunding.com/see-like-ai.js` | Script that adds the floating **See Like an AI MCP** button and AI view to every birdrockfunding.com page |

## Files
- `functions/mcp.js`: the MCP server, as a Cloudflare Pages Function (same engine as ABL's `/mcp`)
- `index.html`: the public MCP server page
- `see-like-ai.js`: the AI view for the WordPress site
- `_redirects`: `/mcpserver` and `/ai` both go to `/`

## Deploy (Cloudflare Pages, same as americasbestlenders.com)
1. Create the GitHub repo `buddygoodwon-ops/birdrockfunding-mcp` and push these files.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, then Connect to Git. Pick `birdrockfunding-mcp`. Leave the build command empty and set the output directory to `/`. Deploy.
3. Under the project's **Custom domains**, add `mcp.birdrockfunding.com`. If birdrockfunding.com's DNS isn't on Cloudflare, add the CNAME record it shows (`mcp` pointing to `<project>.pages.dev`) wherever the domain's DNS lives.
4. Test it: open `https://mcp.birdrockfunding.com/`. The green badge should read "MCP server live · 10 tools".

## Add the button to the WordPress site
In WordPress admin, add this to the site footer. You can use a plugin like WPCode under "Footer", or the theme's footer scripts box:

```html
<script src="https://mcp.birdrockfunding.com/see-like-ai.js" defer></script>
```

You can also add a footer link: `<a href="https://mcp.birdrockfunding.com/">See Like AI MCP →</a>`

When the site moves off WordPress, use the same script tag. Nothing in the MCP server needs to change, unless page URLs change. In that case, update `PAGES` and `PROGRAMS` in `functions/mcp.js`.

## Tools
`get_company_info`, `list_loan_programs`, `get_loan_program`, `get_guarantee`, `get_contact_info`, `get_page_content`, `get_rate_quote`, `start_application`, `upload_documents`, `book_call`

Look-ups and links only. AI never quotes rates, and borrowers fill in forms themselves.

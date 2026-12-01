import asyncio
import os
from playwright.async_api import async_playwright

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ScrapeGraphAI Documentation</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    background-color: #0D1117;
    color: #E6EDF3;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 32px 28px;
    width: 640px;
    margin: 0 auto;
    -webkit-font-smoothing: antialiased;
  }
  h2 {
    font-size: 24px;
    font-weight: 700;
    color: #F0F6FC;
    margin-bottom: 16px;
    letter-spacing: -0.3px;
  }
  h3 {
    font-size: 19px;
    font-weight: 600;
    color: #F0F6FC;
    margin-top: 28px;
    margin-bottom: 14px;
  }
  p.desc {
    font-size: 15px;
    line-height: 1.5;
    color: #8B949E;
    margin-bottom: 16px;
  }
  .code-block {
    position: relative;
    background-color: #161B22;
    border: 1px solid #30363D;
    border-radius: 12px;
    padding: 20px 22px;
    font-family: 'Fira Code', 'JetBrains Mono', Consolas, monospace;
    font-size: 14.5px;
    line-height: 1.65;
    color: #E6EDF3;
    margin-bottom: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  .copy-btn {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid #30363D;
    background: #21262D;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #8B949E;
  }
  .copy-btn svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
  }
  /* Syntax colors */
  .keyword { color: #FF7B72; font-weight: 500; }
  .import { color: #FFA657; }
  .comment { color: #8B949E; font-style: italic; }
  .string { color: #A5D6FF; }
  .function { color: #D2A8FF; }
  .property { color: #7EE787; }
  .number { color: #79C0FF; }
  .punct { color: #C9D1D9; }
</style>
</head>
<body>

  <h2>Extract Company Information</h2>

  <div class="code-block">
    <div class="copy-btn">
      <svg viewBox="0 0 16 16"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>
    </div>
    <span class="keyword">from</span> <span class="import">scrapegraph_py</span> <span class="keyword">import</span> <span class="property">ScrapeGraphAI</span><br><br>
    <span class="comment"># Initialize the client with your API key</span><br>
    sgai = <span class="function">ScrapeGraphAI</span>(<span class="property">api_key</span>=<span class="string">"your-api-key-here"</span>)<br><br>
    <span class="comment"># Extract request to extract company details</span><br>
    response = sgai.<span class="function">extract</span>(<br>
    &nbsp;&nbsp;<span class="string">"Extract company name, description, industry, headquarters location, emp..."</span>,<br>
    &nbsp;&nbsp;<span class="property">url</span>=<span class="string">"https://www.hubspot.com/company/about"</span>,<br>
    )<br><br>
    <span class="keyword">if</span> response.<span class="property">status</span> == <span class="string">"success"</span>:<br>
    &nbsp;&nbsp;<span class="function">print</span>(<span class="string">"Result:"</span>, response.<span class="property">data</span>.<span class="property">json_data</span>)
  </div>

  <h3>Example Output:</h3>

  <div class="code-block">
    <div class="copy-btn">
      <svg viewBox="0 0 16 16"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>
    </div>
    {<br>
    &nbsp;&nbsp;<span class="property">"company_name"</span>: <span class="string">"HubSpot"</span>,<br>
    &nbsp;&nbsp;<span class="property">"description"</span>: <span class="string">"HubSpot is a CRM platform that helps companies grow better"</span>,<br>
    &nbsp;&nbsp;<span class="property">"industry"</span>: <span class="string">"Software / SaaS"</span>,<br>
    &nbsp;&nbsp;<span class="property">"headquarters"</span>: <span class="string">"Cambridge, Massachusetts"</span>,<br>
    &nbsp;&nbsp;<span class="property">"employee_count"</span>: <span class="string">"7,000+"</span>,<br>
    &nbsp;&nbsp;<span class="property">"founded_year"</span>: <span class="string">"2006"</span>,<br>
    &nbsp;&nbsp;<span class="property">"social_media"</span>: {<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="property">"linkedin"</span>: <span class="string">"https://linkedin.com/company/hubspot"</span>,<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="property">"twitter"</span>: <span class="string">"https://twitter.com/HubSpot"</span><br>
    &nbsp;&nbsp;}<br>
    }
  </div>

  <h2>Structured Lead Data with Schemas</h2>
  <p class="desc">For reliable CRM imports, use Pydantic (Python) or Zod (JavaScript) schemas to enforce consistent data structures:</p>

  <div class="code-block">
    <div class="copy-btn">
      <svg viewBox="0 0 16 16"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>
    </div>
    <span class="keyword">from</span> <span class="import">scrapegraph_py</span> <span class="keyword">import</span> <span class="property">ScrapeGraphAI</span><br>
    <span class="keyword">from</span> <span class="import">pydantic</span> <span class="keyword">import</span> <span class="property">BaseModel</span>, <span class="property">Field</span><br>
    <span class="keyword">from</span> <span class="import">typing</span> <span class="keyword">import</span> <span class="property">Optional</span>, <span class="property">List</span><br><br>
    <span class="keyword">class</span> <span class="function">SocialLinks</span>(<span class="property">BaseModel</span>):
  </div>

</body>
</html>
"""

html_path = os.path.abspath("pipeline/qa/scrapegraph_doc_page.html")
with open(html_path, "w", encoding="utf-8") as f:
    f.write(html_content)

async def capture():
    edge_paths = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    edge_path = next((p for p in edge_paths if os.path.exists(p)), None)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path=edge_path,
            headless=True,
            args=["--no-sandbox", "--disable-setuid-sandbox"]
        )
        context = await browser.new_context(
            viewport={"width": 640, "height": 1100},
            device_scale_factor=2, # Crisp 2x retina screenshot (1280x2200)
        )
        page = await context.new_page()
        await page.goto(f"file:///{html_path.replace(os.sep, '/')}", wait_until="networkidle")
        await page.wait_for_timeout(1000)
        
        out_png = "videos/tech-explainer/2026-11-04/render-assets/doc_code_snippet_hd.png"
        await page.screenshot(path=out_png, full_page=True)
        print(f"Captured ultra-crisp web documentation screenshot to: {out_png}")
        await browser.close()

asyncio.run(capture())

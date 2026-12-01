import asyncio
import os
from playwright.async_api import async_playwright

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
        
        # High DPI mobile viewport (iPhone 14 Pro Max size: 430x932, scale 3)
        context = await browser.new_context(
            viewport={"width": 430, "height": 932},
            device_scale_factor=3,
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
            color_scheme="dark" # Ensure dark theme
        )
        page = await context.new_page()
        
        url = "https://docs.scrapegraphai.com/cookbook/examples/company-info"
        print(f"Navigating to {url}...")
        await page.goto(url, wait_until="networkidle", timeout=30000)
        
        # Wait a bit for syntax highlighting & fonts to load
        await page.wait_for_timeout(3000)
        
        # Ensure dark theme is active if there is a theme toggle or class
        await page.evaluate("""
            document.documentElement.classList.add('dark');
            document.documentElement.setAttribute('data-theme', 'dark');
        """)
        await page.wait_for_timeout(500)
        
        # Locate the section starting with 'Extract Company Information'
        # Or locate the main content area
        heading = page.locator("text=Extract Company Information").first
        if await heading.count() > 0:
            print("Found heading 'Extract Company Information'!")
            await heading.scroll_into_view_if_needed()
            await page.wait_for_timeout(1000)
            
            # Take screenshot of the container or area around the heading
            # We can capture the specific section or clip
            box = await heading.bounding_box()
            print("Heading box:", box)
            
            # Let's take a viewport screenshot centered around this section
            out_path = "videos/tech-explainer/2026-11-04/render-assets/doc_code_snippet_captured.png"
            
            # Let's take a full viewport capture showing the heading and both code blocks
            # Clip: from box['y'] - 20 down for 700px
            clip_y = max(0, box['y'] - 20)
            await page.screenshot(
                path=out_path,
                clip={
                    "x": 0,
                    "y": clip_y,
                    "width": 430,
                    "height": 720
                }
            )
            print(f"Saved captured code doc to {out_path}!")
        else:
            print("Heading not found directly, capturing main content...")
            await page.screenshot(path="videos/tech-explainer/2026-11-04/render-assets/doc_code_snippet_captured.png")
            
        await browser.close()

asyncio.run(capture())

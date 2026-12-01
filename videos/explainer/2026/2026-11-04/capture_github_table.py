import os
from playwright.sync_api import sync_playwright

out_path = r"videos/tech-explainer/2026-11-04/assets/github_table_scraped.png"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

with sync_playwright() as p:
    # Use native installed Edge or Chrome
    browser = p.chromium.launch(headless=True, channel="msedge")
    context = browser.new_context(
        viewport={"width": 1080, "height": 1920},
        device_scale_factor=2,
        color_scheme="dark",
    )
    page = context.new_page()
    print("Navigating to GitHub Scrapegraph-ai README...")
    page.goto("https://github.com/ScrapeGraphAI/Scrapegraph-ai", wait_until="domcontentloaded", timeout=40000)
    page.wait_for_timeout(3000)

    # Find the header element with text "Open Source vs Managed API"
    print("Searching for table element...")
    heading = page.locator("text=Open Source vs Managed API").first
    heading.wait_for(timeout=10000)
    heading.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)

    # Let's find the parent container or table right after the heading
    # The heading and table are inside the markdown article
    # Let's evaluate bounding box of heading + table
    table = page.locator("table").filter(has_text="Open Source").first
    table.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)

    # Get bounding box of heading up to table
    box_h = heading.bounding_box()
    box_t = table.bounding_box()
    print("Heading box:", box_h)
    print("Table box:", box_t)

    # Let's capture the table element or the combined region
    clip_x = max(0, min(box_h['x'], box_t['x']) - 24)
    clip_y = max(0, box_h['y'] - 20)
    clip_w = max(box_h['width'], box_t['width']) + 48
    clip_h = (box_t['y'] + box_t['height']) - clip_y + 24

    page.screenshot(
        path=out_path,
        clip={"x": clip_x, "y": clip_y, "width": clip_w, "height": clip_h}
    )
    print("✅ Successfully captured real GitHub table to:", out_path)
    browser.close()

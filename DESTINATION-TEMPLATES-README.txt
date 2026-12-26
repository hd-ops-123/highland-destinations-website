HIGHLAND DESTINATIONS WEBSITE

This is the static, multi-page website for Highland Destinations. It contains travel guides and itinerary pages for Bhutan, Nepal and Northeast India.

PROJECT STRUCTURE

- index.html is the website homepage.
- bhutan/ contains the Bhutan complete guide and index (places, route planning, how to reach Bhutan, pre-trip guidance and FAQs), destination guides, itinerary hub and package pages.
- nepal/ contains the Nepal complete guide and index (destination roundup, routes, how to reach Nepal, pre-trip guidance and FAQs), city guides, itinerary hub and package pages.
- northeast/ contains the Northeast India overview, state indexes, destination guides and itinerary hub. State folders include Assam, Arunachal Pradesh, Meghalaya, Manipur, Mizoram, Nagaland, Sikkim and Tripura.
- css/ contains shared and destination-specific stylesheets.
- js/site.js contains shared page behavior and the single site-wide GST setting.
- images/ contains brand and destination images.
- llms.txt lists the site homepage and destination content for AI-assisted discovery.
- sitemap.xml lists canonical, indexable pages for search engines.
- robots.txt provides crawler instructions.

PAGE AND LINK CONVENTIONS

- Keep country and state overview pages linked from their parent destination page.
- Keep each destination guide linked from its country or state index and include breadcrumbs that follow the same hierarchy.
- Link each itinerary hub to its package pages, and connect package pages to relevant destination guides.
- Use the existing shared navigation, footer and relative file paths when adding static HTML pages.
- Each indexable page should have one canonical URL and JSON-LD that matches its visible content. Redirect stubs should remain noindex and point their canonical to the destination page.

IMAGE PATHS

- Country overview image: images/<country>/<image-file>
- Country city guide image: images/<country>/<city>/<image-file>
- Northeast state overview image: images/northeast/<state>/<image-file>
- Northeast city or destination guide image: images/northeast/<state>/<city>/<image-file>
- Itinerary images belong in an itinerary-images folder under the relevant country or state image folder.

Use descriptive filenames and keep each page's src path consistent with the folder structure above. Some attraction thumbnails still show a Photo to add slot, and some existing image paths refer to files that have not been supplied yet. Add the images manually or update the src paths to the actual filenames.

SHARED SITE BEHAVIOR

Most pages load js/site.js for mobile navigation, dropdowns, the footer year and shared footer details. To add or change the GST number, edit SITE_GST_NUMBER near the top of js/site.js. The value is inserted into page footers that load the shared script.

SEO AND DISCOVERY FILES

- Keep each page's title, description, canonical and JSON-LD aligned with its visible content and public URL.
- Update sitemap.xml when adding or removing indexable pages. Exclude noindex redirect stubs.
- Keep llms.txt current with one entry per relevant canonical destination or itinerary page, plus the homepage. Remove duplicate URLs.
- Check robots.txt before changing crawler access.

ITINERARY CONTENT

Present supplier itineraries in clear, traveler-facing language. State the route, nights, day-by-day plan, inclusions and exclusions, accommodation level and practical travel notes. Do not describe dates, prices, availability, permits or services as confirmed unless they have been verified.

PUBLISHING

The site is deployed through Vercel from the GitHub repository `hd-ops-123/highland-destinations-website`, with `main` as the production branch. Commit and push local changes to `main` to trigger a live Vercel deployment. Check the Vercel deployment status after pushing; other branches can be used for preview deployments.

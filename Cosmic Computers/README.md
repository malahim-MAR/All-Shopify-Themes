# Cosmic Computers — Shopify theme

The Shopify theme lives in `dawn/`. It builds on the supplied Dawn files, with a white background, #26ABE0 cyan, and #010101 black. The reference screenshots guide the page structure; Cosmic’s own website supplies its logo, catalogue imagery, and contact details.

## Upload and configure

1. Upload `cosmic-computers-theme.zip` in Shopify → Online Store → Themes → Add theme → Upload ZIP. Preview it before publishing.
2. Import/create the store's products and collections in Shopify. This theme does **not** migrate the existing WooCommerce catalogue, prices, inventory, orders, or customers. Until a selected Shopify collection contains products, the home page displays catalogue preview images without invented prices or cart actions.
3. Create pages with handles `about`, `contact`, and `pc-builder`. Assign templates `page.about`, `page.contact`, and `page.pc-builder` respectively.
4. Configure the main menu: Shop → all collections; Prebuilt PCs → your prebuilt collection; PC Builder → `/pages/pc-builder`; About → `/pages/about`; Contact → `/pages/contact`. Add Sale and Furniture links only after their collections exist. A basic fallback menu appears when the selected menu is empty.
5. In the theme editor, choose the live product collection under **Cosmic featured products**. Assign each **Cosmic categories** block a real collection. Fallback links use Shopify search until collections are selected.
6. Add a **Cosmic featured products** section for prebuilt PCs, select the actual prebuilt collection, and change its heading. No competitor builds or prices are copied.
7. Replace the hero image with an approved completed-build photograph when available. The bundled default is an MSI MAG FORGE case promotional image from Cosmic’s catalogue, not a claim that the case includes a complete PC.
8. Add approved store/team/customer images to **Cosmic gallery** sections on Home and About. Empty galleries remain hidden. Upload a higher-resolution logo using Dawn’s existing logo setting if desired.
9. Under **Theme settings → Cosmic Computers**, review phone, email, and WhatsApp. Configure the contact page address, hours, and directions link; these are intentionally blank because they could not be verified from the current website. Review footer contact text separately in its section blocks.
10. Configure shipping, tax, currency, payments, policy pages, and notification recipient in Shopify. Add filters through Shopify Search & Discovery. Enable customer accounts if wanted. Add a reviews app block to the product section for genuine customer reviews.

## Included

- Editable homepage hero, featured products, category cards, build callout, benefit cards, optional image galleries, and accordion FAQs.
- Shopify collection listing, collection filtering/sorting/pagination, product variants, media gallery, quantity controls, quick-add, cart drawer, search, and checkout links inherited from Dawn.
- About, contact, and custom-build enquiry page templates.
- Native Shopify contact forms with validation, server-side error/success output, and sending indicators.
- A build **enquiry** workflow; this is not an automated component compatibility engine or live-priced configurator.
- Responsive layouts, fade-in reveals, loading feedback, lazy-loaded secondary imagery, visible keyboard focus, and reduced-motion support. No blocking intro loader.
- Real product imagery and local self-hosted display font; no runtime dependency on the old website for image loading.

## Local visual preview

From the project root:

```powershell
npm install --prefix tools
node tools/preview.mjs
```

Open http://127.0.0.1:9293. Home, About, Contact, and Build Enquiry render the actual custom Liquid sections with a lightweight preview header/footer. This preview deliberately does not simulate Shopify products, carts, accounts, checkout, or form delivery. Those routes require a Shopify development store.

For the actual complete theme preview:

```powershell
npx @shopify/cli theme dev --path dawn --store YOUR-STORE.myshopify.com
```

## Verification

- JavaScript syntax checked.
- Theme Check run before and after changes: the same 2 errors and 9 warnings remain from the supplied Dawn baseline; no new findings in the Cosmic additions. The errors concern `applicable_disclosures` in Dawn's two disclosure snippets, which the installed checker does not recognize. Those upstream files were retained rather than removing disclosure behavior.
- Homepage inspected at desktop and 390px mobile widths; mobile FAQ interaction checked.
- Live product/cart/checkout behavior and actual contact email delivery require a connected Shopify store and have not been verified here.

## Sources and maintenance

Catalogue imagery and public contact details: https://cosmiccomputers.pk/ and its category pages. `reference/media-sources.json` records image source URLs. Oxanium is from Google Fonts; its license is in `reference/Oxanium-OFL.txt` and bundled in the theme assets.

`tools/configure-theme.mjs` is the one-time initial setup script, **not** an incremental migration. Do not rerun it over theme-editor changes. Edit section files, templates, and configuration directly for future work. `tools/fetch-media.mjs` records the initial asset retrieval; it is not a catalogue synchronization service.

No theme has been uploaded or published to a Shopify store.

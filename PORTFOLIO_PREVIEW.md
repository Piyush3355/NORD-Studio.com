# Nord Studio portfolio review branch

This isolated portfolio update preserves the two home/showroom entry points and curates only Local Bazar, Coffea, Nord Studio, Biller.in, LLM Project, IDOSTEM Robotics and Melodify.

## Run
```sh
npm ci
npm run build
npm run preview
```

Deploy only the built `dist/` directory. The build explicitly excludes the older unverified GLB/HDR sample assets. The home sculpture and showroom products are original procedural geometry. They are illustrative product-viewer models, not CAD specifications or commercial listings. Contact CTAs only link to the business inbox; no automated send or real transaction is performed.

## Optional demo links
Place verified demo builds under `dist/demos/<project-slug>/` and write their actual paths to `dist/demos/manifest.json`. The default manifest is empty; the gallery displays "Full web demo in preparation" for missing links. Allowed keys: `local-bazar`, `coffea`, `biller-in`, `llm-project`, `idostem-robotics`, `melodify`. For example, when it actually exists:
```json
{"local-bazar":"/demos/local-bazar/"}
```
Use same-origin subpaths with a trailing slash and ensure each demo is built for its base path. Only add links after validating the bundled build and avoiding private credentials, production data, and unlicensed media. Biller is a synthetic-data demo, not a production invoice service; Melodify is a silent interface demo with fictional data; the LLM Project link is an offline interface concept based on project documentation because runnable original source was unavailable. IDOSTEM is a static storefront preview, not live commerce.

## Verification
Production TypeScript/Vite build passes. Browser checks on desktop and 390px mobile verified the seven exact project cards, case-study dialog open/close, no horizontal overflow, navigation to the 3D Lab, and local 3D canvas rendering. Viewer verification covered product switching, theme selection, and view reset. Existing inherited test suites target the old home route and older model/metric/WhatsApp assertions and should not be treated as current portfolio expectations.

## Bright studio revision and embedded preview
The actual home entry is now a warm off-white, ink-and-forest brand portfolio. It uses an original oak chair model (no external GLB) in a product viewer. Scrolling changes the model's orientation, caption and demonstration finish; manual finish and rotate controls remain available. The collection index and project screenshots respond to scroll, without scroll hijacking. Project buttons open an in-site native dialog, with a sandboxed same-origin iframe from the verified manifest; Fit/Mobile sizing, Escape/close, and a secondary standalone link are provided. The Nord Studio 3D Lab is embedded in the same experience. Embedded showroom mode suppresses standalone navigation and inquiry CTA to avoid unintended navigation.

The complete combined static bundle, including the safe separate offline demos, is assembled after building and not committed as a nested git repository. With only the source preview, the empty manifest honestly shows demos as being prepared; the actual 3D Lab still opens within the portfolio. With the assembled manifest and demos, clients interact with all six additional demo websites in the same portfolio.

# OSTEON — Interactive Skeleton Atlas

Mobile-first educational human anatomy website. This export contains the exact published website files, plus this setup guide. No backend, database, API key, Node.js installation or npm build is required.

## File structure

    index.html          Main website
    style.css           Responsive UI, glass effects and animations
    data.js             Anatomy data for 206 standard adult bones
    app.js              Interaction, search, regions, panels and particles
    assets/
      skeleton.png      Full-body skeleton illustration
    README.md           This guide

Keep file names and the assets directory unchanged.

## Local preview

Extract the ZIP and open index.html in a modern browser. Alternatively, run a local server from the extracted directory:
    
    python3 -m http.server 8000

Then open http://localhost:8000.

## GitHub upload

1. Create a new repository, for example osteon-skeleton-atlas.
2. Extract the ZIP first. Upload the CONTENTS of the extracted directory, not the ZIP itself.
3. Ensure index.html, style.css, data.js, app.js and the assets folder are at the repository root (not enclosed in an extra folder).
4. Commit your changes to the main branch.

## Render deployment

1. Visit https://dashboard.render.com/ and select New > Static Site.
2. Connect your GitHub repository.
3. Fill in these fields:

| Field | Value |
| --- | --- |
| Name | osteon-skeleton-atlas (or another available name) |
| Branch | main (or your actual default branch) |
| Root Directory | Leave empty |
| Build Command | echo "Static site ready" |
| Publish Directory | . |
| Environment Variables | None required |
| Project / Environment | Leave unassigned if optional |

4. Click Deploy Static Site. Open the onrender.com address provided by Render after deployment succeeds.

Important: This export has no public or dist folder. Use a single dot as Publish Directory; do not enter public, dist, or build. If you deliberately upload everything under another folder, adjust Root Directory accordingly.

## Customization

- Edit data.js to update anatomy explanations and names.
- Edit style.css to customize colors and design.
- Edit app.js to customize interactive regions and hotspots.
- Keep the skeleton image at assets/skeleton.png; changing the image may require changing hotspot coordinates.

## Verification and educational limits

The original ChatGPT Site was deployed successfully. JavaScript syntax, the 206-entry anatomy dataset and exported file integrity were checked. This export has not been deployed to your Render account. The skeleton is a stylized 2D illustration with zoom effects and approximate hotspots, not a rotatable or diagnostic 3D anatomical model. Internal or hidden bones can be found in the complete searchable index.

Anatomy references are linked in the site; the principal reference is OpenStax Anatomy & Physiology 2e: https://openstax.org/books/anatomy-and-physiology-2e

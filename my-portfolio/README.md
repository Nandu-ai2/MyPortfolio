# Manikanta Kesireddy • Intelligent Systems Studio

React and Vite. Use Node 22.12+ and run `npm ci` then `npm run dev`. Run `npm run build` and serve dist/ from the domain root. Update og:image in index.html if moving domains.

Edit content.js for case studies and services, main.jsx for contact and profile information, and style.css for theme tokens. Flow.jsx handles the procedural graphic and its Canvas fallback. Surface.js renders the WebGL 2 mesh. The enquiry form builds a mailto draft and shows a copyable fallback. No server or secrets required.

Images 1–4 are local captures of the Nandu-ai2 repositories named in content.js. RetentionAI uses a simulated response, Auralis AI and BusPilot use built-in examples, and the banking dashboard uses the HTML template populated with synthetic values. These images do not establish backend availability or model performance.

## Motion controls

Move the pointer across the opening section to steer the object. Press directly on the canvas for a travelling wave. Controls 01–03 morph the surface, and pause freezes the model. A reduced-motion preference disables automatic playback, cursor effects and scroll transitions. The geometry is generated locally in Flow.jsx. Motion.jsx manages the pointer and scroll indicator. Native scrolling and links work independently of the pointer.

## Experience and portrait update

The Experience section includes two internship completion certificates and a portrait from the original public repository Nandu-ai2/Portfolio-website (commit 01361c52). Certificate dates are taken from the certificate images where available; the Extion certificate lists 14 October to 19 November 2024. The project titles are from its experience timeline. The full original image can be opened from each card, with optimized local WebP previews. Asset paths are relative to the Vite base URL.

Experience.jsx contains the internship data and portrait. The current enquiry feature remains an email draft preview; this update does not add a delivery backend.

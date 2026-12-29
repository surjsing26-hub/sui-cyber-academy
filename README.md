# SUI Cyber Academy V4.0 — AI Edition
Creator: [surjsing26-hub](https://github.com/surjsing26-hub). MIT license.

Static HTML/CSS/JS academy with 68 roadmap milestones, XP, animated CSS 3D, terminal simulator, free-first resources, eight-question quiz, daily rotating missions, local journal and progress backup. Offline mentor is a keyword-based study guide, not generative AI. No real shell or scanner is executed.

## Deploy
Extract ZIP, upload contents (including api and assets) to GitHub repository root. Import repository at https://vercel.com/new, framework Other, root ./, no build command, default output. Static features work without environment variables. GitHub Pages serves static features only (online AI needs Vercel).

## Enable private online AI on Vercel
Set environment variables OPENAI_API_KEY, OPENAI_MODEL (a chat-completions compatible model available to your account), and MENTOR_ACCESS_TOKEN (a long random private password). Redeploy. Choose Online AI and enter the private access token when prompted. Never expose your API key or token in GitHub. AI API usage may cost money; configure provider spending controls. Do not distribute the private token publicly. For public multi-user AI, implement real authentication, per-user quotas and rate limiting first. No cloud accounts or cloud progress included. The tutor sends the submitted question to the API provider; avoid private information. 

## Local use
Open index.html or run python3 -m http.server 8000 and visit http://localhost:8000. Online API requires Vercel runtime. Local progress is browser-specific. Export before switching domains. Some linked platforms have paid tiers; availability not live verified.

## Testing
JavaScript syntax and archive integrity checked; browser rendering and live API not tested. Only scan explicitly authorized labs.

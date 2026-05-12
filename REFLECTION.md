# Reflection

## 1. The hardest bug I hit this week

The hardest bug I encountered was during the Resend email integration. Even after setting the RESEND_API_KEY inside the backend .env file, the application continued crashing with “Missing API key” errors. Initially, I assumed the API key itself was invalid, so I regenerated the key multiple times. That did not solve the issue.

I then formed several debugging hypotheses:
1. The .env file was incorrectly formatted
2. dotenv was loading too late
3. The file path resolution was incorrect
4. Resend was being initialized before environment variables loaded

I added console logging to inspect process.env.RESEND_API_KEY and discovered it was undefined at import time. That helped identify the real issue: the sendAuditEmail utility file was being imported before dotenv.config() executed in server.js.

The fix was ensuring dotenv.config() ran before any dependent imports initialized. I also restarted nodemon after every environment variable change because Node.js was caching values during hot reloads.

This debugging process reinforced the importance of understanding module initialization order rather than assuming third-party services were broken.

---

## 2. A decision I reversed mid-week

Originally, I considered using AI to generate the entire audit result, including savings calculations and optimization recommendations. The idea sounded appealing because it could produce more “intelligent” outputs.

However, after experimenting with Gemini prompts, I noticed inconsistent and sometimes unrealistic savings suggestions. The model occasionally hallucinated pricing structures or produced recommendations that were financially inaccurate.

Mid-week, I reversed that decision entirely.

I moved all financial calculations into a deterministic audit engine using hardcoded pricing rules and vendor pricing references. AI was reduced to only generating the personalized summary paragraph.

This ended up improving the product significantly:
- Savings calculations became reliable
- Outputs became explainable
- Testing became easier
- Pricing sources could be documented clearly

The assignment specifically mentioned that knowing when not to use AI was important, and this reversal aligned closely with that principle.

---

## 3. What I would build in week 2

If I had another week, I would focus on turning the project into a stronger lead-generation and benchmarking platform.

The first major addition would be benchmark mode. Users could compare their AI spend per employee against companies of similar size or industry. This would make the tool feel less like a calculator and more like a strategic insights product.

I would also implement:
- PDF export for executive sharing
- Multi-tool audits instead of single-tool audits
- Vendor consolidation suggestions
- Historical savings tracking
- Referral codes
- Team collaboration features

On the engineering side, I would:
- Add TypeScript across frontend and backend
- Add authentication
- Improve automated test coverage
- Add analytics instrumentation
- Implement Redis-based rate limiting

I would also spend more time improving onboarding copy and conversion optimization because this type of tool depends heavily on trust and clarity.

---

## 4. How I used AI tools

I used ChatGPT heavily throughout the project for:
- UI/UX refinement ideas
- Debugging assistance
- Tailwind layout improvements
- Documentation structure
- API integration troubleshooting
- Brainstorming product ideas

I used Gemini API inside the product itself for generating personalized audit summaries.

However, I intentionally did not trust AI with:
- Financial calculations
- Savings math
- Pricing logic
- Database schema decisions without verification

One specific case where AI was wrong involved the Resend integration. An earlier AI suggestion initialized the Resend client before dotenv configuration loaded, which caused the application to crash repeatedly with missing API key errors. I caught the issue by manually tracing import order and logging environment variables.

Another case involved AI-generated Tailwind layouts that looked good on desktop but completely broke on mobile screens. I manually refactored several layouts to achieve responsive behavior.

Overall, AI significantly accelerated iteration speed, but every meaningful architectural or financial decision still required manual verification and judgment.

---

## 5. Self-rating

### Discipline — 8/10
I consistently worked through blockers and completed the MVP requirements without abandoning difficult integrations.

### Code Quality — 7/10
The project structure is reasonably clean and modular, though I would improve typing and testing coverage further in a production version.

### Design Sense — 8/10
I invested significant effort into responsive UI polish, spacing, visual hierarchy, and professional SaaS-style presentation.

### Problem Solving — 8/10
I debugged several integration issues independently, especially around API configuration and route handling.

### Entrepreneurial Thinking — 7/10
I focused on positioning, lead capture, shareability, and user flow, though I would validate distribution channels more deeply with additional user interviews.
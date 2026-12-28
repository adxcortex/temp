# Project memory

## Product intent & audience

- "The Journey Continues" — a personal continuity platform preserving the work, knowledge, projects, decisions, and unfinished tasks of Adithyan Dileep so someone else can continue them.
- Audience: a future successor/continuator of Adithyan's work; should feel personal and hopeful, never corporate SaaS, obituary/memorial, or a handover doc.
- Landing page is public; workspace content and assistant knowledge base must be behind authentication.

## Brand personality & voice

- Warm, hopeful, intimate, cinematic — continuity, dedication, friendship, unfinished dreams.
- First-person assistant persona "Adithya" (friendly guide, distinct from Adithyan the person).
- Avoid depressing, overly dramatic, or memorial-website tone. Central message: "He left enough behind for someone to continue. You don't have to do it alone."

## Visual design & UX direction

- Dark cinematic palette: midnight navy, charcoal, black, subtle purple; violet/lavender gradients; glassmorphism; warm ambient lighting.
- Typography: Plus Jakarta Sans as the primary font site-wide; subtle handwritten accents and mono retained for specific touches; name highlighted with purple-to-lavender gradient.
- Motion: Framer Motion reveal-on-scroll, floating particles, breathing glow on assistant button, smooth scrolling; restrained — avoid clutter and excessive animation.
- Aesthetic preference: avoid generic boxed card grids ("card theme") — user called them vague and common. Prefer distinctive editorial layouts instead.
- "Not an ending. A continuation." section is now a vertical continuation timeline: numbered chapters (01/02/03) alternating left/right along a thin glowing thread with softly lit icon nodes; scroll-in animation.
- Established page structure: transparent nav (infinity logo, frosted on scroll) → cinematic hero (night desk/rain imagery, dark overlay) → continuation timeline (replacing former glass cards) → assistant section with mock chat (staggered messages) → secure access gate → full-width emotional closing section → floating assistant button bottom-right.
- Fully responsive; accessible contrast and keyboard navigation.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind, Framer Motion, lucide-react, Shadcn where useful (per `.bolt/prompt` stack rules; `@/` alias).
- Real auth via Supabase (email/password) — no fake gates, no passwords in code/localStorage; workspace dashboard renders only after unlock, redirects post-auth.
- Auth model is shared-credential: sign-ups enter the same workspace — acceptable for this trusted personal space.
- Workspace dashboard is an intentional placeholder; no invented project progress, history, or assistant knowledge — content must be grounded in real records and be editable later.
- Supabase client wired to injected env variables with graceful fallback when no `.env` present.

## Open questions & assumptions

- No Supabase account exists yet — first user must sign up; may need a proper sign-up flow or invite-only setup.
- Real workspace content (projects, notes, deployment/task records) not yet added.
- Whether the post-auth assistant chat panel should connect to a real AI backend (currently the floating button intro is pre-auth only; chat is mocked).
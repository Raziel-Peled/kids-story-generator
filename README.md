# ✨ Magic Kids Story Generator (מחולל הסיפורים הקסום)

An interactive, Hebrew (RTL) "Choose Your Own Adventure" web application for young children, powered by **Google Gemini (`gemini-4-hydrogen`)** and **Netlify Functions**.

Children can customize their hero, setting, and story length, make branching plot choices at the end of each chapter, enjoy custom AI-generated illustrations per chapter, save completed books locally, and share full stories via WhatsApp.

---

## 🌟 Features

- **Personalized Adventures:** Customize the child's name, main hero, magical world, and story length (3 or 5 chapters).
- **Interactive Branching Plot:** At the end of each chapter, kids choose between two story paths that dynamically shape the next chapter.
- **Per-Chapter Illustrations:** Automatically generates a storybook-style illustration tailored to each chapter's scene.
- **Child-Safe Structured Output:** Uses Gemini's `responseSchema` (JSON mode) and strict system instructions to ensure age-appropriate, positive, and well-structured Hebrew stories.
- **Offline Local Library (`localStorage`):** Automatically saves finished illustrated stories in the browser so they can be re-read anytime.
- **WhatsApp Sharing:** Share the complete story text with family and friends in one tap.
- **Mobile-First RTL Design:** Responsive Hebrew interface designed for smooth use on smartphones and tablets. 
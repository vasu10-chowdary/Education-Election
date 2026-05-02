# ElectBot - Indian Election AI Assistant

ElectBot is a smart, AI-powered interactive web application designed to educate citizens about the Indian election process. It acts as a personal guide, adapting to the user's knowledge level and providing comprehensive, unbiased information about voter registration, EVMs, the Election Commission, and more.

## Features

1. **Smart Conversational Assistant (Chatbot)**
   - **Knowledge Level Detection:** Asks onboarding questions to determine if you are a beginner, intermediate, or advanced learner.
   - **Intent Detection:** Maps your questions to a curated, offline knowledge base for instant answers.
   - **Gemini AI Integration (Optional):** Supports using a free Google Gemini API key to generate contextual AI responses. Falls back seamlessly to the offline database if no key is provided.

2. **Election Knowledge Quiz**
   - 30+ questions spread across 3 difficulty levels (Beginner, Intermediate, Advanced).
   - Time-bound questions (20s per question).
   - Detailed explanations for correct/incorrect answers.
   - Score badges and performance tracking.

3. **First-Voter Checklist & Eligibility Wizard**
   - Interactive wizard to check voter eligibility based on citizenship, age, and registration.
   - Persisted checklist of items to remember on election day.

4. **Polling Station Locator (Demo)**
   - Interactive UI to select major Indian cities.
   - Shows mock polling station data with booth numbers and Google Maps embed.

5. **Extensive Resources & FAQs**
   - 20+ Frequently Asked Questions covering registration, EVMs, NOTA, and results.
   - "Did You Know?" sidebar widget showing random interesting facts about Indian elections.

## Technical Architecture

The application is built entirely as a **Client-Side Single Page Application (SPA)**.
- **HTML/CSS/Vanilla JS:** No heavy frameworks (React/Vue/Angular), no build steps (Webpack/Vite), and no Node.js backend required.
- **Zero Dependencies:** All functionality is written in modular ES6 JavaScript.
- **Local Storage:** Used for saving user preferences, quiz scores, and API keys without a database.
- **Lightweight:** The entire application is under 100KB (excluding images/fonts).

### Directory Structure

```
.
├── index.html          # Main HTML shell
├── css/
│   ├── style.css       # Global design, layout, dark mode, and UI components
│   └── animations.css  # CSS keyframe animations (typing indicator, slides, etc.)
├── js/
│   ├── app.js          # Main bootstrap, view routing, theme toggle, and modals
│   ├── chat.js         # Chatbot logic, Gemini API calls, and message rendering
│   ├── checklist.js    # Eligibility wizard and voting checklist state
│   ├── knowledge.js    # Curated Indian election knowledge base and intents
│   ├── map.js          # Polling station locator logic and map iframe
│   ├── quiz.js         # Quiz engine, scoring, and UI rendering
│   └── utils.js        # Shared DOM, storage, and formatting utilities
├── data/
│   ├── did-you-know.json # Interesting election facts
│   ├── faqs.json         # FAQ database
│   └── questions.json    # Quiz questions by difficulty
└── tests/
    └── test_cases.md     # Manual test scenarios
```

## Setup & Running

1. Clone or download the repository.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).
   - *Note: For the best experience, run it through a local web server (like VS Code Live Server or python -m http.server) to avoid CORS issues when loading the JSON data files.*
3. (Optional) To use the AI capabilities, click the ⚙️ icon in the bottom left of the sidebar, and paste your free Google Gemini API Key.

## Assumptions & Limitations

- **Map Data:** The polling station data is mock data for illustration purposes. Real integration would require the Election Commission's official API, which is not public.
- **API Key Security:** The Gemini API key is stored in browser `localStorage`. This is acceptable for a personal prototype but would require a backend proxy for a production application to keep the key secure.
- **Scope:** The knowledge base is specifically tailored to the Indian democratic system (Lok Sabha, Vidhan Sabha, ECI, EVMs).

## UI / UX Highlights

- **Dark Mode by default** (with light mode toggle).
- **Responsive Design:** A mobile-friendly layout with a collapsible sidebar.
- **Micro-animations:** Typing indicators, smooth transitions, and hover effects.
- **Premium Aesthetics:** Uses a deep navy and golden yellow color palette.

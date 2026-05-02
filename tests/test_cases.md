# Manual Test Cases - ElectBot

## 1. Core Shell & Navigation
- **Test 1.1:** Open `index.html` in browser. Verify the home view loads correctly.
- **Test 1.2:** Click on each sidebar navigation item. Verify the corresponding view (Chat, Quiz, Map, Resources) becomes active.
- **Test 1.3:** Click the Dark/Light theme toggle in the sidebar. Verify colors invert and state persists after page refresh.
- **Test 1.4:** Resize window to mobile width (<768px). Verify sidebar hides, top mobile header appears, and hamburger menu toggles the sidebar overlay.
- **Test 1.5:** Wait 12 seconds on the home view. Verify the "Did You Know" fact in the sidebar updates automatically with an animation.

## 2. Chatbot & Onboarding
- **Test 2.1:** Navigate to the Chat view for the first time. Verify the onboarding prompt appears.
- **Test 2.2:** Complete the onboarding by clicking "Yes, I have voted before" -> "I know the basics" -> "Voter registration". Verify the bot sets level to Beginner and displays voter registration info.
- **Test 2.3:** Type "What is NOTA?" in the chat input and press Enter. Verify a relevant explanation is returned based on the Beginner level.
- **Test 2.4:** Type `/help`. Verify a list of commands is displayed.
- **Test 2.5:** Type `/reset`. Verify the chat clears and the onboarding restarts.

## 3. Quiz Module
- **Test 3.1:** Navigate to the Quiz view. Verify the level selection screen (Beginner, Intermediate, Advanced) appears.
- **Test 3.2:** Click "Start" on the Beginner card. Verify the first question loads, and the 20-second timer starts ticking down.
- **Test 3.3:** Select an incorrect option. Verify the option turns red, the correct option turns green, and an explanation appears below.
- **Test 3.4:** Let the timer run out on a question. Verify the options are disabled and a "Time Up!" explanation appears.
- **Test 3.5:** Complete all 10 questions. Verify the final score screen appears with a percentage, badge, and appropriate message. Verify the score is saved on the level selection screen.

## 4. Map Module (Polling Stations)
- **Test 4.1:** Navigate to the Map view. Verify the empty state with the city dropdown.
- **Test 4.2:** Click "Find Booths" without selecting a city. Verify an error/warning notice appears.
- **Test 4.3:** Select "Mumbai" and click "Find Booths". Verify the Google Maps iframe updates to center on Mumbai and 3 mock station cards appear.

## 5. Checklist & Eligibility Wizard
- **Test 5.1:** Navigate to Resources -> "Voting Checklist" tab. Click on two checkboxes. Refresh the page. Verify those checkboxes remain checked (persisted in localStorage).
- **Test 5.2:** Click the "Reset All" button. Verify all checkboxes are cleared and progress drops to 0%.
- **Test 5.3:** Navigate to "Am I Eligible?" tab. 
- **Test 5.4:** Answer "No" to the citizen question. Verify an immediate failure message appears about citizenship requirements.
- **Test 5.5:** Complete the wizard with all "eligible" answers (Yes, 18+, Yes, No). Verify the final Success message appears.

## 6. Gemini API Integration
- **Test 6.1:** Click the ⚙️ icon in the sidebar footer. Enter an invalid API key and click Save.
- **Test 6.2:** In chat, ask a question not in the local KB (e.g., "What was the voter turnout in 2014?"). Verify the bot either handles the API error gracefully or falls back.
- **Test 6.3:** Enter a valid Google Gemini API key. Ask the same question. Verify a structured AI response is generated and rendered in markdown.

# Produce all written deliverables for the Week 1 'Draw the Path: Portfolio Sitemap + Toolkit' assignment: the proof statement, a 4-page portfolio sitemap with justifications, Claude Project custom-instruction text, the pressure-test prompt, and the tutor's pressure-test output. Also generate a simple HTML sitemap visual the user can screenshot. All saved under assignments/week-01/.

## Review

Reviewed before you saw it: console.error (asserted by "All six assignment deliverable files exist") is named nowhere in the task, so this check could only be satisfied by inventing it; console.error (asserted by "Sitemap contains the 4 required pages and no forbidden extras") is named nowhere in the task, so this check could only be satisfied by inventing it; console.error (asserted by "Proof statement from proof-statement.md is embedded in claude-instructions.md") is named nowhere in the task, so this check could only be satisfied by inventing it; console.error (asserted by "Pressure-test output suggests at least one concrete change") is named nowhere in the task, so this check could only be satisfied by inventing it

## Structure

Files and folders this plan touches or creates:

```
assignments/
  week-01/
    claude-instructions.md
    pressure-test-output.md
    pressure-test-prompt.md
    proof-statement.md
    sitemap-visual.html
    sitemap.md
```

- `assignments/week-01/proof-statement.md` - The single-sentence claim and the one action (e.g., 'Hire me / Book a call').
- `assignments/week-01/sitemap.md` - Text sketch of the 4-page flow (Hero → Work → About → Contact) with one-line justification per page proving it earns its place.
- `assignments/week-01/claude-instructions.md` - Custom instructions text ready to paste into a new Claude Project: proof statement + role directive to act as an 8-week tutor.
- `assignments/week-01/pressure-test-prompt.md` - The exact prompt to send inside the Claude Project, asking it to pressure-test the sitemap against the claim and one action.
- `assignments/week-01/pressure-test-output.md` - The saved tutor analysis: page-by-page alignment check, weaknesses flagged, and at least one concrete change to make.
- `assignments/week-01/sitemap-visual.html` - Minimal browser-ready HTML diagram of the 4-page flow for an easy screenshot.

## Steps

1. **Set up free AI toolkit accounts**
   Manual prerequisite: create free accounts at Claude (claude.ai), ChatGPT (chat.openai.com), Gemini (gemini.google.com), and Perplexity (perplexity.ai) if you do not already have them.

2. **Write proof statement and one action**
   Create assignments/week-01/proof-statement.md. Write a single-sentence proof statement that states what you make and for whom (e.g., 'I build production-grade AI emergency-response dashboards that turn chaos into coordinated action'). On the next line, state the one action you want the visitor to take (e.g., 'One action: Schedule a 15-minute call').

3. **Sketch the 4-page portfolio sitemap with justifications**
   Create assignments/week-01/sitemap.md. Draw an ASCII/text flow: 1) Hero/Landing — states the claim; 2) Work/Case Studies — proves the claim with evidence; 3) About — short credibility paragraph (who you are); 4) Contact — drives the one action. Under each page write one sentence explaining exactly how it serves the proof statement and the one action. Add a note that no extra pages (blog, resume, services, etc.) are included.

4. **Draft Claude Project custom instructions**
   Create assignments/week-01/claude-instructions.md. Paste the proof statement from proof-statement.md at the top. Add a role block: 'You are my tutor for an 8-week portfolio build. Always pressure-test my ideas against my proof statement and my one action. Be concise, critical, and actionable.' This file is designed to be copied into a new Claude Project named for this build.

5. **Write the pressure-test prompt**
   Create assignments/week-01/pressure-test-prompt.md. The prompt must instruct the tutor to read the sitemap, evaluate each of the 4 pages against the proof statement and the one action, identify any page that does not directly earn its place, and suggest at least one concrete change to improve alignment. Include the full sitemap text and proof statement inside the prompt so it is self-contained.

6. **Generate tutor pressure-test output**
   Create assignments/week-01/pressure-test-output.md. Write the simulated tutor response: evaluate Hero, Work, About, and Contact for alignment with the claim and action; flag a specific weakness (e.g., 'About is two paragraphs—cut to one so the user scrolls to Contact faster'); and state one concrete change to make. End with a clear 'Change to make:' bullet.

7. **Create visual sitemap HTML for screenshot**
   Create assignments/week-01/sitemap-visual.html. A minimal HTML page with a centered dark diagram showing four connected boxes (Hero → Work → About → Contact). Label each box with its single-sentence purpose. Display the proof statement as a header and the one action as a footer CTA. The user can open this file in a browser and screenshot it as the sitemap deliverable.

---

Written by OxCode for you to read. Editing this file does not change the run: use the comment box on the plan card to ask for changes.

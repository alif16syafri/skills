# Words

These rules work in every language. Write each language by itself, not as a translation of the other.

- Use a word that a 25 year old writes in a chat, or sees in the apps they use each day. No slang and no formal words.
- An English word that everybody uses, such as filter or scan, is better than a rare local one.
- One thing, one word, on every screen. Keep a short list in the project: the thing, the word, the words that you do not use.
- One idea in a sentence. At most 2 sentences for a hint, 12 words for a title.
- Sentence case. No exclamation marks, except when something is really finished.
- No full stop in titles, labels and buttons. Hints and errors have one.
- Say "you". The app does not call itself "we", except when it is at fault.
- Do not explain what the screen already shows.
- Numbers, dates and currency in the form of the language: `Intl.NumberFormat`, `Intl.DateTimeFormat`.

| Part | Form | Good | Not |
|---|---|---|---|
| Page title | The thing, or verb and thing | Add book | New entry creation |
| Button | Verb and thing, 1 to 4 words | Add book | Submit, OK, Yes |
| Button that works | Same verb, with … | Saving… | Please wait |
| Field label | A noun, or a short question | Title. Who has it? | Enter the title here |
| Example in a field | "For example," and a real one | For example, Dune | Lorem |
| Hint | What happens, or why | Friends can see this list. | Note: this is important |
| Empty | What is missing, then what to do | No books here yet. Add the first one. | No data found |
| Field error | What to do | Enter a title first. | Title is required / Invalid input |
| Page error | What did not work, what is safe, what next | That did not work. What you typed is still here. Try again. | Error 500 |
| Offline | The state, and what still works | You are offline. This page stays open, but nothing can be saved yet. | Network error |
| Done (toast) | What happened, with the name | Saved: Dune | Success! |
| Delete question | The verb and the name | Delete Dune? | Are you sure? |
| Below it | What is lost, and whether it can come back | Your notes go too. You can restore it for 30 days. | This action cannot be undone (when it can) |
| The two answers | What each one does | Delete book / Keep it | Yes / No |

- Undo and Cancel are different. Undo takes back what was done. Cancel closes without doing it. If a language has one word for both, choose two.
- Never blame: not "you entered a wrong date" but "Pick a valid date."
- Do not say that something is saved before it is.
- Who can see or change something is always on the screen where it matters, not only in a help page.

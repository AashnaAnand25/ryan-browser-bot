# Ryan Browser Bot

A standalone terminal app that opens its own Chromium browser and uses an editable profile to propose answers to web form questions. It detects supported form controls, handles multiple-choice and open-ended questions, scrolls to fields, and navigates between pages. It runs independently of a ChatGPT conversation.

## What you need

- Node.js 20 or later (with npm): https://nodejs.org
- Git: https://git-scm.com
- An AI model, either local [Ollama](https://ollama.com) or your own OpenAI API key. Neither is needed for the included offline demo.

## 1. Clone and install

Open Terminal (macOS/Linux) or PowerShell (Windows), then run:

```sh
git clone https://github.com/AashnaAnand25/ryan-browser-bot.git
cd ryan-browser-bot
npm install
npx playwright install chromium
```

On Linux, if Playwright reports missing browser system dependencies, follow its installation instructions.

## 2. Test it without an API key

```sh
npm run demo
```

The bot opens a local two-page demo form, checks radio buttons and checkboxes, selects a dropdown, types an open-ended response and prints its result. No data is sent to an external website. This is a deterministic demo, not an AI model test.

Run the action-validation unit tests with:

```sh
npm test
```

## 3. Set up your own profile

Create a local profile from the example:

**macOS / Linux**

```sh
cp profile.example.md ryan-profile.md
```

**Windows PowerShell**

```powershell
Copy-Item profile.example.md ryan-profile.md
```

Open `ryan-profile.md` in your preferred editor and replace the example with accurate information. The file is ignored by Git, so private details are not included in this public repository. You can also use `--profile path/to/another-profile.md` (keep any private profile outside version control).

## 4. Choose an AI provider

### Option A: Local Ollama (default, no API key)

1. Install and open [Ollama](https://ollama.com/download). Ensure it is running.
2. Download a local model:

```sh
ollama pull qwen2.5:7b
```

3. Start the bot, replacing the URL with your form's URL:

```sh
npm start -- --url 'https://YOUR-FORM-URL'
```

The bot uses Ollama on your computer and does not send your profile to an external AI service. Model weights are downloaded during setup. You may select another installed Ollama model with `--model MODEL_NAME`.

### Option B: OpenAI API

Create your own API key at https://platform.openai.com/api-keys. API usage is billed separately from ChatGPT subscriptions. Only choose this provider if you have permission to send the profile and form content to the API.

**macOS / Linux**

```sh
export OPENAI_API_KEY='YOUR_API_KEY'
npm start -- --url 'https://YOUR-FORM-URL' --provider openai --model gpt-4.1-mini
```

**Windows PowerShell**

```powershell
$env:OPENAI_API_KEY='YOUR_API_KEY'
npm start -- --url 'https://YOUR-FORM-URL' --provider openai --model gpt-4.1-mini
```

Never put API keys in Git, profile files, or shared screenshots.

## 5. Using the browser bot

1. Run the command with your form URL.
2. The bot opens a separate Chromium window. Complete any necessary sign-in or navigation yourself, then press Enter in Terminal.
3. It prints a proposed answer plan with evidence from your profile.
4. Type `y` to apply accurate choices, and confirm before navigating to the next page.
5. It stops when information is missing or when you reach final submission. Review the page and submit manually if appropriate.

### Automated testing mode

For your own form or a site that explicitly authorizes automated tests:

```sh
npm start -- --url 'https://YOUR-AUTHORIZED-TEST-FORM' --auto --authorized-test
```

This applies supported answers and advances via recognized Next/Continue buttons without per-page prompts, but stops on unknown questions, unsupported navigation, a change of origin or final submission. The local demo completes its own final step.

Use the tool only where permitted, and use actual, verified information for real respondent forms. Do not impersonate other people, submit fabricated responses, bypass eligibility or bot checks, or automate sites that prohibit it.

### More options

| Option | Purpose |
|---|---|
| `--provider ollama\|openai` | Choose the AI provider |
| `--model NAME` | Choose the model |
| `--profile PATH` | Use your own local profile file |
| `--vision` | Include a visible-page screenshot with a compatible vision model |
| `--auto --authorized-test` | Automatic mode on authorized test forms |
| `--headless` | Hide the browser in automatic test mode |
| `--max-pages N` | Maximum pages in a run, default 20 |
| `--help` | Show available command-line options |

Enable vision only where screenshot sharing is permitted. The default sends extracted form data, not screenshots.

## Supported websites and limitations

The bot supports native radio buttons, checkboxes, single-select dropdowns, inputs, textareas, accessible custom radio and checkbox widgets, and recognized English/Korean navigation buttons. Model quality and site structure affect accuracy.

This is not an operating-system-wide screen reader. It reads the browser tab it opens. Shadow DOM widgets, canvas-only interfaces, multi-select dropdowns, pop-up tabs and unusual custom or dynamically loaded forms may require manual review or website-specific support. It does not bypass bot protection. Session cookies are kept in a separate local `.browser/` directory; do not share it. Press Ctrl+C to interrupt.

The action-validation tests passed during development. The integrated browser demo could not be run in the restricted development environment, so verify it on your machine before using the bot on an authorized site.

## Update your clone

```sh
cd ryan-browser-bot
git pull origin main
npm install
npx playwright install chromium
```

Your local profile is ignored by Git and should survive updates.

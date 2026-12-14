# Zsh Terminal Portfolio & Resume Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an authentic, responsive static personal portfolio website mirroring Andrew Black's macOS zsh and Powerlevel10k lean prompt, complete with an interactive terminal shell, resume download, and GitHub showcase ready for Cloudflare Pages.

**Architecture:** Decouple terminal command evaluation and virtual filesystem logic into a pure ESM core (`src/terminal-core.js`) and static resume/project data model (`src/data.js`), fully unit-tested with Node's native test runner (`node:test`). The DOM interface (`public/index.html`, `public/style.css`, `public/app.js`) wires terminal core events to keyboard handlers (Enter, Tab completion, history traversal) and touch action chips for mobile responsiveness.

**Tech Stack:** Modern Vanilla JavaScript (ESM), HTML5, CSS3, Node.js `node:test` test runner, Cloudflare Pages static hosting.

**Spec:** `docs/superpowers/specs/2026-12-14-zsh-terminal-portfolio-design.md`

## Global Constraints

- Must replicate the Powerlevel10k lean 2-line prompt structure: Line 1 (` ~ git:(main)` + timestamp), Line 2 (`❯ `).
- Must bundle Andrew Black's real resume from `~/Documents/AndrewResume external.pdf` into `public/assets/resume.pdf`.
- Pure static zero-dependency web assets runnable directly by any static server or Cloudflare Pages without build steps.
- Unit tests must run using Node.js built-in `node:test` with zero external npm dependencies.
- Output formatting must never use LaTeX notation in terminal CLI output.

## Review Focus

1. **Empty or whitespace-only input:** Pressing Enter on an empty line or spaces must output a clean new prompt without errors or command-not-found warnings.
2. **Unknown command execution:** Running unrecognized commands must display `zsh: command not found: <cmd>`, suggest running `help`, and increment error status.
3. **Missing or non-existent file arguments:** Running `cat missing.txt` or `ls non_existent_dir` must return realistic Unix error output (`cat: missing.txt: No such file or directory`).
4. **Ambiguous or empty Tab completion:** Tab completion with multiple matches returns all candidates; Tab completion with no matches leaves buffer untouched without crashing.
5. **History buffer boundary traversal:** Navigating Up past the oldest history command stops at earliest; navigating Down past newest command restores the typed uncommitted draft.

---

### Task 1: Project Scaffolding, Resume Asset, and Static Data Model

**Files:**
- Create: `package.json`
- Create: `public/assets/resume.pdf` (copied from `~/Documents/AndrewResume external.pdf`)
- Create: `src/data.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Produces: `portfolioData` exported from `src/data.js`:
  ```javascript
  export const portfolioData = {
    user: { name: string, title: string, company: string, location: string, email: string, github: string },
    bio: string,
    prompt: { user: string, host: string, cwd: string, branch: string },
    files: Record<string, { type: 'file' | 'dir', content?: string, download?: string }>,
    projects: Array<{ name: string, description: string, url: string, stars?: number, tags?: string[] }>,
    experience: Array<{ role: string, company: string, period: string, highlights: string[] }>,
    skills: Record<string, string[]>,
    education: Array<{ institution: string, period: string, credential: string }>
  }
  ```

- [ ] **Step 1: Create minimal package.json and copy resume asset**

Write `package.json` with `"type": "module"` and `"scripts": { "test": "node --test tests/*.test.js" }`. Copy `~/Documents/AndrewResume external.pdf` to `public/assets/resume.pdf`.

- [ ] **Step 2: Write failing test for portfolio data model**

Write `tests/data.test.js` verifying `portfolioData` has valid `user`, `prompt`, `files` (including `resume.pdf`, `skills.txt`, `experience.txt`, `contact.txt`, `projects`), `projects` list (including `LAN-Orangutan`, `spoutin-pki`), `experience` entries from Bell, and `skills` categories.

- [ ] **Step 3: Run test to verify it fails**

Run: `node --test tests/data.test.js`  
Expected: FAIL with module `src/data.js` not found.

- [ ] **Step 4: Implement `src/data.js`**

Implement `src/data.js` containing accurate resume information from Andrew Black's resume and GitHub projects.

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test tests/data.test.js`  
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add package.json public/assets/resume.pdf src/data.js tests/data.test.js
git commit -m "feat: setup project scaffolding, resume asset, and portfolio data model"
```

---

### Task 2: Terminal Core Engine (Command Execution & Filesystem)

**Files:**
- Create: `src/terminal-core.js`
- Test: `tests/terminal-core.test.js`

**Interfaces:**
- Consumes: `portfolioData` from `src/data.js`
- Produces: `class TerminalCore`:
  ```javascript
  export class TerminalCore {
    constructor(data = portfolioData);
    execute(input: string): { output: string | Array<{ text: string, class?: string, link?: string }>, error?: boolean, action?: { type: string, payload?: any } };
    complete(currentInput: string): { completed: string, matches: string[] };
    getHistory(): string[];
    addToHistory(cmd: string): void;
    getPromptInfo(): { user: string, host: string, cwd: string, branch: string, time: string };
  }
  ```

- [ ] **Step 1: Write failing tests for command execution and review focus edge cases**

In `tests/terminal-core.test.js`:
- Test empty / whitespace command execution (returns empty output, no error).
- Test `whoami` returns name and role.
- Test `ls` and `ls -la` lists virtual files.
- Test `cat skills.txt` and `cat missing.txt` (review focus: error handling for missing files).
- Test `projects` lists GitHub repos with links.
- Test `resume` returns download action pointing to `assets/resume.pdf`.
- Test `skills` and `experience` return formatted text.
- Test `help` lists commands.
- Test unknown command (review focus: `zsh: command not found: <cmd>`, error flag set).
- Test `sudo rm -rf /` returns Easter egg.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/terminal-core.test.js`  
Expected: FAIL with `TerminalCore` not defined.

- [ ] **Step 3: Implement `TerminalCore` in `src/terminal-core.js`**

Implement command parser, virtual filesystem dispatch, formatted ANSI/HTML line generation, and error reporting.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/terminal-core.test.js`  
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/terminal-core.js tests/terminal-core.test.js
git commit -m "feat: implement terminal core command execution and virtual filesystem"
```

---

### Task 3: Terminal Core Autocompletion and History Navigation

**Files:**
- Modify: `src/terminal-core.js`
- Modify: `tests/terminal-core.test.js`

**Interfaces:**
- Produces: Enhanced `complete(input: string)` and history navigation helper in `TerminalCore`:
  ```javascript
  complete(input: string): { completed: string, matches: string[] };
  getHistoryItem(index: number): string;
  ```

- [ ] **Step 1: Write failing tests for Tab autocompletion and history buffer**

In `tests/terminal-core.test.js`:
- Test Tab completion with exact match (e.g. `who` -> `whoami`).
- Test Tab completion with multiple matches (e.g. `c` -> matches `cat`, `clear`, `contact`).
- Test Tab completion on `cat sk` -> completes to `cat skills.txt`.
- Test Tab completion with unknown command (review focus: leaves buffer unchanged, empty matches).
- Test history navigation Up/Down boundary behavior (review focus: oldest boundary clamp, draft preservation).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/terminal-core.test.js`  
Expected: FAIL on autocomplete and history tests.

- [ ] **Step 3: Implement autocompletion and history buffer logic in `src/terminal-core.js`**

Add prefix-matching algorithm for commands and virtual filenames, and history cycling with uncommitted draft storage.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/terminal-core.test.js`  
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/terminal-core.js tests/terminal-core.test.js
git commit -m "feat: implement tab autocompletion and command history buffer in terminal core"
```

---

### Task 4: macOS Terminal Window & Powerlevel10k Responsive UI Styling

**Files:**
- Create: `public/style.css`
- Create: `public/index.html`

**Interfaces:**
- Produces: macOS terminal window UI structure:
  - Header: traffic light dots (`.btn-close`, `.btn-minimize`, `.btn-zoom`), centered title bar (`ablack@macbook: ~ (zsh)`).
  - Main terminal container (`#terminal-window`, `#output-container`).
  - Powerlevel10k 2-line prompt element:
    - Line 1: `.prompt-line-1` (`.os-icon`, `.dir`, `.git-status`, `.timestamp`).
    - Line 2: `.prompt-line-2` (`.prompt-char` with `❯`, `.input-wrapper`, active input `#cli-input`, blinking cursor).
  - Quick-action chips container (`#quick-actions`).

- [ ] **Step 1: Write `public/style.css`**

Implement macOS dark theme styling, Powerlevel10k lean prompt typography, responsive layout for mobile screens, custom scrollbar styling, syntax coloring (cyan for directories, green for prompt/success, red for errors, yellow for commands), and mobile chip buttons.

- [ ] **Step 2: Write `public/index.html`**

Create semantic HTML document linking `public/style.css`, importing JetBrains Mono/SF Mono fonts, creating the window chrome, terminal output body, active prompt line, and mobile quick-action buttons.

- [ ] **Step 3: Verify visual structure and styles**

Run a lightweight static check or test that `public/index.html` and `public/style.css` contain the necessary IDs and classes.

- [ ] **Step 4: Commit**

```bash
git add public/index.html public/style.css
git commit -m "feat: build responsive macOS terminal UI with p10k styling"
```

---

### Task 5: DOM Application Controller & Interactive Event Binding

**Files:**
- Create: `public/app.js`
- Modify: `public/index.html:1-40`

**Interfaces:**
- Consumes: `TerminalCore` from `src/terminal-core.js` and `portfolioData` from `src/data.js`
- Produces: Browser controller managing:
  - Keydown listeners: Enter (execute), Tab (complete), Up/Down (history navigation), Ctrl+L (clear), Ctrl+C (cancel).
  - Click-to-focus on anywhere in the terminal window.
  - Mobile action chips click-to-execute.
  - Auto-execution of initial `whoami` and welcome banner on page load.
  - Automatic scrolling to bottom on new output.

- [ ] **Step 1: Write DOM integration tests**

Create `tests/app-dom.test.js` verifying output line generation, prompt timestamp updates, and action dispatcher (opening links/downloads).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/app-dom.test.js`  
Expected: FAIL.

- [ ] **Step 3: Implement `public/app.js` and connect in `public/index.html`**

Implement the interactive terminal controller, initial welcome banner, auto-run of `whoami`, quick-chip listeners, keyboard handlers, and PDF download triggers.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/*.test.js`  
Expected: ALL PASS.

- [ ] **Step 5: Commit**

```bash
git add public/app.js public/index.html tests/app-dom.test.js
git commit -m "feat: wire terminal core to DOM events, mobile chips, and auto-initialization"
```

---

### Task 6: Cloudflare Pages Deployment Configuration & Final Verification

**Files:**
- Create: `public/_headers`
- Create: `README.md`

- [ ] **Step 1: Add Cloudflare Pages `_headers` configuration**

Create `public/_headers` with security headers, proper MIME types, and cache control for assets.

- [ ] **Step 2: Write documentation in `README.md`**

Document local preview instructions, Cloudflare Pages deployment settings (build command: none, output directory: `public`), and available terminal commands.

- [ ] **Step 3: Execute complete test suite**

Run: `npm test`  
Expected: All unit and DOM integration tests pass cleanly.

- [ ] **Step 4: Smoke test static site locally**

Run a local HTTP server and verify response status 200 for `/`, `/style.css`, `/app.js`, `/assets/resume.pdf`.

- [ ] **Step 5: Final Commit**

```bash
git add public/_headers README.md
git commit -m "chore: add Cloudflare Pages configuration and project documentation"
```

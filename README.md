# Andrew Black — Zsh Terminal Portfolio

An interactive, authentic macOS zsh terminal portfolio website featuring Powerlevel10k 2-line prompt styling. Built with vanilla modern web technologies, zero external runtime dependencies, and designed for static hosting on Cloudflare Pages.

## Overview

This portfolio mirrors an authentic macOS zsh command line session with custom themes, colors, and prompt layout. Visitors can explore Andrew Black's engineering background, leadership experience, skills, and open-source projects via terminal commands or mobile-friendly quick-action chips.

### Key Features

- **Authentic Powerlevel10k Prompt**: 2-line zsh prompt with OS icon, directory, Git status branch, timestamp, and prompt symbol (`❯`).
- **Rich Interactive CLI**: 15+ built-in commands with alias support and realistic error messages.
- **Tab Autocompletion**: Autocompletes commands and file arguments with support for multiple-candidate previews.
- **Command History**: Persistent command history navigation with Arrow Up and Arrow Down, preserving unsaved buffer drafts.
- **Keyboard Shortcuts**: Native terminal shortcuts such as `Ctrl+L` (clear terminal) and `Ctrl+C` (cancel current line).
- **macOS Window Chrome**: Realistic title bar and traffic light controls (Close clears the screen, Zoom toggles maximized mode).
- **Mobile Friendly**: Responsive quick-action chips below the terminal body for touch-friendly mobile navigation.
- **Zero Runtime Dependencies**: Pure vanilla HTML5, CSS3, and modern ES modules.
- **Cloudflare Pages Optimized**: Includes custom `_headers` for strict security policies (CSP, Permissions-Policy, HSTS-ready headers, MIME types, and asset caching).

---

## Live Demo & Deployment

The site is configured for static hosting on Cloudflare Pages.

### Cloudflare Pages Deployment Settings

When connecting this repository to Cloudflare Pages:

| Setting | Value |
| --- | --- |
| **Framework preset** | None |
| **Build command** | *(leave blank / None)* |
| **Build output directory** | `public` |
| **Root directory** | `/` |

Cloudflare Pages automatically serves files from the `public` directory, respecting headers defined in `public/_headers`.

---

## Local Development & Preview

Because this is a zero-build static site, you can preview it immediately using any local static file server.

### Option 1: Python 3 HTTP Server

```bash
python3 -m http.server 8000 -d public
```

Then visit [http://localhost:8000](http://localhost:8000) in your browser.

### Option 2: Node.js `serve`

```bash
npx serve public
```

Then visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Terminal Commands

| Command | Aliases | Description |
| --- | --- | --- |
| `whoami` | — | Display summary bio, current role, and core specialties |
| `ls` | `dir` | List files and directories (supports `-la` flag) |
| `cat <file>` | — | Display file content (`about.txt`, `contact.txt`, `resume.pdf`) |
| `projects` | `gh`, `github` | List featured open-source repositories and descriptions |
| `skills` | — | Display technical skills grouped by engineering category |
| `experience` | — | Display professional engineering experience and achievements |
| `education` | — | Display academic education and degrees |
| `contact` | `email` | Display email address, GitHub profile, LinkedIn, and location |
| `linkedin` | — | Open LinkedIn profile in a new browser tab |
| `resume` | `download` | Trigger direct download of resume PDF |
| `date` | — | Display current system date and time |
| `uptime` | — | Display simulated system uptime |
| `history` | — | Display list of executed commands in the current session |
| `clear` | `cls` | Clear output history |
| `help` | — | List available terminal commands and shortcuts |
| `sudo` | — | Easter egg command |

### Keyboard Shortcuts

- **Tab**: Autocomplete commands or file paths (press twice on ambiguous matches to display candidates).
- **Arrow Up / Arrow Down**: Navigate backwards and forwards through command history.
- **Ctrl + L**: Clear terminal output (identical to `clear`).
- **Ctrl + C**: Cancel the active input line and start a fresh prompt.

---

## Testing

The test suite runs using Node's native test runner (`node --test`), requiring zero external test libraries or test frameworks.

Run all tests:

```bash
npm test
```

The test suite validates:
1. Data models and integrity (`tests/data.test.js`)
2. Pure terminal core logic and command execution (`tests/terminal-core.test.js`)
3. HTML5 and CSS UI structure (`tests/ui-structure.test.js`)
4. DOM events, mobile chips, and keyboard interactions (`tests/app-dom.test.js`)
5. Local HTTP server smoke tests and header configurations (`tests/smoke.test.js`)

---

## Project Structure

```
├── docs/               # Architecture design specs and implementation plans
├── public/             # Static web root served by Cloudflare Pages
│   ├── _headers        # Cloudflare Pages security headers and cache rules
│   ├── app.js          # Browser DOM adapter and event handlers
│   ├── assets/         # Static assets (resume.pdf, icons)
│   ├── index.html      # Terminal markup, prompt layout, and mobile chips
│   ├── src/            # Core logic (ES modules shared with browser & node tests)
│   │   ├── data.js     # Portfolio content and virtual filesystem
│   │   └── terminal-core.js # Pure command interpreter, history, and autocomplete
│   └── style.css       # macOS dark theme, Powerlevel10k styling, animations
├── tests/              # Native node:test unit, DOM integration, and smoke tests
├── package.json        # Project metadata and test scripts
└── README.md           # Documentation and deployment instructions
```

---

## License

MIT License. Copyright (c) 2026 Andrew Black.

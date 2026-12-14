# Design: Zsh Terminal Portfolio & Resume Site

**Date:** 2026-12-14  
**Author:** Andrew Black / OpenCode  
**Target Platform:** Cloudflare Pages (Static Web Site)  

---

## 1. Intent and the Why

The goal is to create an authentic, interactive static personal portfolio website hosted on Cloudflare Pages that mirrors Andrew Black's real-world zsh terminal and Powerlevel10k prompt configuration. It serves as an engaging, memorable digital resume and showcase of his engineering leadership, DevOps experience at Bell, and open-source GitHub projects.

Rather than a generic corporate portfolio or flat resume document, visitors (engineering managers, recruiters, fellow developers) get a live, interactive macOS terminal experience that demonstrates deep familiarity with Unix/Linux environments while offering instant access to career highlights and resume downloads.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Authentic zsh + Powerlevel10k emulation:** Match the exact two-line lean prompt structure, typography, icons, and colors from Andrew's actual `~/.config/zsh/p10k.zsh` config.
- **Immediate recruiter accessibility:** Automatically run and display `whoami` and an intro on initial load so visitors don't have to guess or type to immediately learn who Andrew Black is and see his key skills.
- **Rich interactive command suite:** Support `whoami`, `ls` / `ls -la`, `cat`, `projects` / `gh`, `resume` / `download`, `skills`, `experience`, `contact`, `help`, `clear`, `history`, `date`, `uptime`, and fun Easter eggs (`sudo`).
- **Real shell ergonomics:** Support Tab key auto-completion, Up/Down arrow command history traversal, cursor positioning, and clean text output formatting.
- **Mobile & touch friendly:** Provide clickable command suggestions/chips so mobile visitors and recruiters on phones can browse the portfolio effortlessly without fighting a soft keyboard.
- **Real resume integration:** Bundle Andrew's actual PDF resume (`AndrewResume external.pdf`) for direct download/viewing via `resume` or `download` commands.
- **Fast static hosting on Cloudflare Pages:** Pure static assets (HTML/CSS/JS) with zero server-side runtime, fast global CDN delivery, zero build step required (or standard vanilla static site structure).

### Non-Goals
- Full POSIX shell implementation: No complex piping, bash scripting, sed/awk parsing, or interactive job control.
- Dynamic backend or database: All data is statically bundled in client-side data structures.
- Real-time GitHub API fetching at runtime: Curate and bundle GitHub repository metadata locally to avoid client-side API rate limits and external downtime.

### Anti-Goals
- Gimmicky, unreadable visual noise: Avoid excessive CRT scanline distortion, green flicker, or illegible fonts. The terminal must look crisp, modern, and professional (clean JetBrains Mono / SF Mono styling).
- Trapping users: Users should never be stuck wondering what to do; command suggestions and `help` are always clear and accessible.

---

## 3. Visual & Thematic Decisions

- **Layout Choice:** Fullscreen macOS Terminal Window (Option A).
  - macOS dark window title bar with authentic traffic light controls (close, minimize, zoom).
  - Centered window title: `ablack@macbook: ~ (zsh)`.
  - Dark background (`#18181b` / `#0f172a`), crisp syntax-highlighted foreground text.
- **Prompt Specification (derived from `~/.config/zsh/p10k.zsh`):**
  - **Line 1:** OS icon (`` in blue `#60a5fa`), directory (`~` or path in cyan `#38bdf8`), git status (`git:(main)` in purple/rose `#a855f7` / `#f43f5e`), and right-aligned timestamp (`HH:MM:SS` in muted gray `#71717a`).
  - **Line 2:** Green prompt character (`❯ ` `#4ade80`), followed by user input in bright text. If a command fails/is unknown, the prompt character for that execution can reflect error red (`#ef4444`).
- **Initial Load Behavior (Option 1):**
  - Shows simulated MOTD / login banner:
    ```text
    Last login: Mon Dec 14 2026 on ttys001
    Welcome to Andrew Black's terminal portfolio.
    ```
  - Auto-executes `whoami` to immediately print executive summary and current role.
  - Prompts with helpful hint (`Type 'help' or 'ls' to explore, or 'resume' to view PDF`).
  - Sets active blinking cursor on line 2 ready for user input.

---

## 4. Virtual Filesystem & Command Suite

### Virtual Filesystem
Simulated root/home directory `~` contains:
- `projects/` (directory linking to public GitHub repositories)
- `resume.pdf` (binary link to bundled Andrew Black resume)
- `skills.txt` (detailed technical competencies)
- `experience.txt` (career milestones & leadership at Bell)
- `education.txt` (RCC College of Technology diplomas)
- `contact.txt` (email, GitHub, location)

### Commands Specification
1. `whoami`:
   - Summary of Andrew Black: Senior DevOps Engineer & Team Lead at Bell.
   - Core focus: Kubernetes/OpenShift, CI/CD pipelines, Vault security automation, Golang/Python development, scalable charging architectures.
2. `ls` / `ls -la` / `dir`:
   - Formatted directory listing with unix-like file permissions, sizes, and colors (directories in cyan, executables/scripts in green, pdf in magenta).
   - If `ls projects` is run, lists individual projects.
3. `cat <file>`:
   - Formatted display of file content (e.g. `cat skills.txt`, `cat experience.txt`, `cat contact.txt`, `cat education.txt`).
   - If `cat resume.pdf` is run, opens/downloads the PDF and prints a helpful notice.
4. `projects` / `gh` / `github`:
   - Lists public repositories under `@spoutin`:
     - **LAN-Orangutan:** Lightweight network scanner with Tailscale integration & device labeling.
     - **spoutin-pki:** Home network PKI solution.
     - **unifi-guest-portal:** UniFi Guest portal with Slack integration.
     - **deadman-switch:** Deadman switch with PagerDuty & Slack integration.
     - **unifi-voucher-bot:** UniFi WiFi voucher Slackbot.
     - **fleet-ansible:** Ansible playbooks for automated fleet management.
     - **register:** Subdomain registration for `.is-a.dev`.
   - Each project includes a short description and clickable hyperlink opening in a new tab.
5. `resume` / `download`:
   - Opens or triggers download of `AndrewResume external.pdf` in a new tab.
6. `skills`:
   - Categorized summary of technical skills:
     - **Cloud & Platforms:** OpenShift, Kubernetes, Docker, Docker Swarm, VMware, RedHat Linux.
     - **CI/CD & GitOps:** GitLab CI, ArgoCD, Jenkins, Helm, Kustomize.
     - **Security & Secrets:** HashiCorp Vault, Cert-Manager, VaultBot, PKI.
     - **Languages & Scripting:** Golang, Python, JavaScript, Bash, SQL, Perl.
     - **Databases & Streaming:** MongoDB, PostgreSQL, Kafka, RabbitMQ, Redis, InfluxDB.
7. `experience`:
   - Bell: Senior DevOps Engineer / DevOps Team Lead (2019–present)
   - Bell: Senior Manager – Software Development (2016–2019)
   - Bell: Senior Manager – Operations (2011–2016)
   - Bell Mobility: Team Lead (2009–2011)
8. `contact` / `email`:
   - Email: `ablack@spoutin.org`
   - Location: Milton, Ontario, Canada
   - GitHub: `https://github.com/spoutin`
9. `clear`:
   - Clears output history and redraws prompt at top.
10. `help`:
    - Clean tabular listing of all commands, examples, and keyboard shortcuts.
11. `history`:
    - Displays session command history with index numbers.
12. `date` / `uptime`:
    - Returns current date/time and simulated server uptime.
13. `sudo <command>`:
    - Fun response: `ablack is not in the sudoers file. This incident will be reported to Santa 🎅.`
14. `exit`:
    - Closes or offers to redirect to GitHub.

---

## 5. User Experience & Ergonomics

- **Keyboard Support:**
  - Auto-focuses the terminal input on any click within the window.
  - Tab completion: Pressing Tab completes matching commands and filenames.
  - History navigation: Up and Down arrow keys cycle through past commands.
  - `Ctrl + L`: Clears screen (standard terminal shortcut).
  - `Ctrl + C`: Cancels current line and starts fresh prompt.
- **Mobile Support:**
  - Responsive design adapting smoothly to smartphone screens.
  - A scrollable quick-action toolbar containing chip buttons (`whoami`, `ls`, `projects`, `resume`, `skills`, `contact`, `clear`) that visitors can tap to instantly execute commands without relying on a mobile keyboard.

---

## 6. Hosting & Cloudflare Pages Configuration

- Pure static site: single `index.html`, `style.css` (or embedded CSS), `terminal.js` (or embedded JS), and static assets (`resume.pdf`, favicon, icons).
- No external runtime dependencies or node build requirement, ensuring instantaneous builds and zero drift on Cloudflare Pages.
- Cloudflare Pages configuration:
  - Framework preset: `None`
  - Build command: None (or simple copy)
  - Build output directory: `.` (or `public`)

---

## 7. What's Left to the Builder

- Exact asset folder structure (e.g. root files vs `public/` or `assets/`).
- Copying and bundling `~/Documents/AndrewResume external.pdf` into the static assets directory as `resume.pdf`.
- Exact CSS variable palette tuning for macOS dark theme contrast and accessibility.
- Testing keyboard focus and mobile viewport behavior across screen sizes.

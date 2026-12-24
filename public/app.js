import { TerminalCore } from './src/terminal-core.js?v=2.3';
import { portfolioData } from './src/data.js?v=2.3';

/**
 * Escapes HTML characters and linkifies URLs and email addresses.
 * @param {string} text
 * @returns {string}
 */
export function formatOutputHtml(text) {
  if (!text) return '';

  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  // Linkify URLs: https?://...
  let formatted = escaped.replace(
    /(https?:\/\/[^\s<>&"']+[^\s<>&"'.,:;()])/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  // Linkify email addresses: user@domain.tld
  formatted = formatted.replace(
    /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    '<a href="mailto:$1">$1</a>'
  );

  // Bat-themed syntax highlighting:
  // 1. Dividers: ================= or ----------------
  formatted = formatted.replace(
    /(^[=\-─]{4,}$)/gm,
    '<span class="syn-divider">$1</span>'
  );

  // 2. Main Section Headers (all-caps lines)
  formatted = formatted.replace(
    /(^(?:[A-Z0-9&/ ]{4,}|\s*ANDREW BLACK\s*)$)/gm,
    (m) => (/^[=\-─\s]+$/.test(m) ? m : `<span class="syn-header">${m}</span>`)
  );

  // 3. Name - Title header line (e.g. in whoami: "Andrew Black - Senior DevOps Engineer / DevOps Team Lead")
  formatted = formatted.replace(
    /(^)(Andrew Black)(\s+-\s+)(.+)$/gm,
    '$1<span class="syn-name">$2</span><span class="syn-pipe">$3</span><span class="syn-role">$4</span>'
  );

  // 4. Job Role and Company / Date lines:
  // e.g. "Senior DevOps Engineer / DevOps Team Lead | Bell (2019 - Present)"
  formatted = formatted.replace(
    /(^)([^|\n<]+?)(\s*\|\s*)([^(\n<]+?)(\s*\([^)\n]+\))/gm,
    '$1<span class="syn-role">$2</span> <span class="syn-pipe">|</span> <span class="syn-company">$4</span> <span class="syn-date">$5</span>'
  );

  // 5. Education Institution and Date lines:
  // e.g. "RCC College of Technology (2001 - 2002)" or "Georgetown District High School (1996 - 2000)"
  formatted = formatted.replace(
    /(^)(RCC College of Technology|Georgetown District High School)(\s*\([^)\n]+\))/gm,
    '$1<span class="syn-company">$2</span> <span class="syn-date">$3</span>'
  );

  // 6. Education credentials with accreditation:
  // e.g. "  Electronics Engineering Technologist Diploma (CTAB Accredited)"
  formatted = formatted.replace(
    /(^\s+)(.+?)(\s*\((?:CTAB Accredited|OSSD)\))$/gm,
    '$1<span class="syn-role">$2</span> <span class="syn-tag">$3</span>'
  );

  // 7. Bullet points: lines starting with • or -
  formatted = formatted.replace(
    /(^\s*)([•\-])(\s+)/gm,
    '$1<span class="syn-bullet">$2</span>$3'
  );

  // 8. Key: Value pairs for portfolio, resume, and contact fields
  formatted = formatted.replace(
    /\b(Role|Company|Location|Email|GitHub|LinkedIn|Name|Link|Total|Cloud &amp; (?:Platforms|Containers)|CI\/CD &amp; GitOps|Security &amp; Secrets|Languages &amp; (?:Scripting|Script)|Databases &amp; (?:Streaming|Stream)|Networking &amp; Telco):/g,
    '<span class="syn-key">$1:</span>'
  );

  // 9. Specific highlight for Bell company names
  formatted = formatted.replace(
    /(<span class="syn-key">Company:<\/span>\s*)(Bell(?: Mobility)?)/g,
    '$1<span class="syn-company">$2</span>'
  );

  // 10. Tags in brackets: [go, networking, tailscale]
  formatted = formatted.replace(
    /(\[[a-zA-Z0-9_,\s\.\-]+\])/g,
    '<span class="syn-tag">$1</span>'
  );

  // 11. Help menu command lines: e.g. "  whoami      - Display user summary"
  formatted = formatted.replace(
    /(^\s{2})([a-z0-9_-]+)(\s*(?:\[[^\]]+\])?\s+-\s+)/gm,
    '$1<span class="syn-cmd">$2</span>$3'
  );

  // 12. Eza-style detailed ls (-la) parsing:
  // e.g. "drwxr-xr-x   8 ablack  staff   256 Dec 14 2026 projects"
  formatted = formatted.replace(
    /(^|\n)([drwxs-]{10})(\s+\d+\s+)([a-zA-Z0-9_-]+)(\s+[a-zA-Z0-9_-]+\s+)(\d+)(\s+[A-Z][a-z]{2}\s+\d+\s+\d{4}\s+)(.+)$/gm,
    (match, pre, perms, links, user, group, size, date, filename) => {
      const coloredPerms = perms.split('').map(ch => {
        if (ch === 'd') return '<span class="eza-dir-char">d</span>';
        if (ch === 'r') return '<span class="eza-read">r</span>';
        if (ch === 'w') return '<span class="eza-write">w</span>';
        if (ch === 'x' || ch === 's') return '<span class="eza-exec">' + ch + '</span>';
        return '<span class="eza-hyphen">-</span>';
      }).join('');

      let fileSpan = filename;
      const cleanFile = filename.trim();
      if (perms.startsWith('d') || cleanFile === '.' || cleanFile === '..' || cleanFile === 'projects') {
        fileSpan = `<span class="eza-dir">${cleanFile}</span>`;
      } else if (cleanFile.endsWith('.pdf')) {
        fileSpan = `<span class="eza-pdf">${cleanFile}</span>`;
      } else if (cleanFile.endsWith('.txt')) {
        fileSpan = `<span class="eza-txt">${cleanFile}</span>`;
      } else {
        fileSpan = `<span class="eza-file">${cleanFile}</span>`;
      }

      return `${pre}${coloredPerms}${links}<span class="eza-user">${user}</span>${group}<span class="eza-size">${size}</span><span class="eza-date">${date}</span>${fileSpan}`;
    }
  );

  // 13. Eza-style short ls parsing:
  // e.g. "projects  resume.pdf  skills.txt  experience.txt  contact.txt  education.txt"
  if (formatted.includes('resume.pdf') && formatted.includes('skills.txt')) {
    formatted = formatted.replace(
      /\b(projects|resume\.pdf|skills\.txt|experience\.txt|contact\.txt|education\.txt)\b/g,
      (match) => {
        if (match === 'projects') return '<span class="eza-dir">projects</span>';
        if (match.endsWith('.pdf')) return '<span class="eza-pdf">' + match + '</span>';
        if (match.endsWith('.txt')) return '<span class="eza-txt">' + match + '</span>';
        return match;
      }
    );
  }

  // 14. Eza-style directory list for projects dir
  if (formatted.includes('LAN-Orangutan') && formatted.includes('spoutin-pki') && !formatted.includes('PROJECTS &amp; OPEN SOURCE')) {
    formatted = formatted.replace(
      /\b(LAN-Orangutan|spoutin-pki|unifi-guest-portal|deadman-switch|unifi-voucher-bot|fleet-ansible|register)\b/g,
      '<span class="eza-dir">$1</span>'
    );
  }

  return formatted;
}

/**
 * Format a Date object for the terminal login banner.
 * Example: "Mon Dec 14 2026 12:00:00"
 * @param {Date} date
 * @returns {string}
 */
export function formatLoginDate(date = new Date()) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const dayName = days[date.getDay()];
  const monthName = months[date.getMonth()];
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();

  const time = [
    String(date.getHours()).padStart(2, '0'),
    String(date.getMinutes()).padStart(2, '0'),
    String(date.getSeconds()).padStart(2, '0')
  ].join(':');

  return `${dayName} ${monthName} ${day} ${year} ${time}`;
}

export class TerminalApp {
  constructor(options = {}) {
    this.options = options;
    this.document = options.document || (typeof document !== 'undefined' ? document : null);
    this.window = options.window || (typeof window !== 'undefined' ? window : null);
    this.onAction = options.onAction || null;

    const data = options.data || portfolioData;
    this.core = options.core || new TerminalCore(data);

    this.terminalWindow = options.terminalWindow || this.getElement('terminal-window');
    this.terminalBody = options.terminalBody || this.getElement('terminal-body');
    this.outputContainer = options.outputContainer || this.getElement('output-container');
    this.activePrompt = options.activePrompt || this.getElement('active-prompt');
    this.cliInput = options.cliInput || this.getElement('cli-input');
    this.quickActions = options.quickActions || this.getElement('quick-actions');

    this.promptChar = options.promptChar || (this.activePrompt?.querySelector?.('.prompt-char') || null);
    this.timestamp = options.timestamp || (this.activePrompt?.querySelector?.('.timestamp') || null);
  }

  getElement(id) {
    return this.document?.getElementById ? this.document.getElementById(id) : null;
  }

  init() {
    this.updateTimestamp();
    this.bindEvents();
    this.renderInitialBanner();
    this.autoRunWhoami();
    this.focusInput();
    this.scrollToBottom();
  }

  bindEvents() {
    if (this.cliInput) {
      this.cliInput.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    if (this.terminalWindow) {
      this.terminalWindow.addEventListener('click', (e) => this.handleWindowClick(e));
    }

    if (this.quickActions) {
      const chips = this.quickActions.querySelectorAll?.('.chip-btn') || [];
      for (const chip of chips) {
        chip.addEventListener('click', (e) => {
          e.preventDefault?.();
          const cmd = chip.dataset?.command || chip.getAttribute?.('data-command') || chip.textContent.trim();
          if (cmd) {
            this.handleChipClick(cmd);
          }
        });
      }
    }

    // Window controls
    const closeBtn = this.terminalWindow?.querySelector?.('.btn-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault?.();
        this.clearOutput();
      });
    }

    const zoomBtn = this.terminalWindow?.querySelector?.('.btn-zoom');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.preventDefault?.();
        this.terminalWindow.classList?.toggle?.('maximized');
      });
    }

    this.setupTabsScrolling();
  }

  setupTabsScrolling() {
    const scrollTrack = this.document?.getElementById?.('tabs-scroll-track');
    const btnLeft = this.document?.getElementById?.('scroll-tabs-left');
    const btnRight = this.document?.getElementById?.('scroll-tabs-right');
    if (!scrollTrack || !btnLeft || !btnRight) return;

    const updateArrows = () => {
      const scrollLeft = scrollTrack.scrollLeft || 0;
      const scrollWidth = scrollTrack.scrollWidth || 0;
      const clientWidth = scrollTrack.clientWidth || 0;
      const canScroll = scrollWidth > clientWidth + 2;
      const atStart = scrollLeft <= 2;
      const atEnd = scrollLeft + clientWidth >= scrollWidth - 2;

      if (!canScroll) {
        btnLeft.classList?.remove?.('visible');
        btnRight.classList?.remove?.('visible');
        this.quickActions?.classList?.remove?.('has-overflow');
      } else {
        this.quickActions?.classList?.add?.('has-overflow');
        if (!atStart) {
          btnLeft.classList?.add?.('visible');
        } else {
          btnLeft.classList?.remove?.('visible');
        }
        if (!atEnd) {
          btnRight.classList?.add?.('visible');
        } else {
          btnRight.classList?.remove?.('visible');
        }
      }
    };

    btnLeft.addEventListener?.('click', (e) => {
      e.preventDefault?.();
      if (typeof scrollTrack.scrollBy === 'function') {
        scrollTrack.scrollBy({ left: -160, behavior: 'smooth' });
      } else {
        scrollTrack.scrollLeft = (scrollTrack.scrollLeft || 0) - 160;
      }
      setTimeout(updateArrows, 150);
    });

    btnRight.addEventListener?.('click', (e) => {
      e.preventDefault?.();
      if (typeof scrollTrack.scrollBy === 'function') {
        scrollTrack.scrollBy({ left: 160, behavior: 'smooth' });
      } else {
        scrollTrack.scrollLeft = (scrollTrack.scrollLeft || 0) + 160;
      }
      setTimeout(updateArrows, 150);
    });

    scrollTrack.addEventListener?.('scroll', updateArrows, { passive: true });
    scrollTrack.addEventListener?.('wheel', (e) => {
      if ((scrollTrack.scrollWidth || 0) > (scrollTrack.clientWidth || 0) && Math.abs(e.deltaY || 0) > Math.abs(e.deltaX || 0)) {
        scrollTrack.scrollLeft = (scrollTrack.scrollLeft || 0) + (e.deltaY || 0);
        e.preventDefault?.();
        updateArrows();
      }
    }, { passive: false });

    if (this.window?.addEventListener) {
      this.window.addEventListener('resize', updateArrows, { passive: true });
    }
    if (typeof ResizeObserver === 'function') {
      try {
        const observer = new ResizeObserver(updateArrows);
        observer.observe(scrollTrack);
      } catch (_) {}
    }

    updateArrows();
  }

  updateTimestamp() {
    if (!this.timestamp) return;
    const info = this.core.getPromptInfo();
    this.timestamp.textContent = info.time;
  }

  setPromptCharError(isError) {
    if (!this.promptChar) return;
    if (isError) {
      this.promptChar.classList?.add('error');
    } else {
      this.promptChar.classList?.remove('error');
    }
  }

  focusInput() {
    if (this.cliInput && typeof this.cliInput.focus === 'function') {
      this.cliInput.focus();
    }
  }

  scrollToBottom() {
    if (this.terminalBody) {
      this.terminalBody.scrollTop = this.terminalBody.scrollHeight;
    }
  }

  renderInitialBanner() {
    if (!this.outputContainer || !this.document) return;

    const banner = this.document.createElement('div');
    banner.className = 'output-banner terminal-line';

    const loginDate = formatLoginDate(new Date());
    const bannerLines = [
      `Last login: ${loginDate} on ttys001`,
      `Welcome to Andrew Black's terminal portfolio.`,
      `Type 'help' or 'ls' to explore, or 'resume' to view PDF.`
    ];

    banner.textContent = bannerLines.join('\n');
    this.outputContainer.appendChild(banner);
  }

  autoRunWhoami() {
    this.executeCommand('whoami');
  }

  executeCommand(input) {
    const rawInput = typeof input === 'string' ? input : '';
    const trimmed = rawInput.trim();

    // 1. Empty or whitespace command
    if (trimmed === '') {
      this.handleEmptyEnter();
      return;
    }

    // Capture prompt info at execution moment
    const promptInfo = this.core.getPromptInfo();

    // Execute via TerminalCore
    const result = this.core.execute(trimmed);

    // If result action is clear
    if (result?.action?.type === 'clear') {
      this.clearOutput();
      this.setPromptCharError(false);
      this.updateTimestamp();
      if (this.cliInput) this.cliInput.value = '';
      this.scrollToBottom();
      return;
    }

    // Create entry block
    this.appendExecutedCommandBlock({
      promptInfo,
      commandText: trimmed,
      output: result?.output || '',
      isError: Boolean(result?.error),
      action: result?.action
    });

    // Handle any extra actions (e.g. download)
    if (result?.action) {
      this.handleAction(result.action);
    }

    // Update active prompt state
    this.setPromptCharError(Boolean(result?.error));
    this.updateTimestamp();

    if (this.cliInput) {
      this.cliInput.value = '';
    }

    this.scrollToBottom();
  }

  handleEmptyEnter() {
    const promptInfo = this.core.getPromptInfo();

    this.appendExecutedCommandBlock({
      promptInfo,
      commandText: '',
      output: '',
      isError: false
    });

    this.setPromptCharError(false);
    this.updateTimestamp();

    if (this.cliInput) {
      this.cliInput.value = '';
    }

    this.scrollToBottom();
  }

  appendExecutedCommandBlock({ promptInfo, commandText, output, isError, action }) {
    if (!this.outputContainer || !this.document) return;

    const block = this.document.createElement('div');
    block.className = 'command-entry';

    // Prompt Line 1
    const p1 = this.document.createElement('div');
    p1.className = 'prompt-line-1';

    const pLeft = this.document.createElement('div');
    pLeft.className = 'prompt-left';

    const osIcon = this.document.createElement('span');
    osIcon.className = 'os-icon';
    osIcon.textContent = '';

    const dirSpan = this.document.createElement('span');
    dirSpan.className = 'dir';
    dirSpan.textContent = promptInfo.cwd || '~';

    const gitStatus = this.document.createElement('span');
    gitStatus.className = 'git-status';
    gitStatus.textContent = `git:(${promptInfo.branch || 'main'})`;

    pLeft.appendChild(osIcon);
    pLeft.appendChild(dirSpan);
    pLeft.appendChild(gitStatus);

    const pRight = this.document.createElement('div');
    pRight.className = 'prompt-right';

    const timeSpan = this.document.createElement('span');
    timeSpan.className = 'timestamp';
    timeSpan.textContent = promptInfo.time;

    pRight.appendChild(timeSpan);
    p1.appendChild(pLeft);
    p1.appendChild(pRight);

    // Prompt Line 2
    const p2 = this.document.createElement('div');
    p2.className = 'prompt-line-2';

    const pChar = this.document.createElement('span');
    pChar.className = isError ? 'prompt-char error' : 'prompt-char';
    pChar.textContent = '❯';

    const cmdSpan = this.document.createElement('span');
    cmdSpan.className = 'history-cmd';
    cmdSpan.textContent = commandText;

    p2.appendChild(pChar);
    p2.appendChild(cmdSpan);

    block.appendChild(p1);
    block.appendChild(p2);

    // Output block
    if (output) {
      const createDownloadBar = () => {
        const bar = this.document.createElement('div');
        bar.className = 'resume-action-bar';

        const btn = this.document.createElement('a');
        btn.className = 'resume-download-btn';
        btn.setAttribute('href', action.payload);
        btn.setAttribute('download', action.payload.split('/').pop() || 'AndrewResume.pdf');
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        btn.innerHTML = '<span class="dl-icon" aria-hidden="true">⬇</span> Download AndrewResume.pdf';

        bar.appendChild(btn);
        return bar;
      };

      // If viewing resume, append interactive download button at top
      if (action?.type === 'resume_view' && action.payload) {
        block.appendChild(createDownloadBar());
      }

      const outDiv = this.document.createElement('div');
      outDiv.className = isError
        ? 'output-block terminal-line text-error'
        : 'output-block terminal-line';
      outDiv.innerHTML = formatOutputHtml(output);
      block.appendChild(outDiv);

      // And at bottom
      if (action?.type === 'resume_view' && action.payload) {
        block.appendChild(createDownloadBar());
      }
    }

    this.outputContainer.appendChild(block);
  }

  handleAction(action) {
    if (!action) return;

    if (this.onAction) {
      this.onAction(action);
    }

    if (action.type === 'download' && action.payload) {
      const url = action.payload;

      if (this.document && typeof this.document.createElement === 'function') {
        try {
          const a = this.document.createElement('a');
          a.setAttribute('href', url);
          a.setAttribute('download', url.split('/').pop() || 'resume.pdf');
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
          if (this.document.body) {
            this.document.body.appendChild(a);
            if (typeof a.click === 'function') a.click();
            if (typeof a.remove === 'function') a.remove();
          }
        } catch (_) {}
      }
    } else if (action.type === 'open_url' && action.payload) {
      const url = action.payload;
      if (this.window && typeof this.window.open === 'function') {
        try {
          this.window.open(url, '_blank', 'noopener,noreferrer');
        } catch (_) {}
      } else if (this.document && typeof this.document.createElement === 'function') {
        try {
          const a = this.document.createElement('a');
          a.setAttribute('href', url);
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
          if (this.document.body) {
            this.document.body.appendChild(a);
            if (typeof a.click === 'function') a.click();
            if (typeof a.remove === 'function') a.remove();
          }
        } catch (_) {}
      }
    } else if (action.type === 'clear') {
      this.clearOutput();
    }
  }

  clearOutput() {
    if (!this.outputContainer) return;
    if (typeof this.outputContainer.replaceChildren === 'function') {
      this.outputContainer.replaceChildren();
    } else {
      this.outputContainer.innerHTML = '';
    }
  }

  handleKeydown(e) {
    const key = e.key;

    // Ctrl + L: Clear screen
    if (e.ctrlKey && (key === 'l' || key === 'L')) {
      e.preventDefault?.();
      this.clearOutput();
      this.updateTimestamp();
      return;
    }

    // Ctrl + C: Cancel current input
    if (e.ctrlKey && (key === 'c' || key === 'C')) {
      e.preventDefault?.();
      this.handleCancel();
      return;
    }

    // Enter: Execute command
    if (key === 'Enter') {
      e.preventDefault?.();
      const value = this.cliInput ? this.cliInput.value : '';
      this.executeCommand(value);
      return;
    }

    // Tab: Autocomplete
    if (key === 'Tab') {
      e.preventDefault?.();
      this.handleTabCompletion();
      return;
    }

    // ArrowUp: History previous
    if (key === 'ArrowUp') {
      e.preventDefault?.();
      const current = this.cliInput ? this.cliInput.value : '';
      const prev = this.core.historyUp(current);
      if (this.cliInput) {
        this.cliInput.value = prev;
        this.setCursorToEnd();
      }
      return;
    }

    // ArrowDown: History next
    if (key === 'ArrowDown') {
      e.preventDefault?.();
      const current = this.cliInput ? this.cliInput.value : '';
      const next = this.core.historyDown(current);
      if (this.cliInput) {
        this.cliInput.value = next;
        this.setCursorToEnd();
      }
      return;
    }
  }

  handleCancel() {
    const promptInfo = this.core.getPromptInfo();
    const current = this.cliInput ? this.cliInput.value : '';

    this.appendExecutedCommandBlock({
      promptInfo,
      commandText: `${current}^C`,
      output: '',
      isError: true
    });

    this.core.resetHistoryIndex();
    this.setPromptCharError(true);
    this.updateTimestamp();

    if (this.cliInput) {
      this.cliInput.value = '';
    }

    this.scrollToBottom();
  }

  handleTabCompletion() {
    if (!this.cliInput) return;
    const current = this.cliInput.value || '';
    const { completed, matches } = this.core.complete(current);

    if (matches.length === 1) {
      this.cliInput.value = completed;
      this.setCursorToEnd();
    } else if (matches.length > 1) {
      if (completed !== current) {
        this.cliInput.value = completed;
        this.setCursorToEnd();
      }

      // Display candidate suggestions in output container
      if (this.outputContainer && this.document) {
        const candidateDiv = this.document.createElement('div');
        candidateDiv.className = 'output-block terminal-line text-muted';
        candidateDiv.textContent = matches.join('    ');
        this.outputContainer.appendChild(candidateDiv);
        this.scrollToBottom();
      }
    }
  }

  setCursorToEnd() {
    if (!this.cliInput) return;
    const len = this.cliInput.value.length;
    if (typeof this.cliInput.setSelectionRange === 'function') {
      this.cliInput.setSelectionRange(len, len);
    }
  }

  handleChipClick(command) {
    if (!command) return;
    if (this.cliInput) {
      this.cliInput.value = command;
    }
    this.executeCommand(command);
    this.focusInput();
  }

  handleWindowClick(e) {
    // If user is selecting text, do not steal selection
    if (this.window?.getSelection) {
      const selection = this.window.getSelection();
      if (selection && selection.toString && selection.toString().length > 0) {
        return;
      }
    }

    // Don't intercept clicks on buttons or links
    const targetTag = e?.target?.tagName?.toLowerCase?.();
    if (targetTag === 'button' || targetTag === 'a') {
      return;
    }

    this.focusInput();
  }
}

// Auto-initialize when loaded directly in browser environment
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const boot = () => {
    const app = new TerminalApp();
    app.init();
    window.__terminalApp = app;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}

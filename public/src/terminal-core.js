import { portfolioData } from './data.js';

export class TerminalCore {
  constructor(data = portfolioData) {
    this.data = data;
    this.history = [];
    this.historyIndex = -1;
    this.historyDraft = '';
  }

  getPromptInfo() {
    const now = new Date();
    const time = [
      String(now.getHours()).padStart(2, '0'),
      String(now.getMinutes()).padStart(2, '0'),
      String(now.getSeconds()).padStart(2, '0')
    ].join(':');

    return {
      user: this.data.prompt?.user || 'ablack',
      host: this.data.prompt?.host || 'macbook',
      cwd: this.data.prompt?.cwd || '~',
      branch: this.data.prompt?.branch || 'main',
      time
    };
  }

  getHistory() {
    return [...this.history];
  }

  addToHistory(cmd) {
    if (cmd && typeof cmd === 'string') {
      this.history.push(cmd);
    }
  }

  getHistoryDraft() {
    return this.historyDraft;
  }

  getHistoryIndex() {
    return this.historyIndex;
  }

  resetHistoryIndex() {
    this.historyIndex = -1;
    this.historyDraft = '';
  }

  getHistoryItem(index) {
    if (this.history.length === 0) {
      return this.historyDraft || '';
    }
    if (index < 0) {
      return this.history[0];
    }
    if (index >= this.history.length) {
      return this.historyDraft || '';
    }
    return this.history[index];
  }

  historyUp(currentDraft) {
    return this.navigateHistory('up', currentDraft);
  }

  historyDown(currentDraft) {
    return this.navigateHistory('down', currentDraft);
  }

  navigateHistory(direction, currentDraft) {
    if (this.history.length === 0) {
      if (currentDraft !== undefined && this.historyIndex === -1) {
        this.historyDraft = currentDraft;
      }
      return this.historyDraft;
    }

    if (this.historyIndex === -1 || this.historyIndex === this.history.length) {
      if (currentDraft !== undefined) {
        this.historyDraft = currentDraft;
      }
      this.historyIndex = this.history.length;
    }

    if (direction === 'up') {
      if (this.historyIndex > 0) {
        this.historyIndex--;
      }
      return this.history[this.historyIndex];
    } else if (direction === 'down') {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        return this.history[this.historyIndex];
      } else {
        this.historyIndex = this.history.length;
        return this.historyDraft;
      }
    }

    return this.historyDraft;
  }

  complete(currentInput = '') {
    if (typeof currentInput !== 'string') {
      currentInput = '';
    }

    const matchLeading = currentInput.match(/^(\s*)/);
    const leadingSpaces = matchLeading ? matchLeading[1] : '';
    const trimmedLeading = currentInput.slice(leadingSpaces.length);

    const commands = [
      'cat', 'clear', 'cls', 'contact', 'date', 'dir', 'download',
      'education', 'email', 'exit', 'experience', 'gh', 'github',
      'help', 'history', 'linkedin', 'ls', 'projects', 'resume', 'skills',
      'sudo', 'uptime', 'whoami'
    ];

    if (!trimmedLeading.includes(' ')) {
      const matches = commands.filter(c => c.startsWith(trimmedLeading.toLowerCase()));
      return {
        completed: matches.length === 1 ? leadingSpaces + matches[0] : currentInput,
        matches
      };
    }

    // Subcommand / argument autocompletion
    const lastSpaceIndex = trimmedLeading.lastIndexOf(' ');
    const beforeLast = trimmedLeading.slice(0, lastSpaceIndex + 1);
    const lastToken = trimmedLeading.slice(lastSpaceIndex + 1);

    const tokens = trimmedLeading.trim().split(/\s+/);
    const cmd = tokens[0].toLowerCase();

    let candidateList = [];
    if (cmd === 'sudo' && tokens.length <= 2 && !beforeLast.trim().includes(' ')) {
      candidateList = commands;
    } else if (cmd === 'cat' || cmd === 'ls' || cmd === 'dir') {
      candidateList = Object.keys(this.data.files || {}).sort();
    }

    let prefix = '';
    let searchToken = lastToken;
    if ((cmd === 'cat' || cmd === 'ls' || cmd === 'dir') && (lastToken.startsWith('./') || lastToken.startsWith('~/'))) {
      const match = lastToken.match(/^(\.\/|~\/)+/);
      if (match) {
        prefix = match[0];
        searchToken = lastToken.slice(prefix.length);
      }
    }

    const matches = candidateList
      .filter(item => item.startsWith(searchToken))
      .map(item => prefix + item);

    return {
      completed: matches.length === 1 ? leadingSpaces + beforeLast + matches[0] : currentInput,
      matches
    };
  }

  execute(input) {
    this.resetHistoryIndex();

    if (typeof input !== 'string') {
      input = '';
    }

    const trimmed = input.trim();

    // Review Focus 1: Empty or whitespace input
    if (trimmed === '') {
      return { output: '' };
    }

    // Record non-empty command in history
    this.addToHistory(trimmed);

    const tokens = trimmed.split(/\s+/);
    const cmd = tokens[0].toLowerCase();
    const args = tokens.slice(1);

    switch (cmd) {
      case 'whoami': {
        const u = this.data.user || {};
        const lines = [
          `${u.name || 'Andrew Black'} - ${u.title || 'Senior DevOps Engineer / DevOps Team Lead'}`,
          `Company: ${u.company || 'Bell'} | Location: ${u.location || 'Milton, Ontario, Canada'}`,
          `Email: ${u.email || 'andrew@black.is-a.dev'} | GitHub: ${u.github || 'https://github.com/spoutin'}`,
          '',
          this.data.bio || ''
        ].filter(Boolean).join('\n');
        return { output: lines };
      }

      case 'ls':
      case 'dir': {
        const flags = args.filter(a => a.startsWith('-'));
        const targetArgs = args.filter(a => !a.startsWith('-'));
        const isDetailed = flags.some(f => f.includes('l'));
        const target = targetArgs[0];

        // Sanitize leading ./ and ~/ and trailing /
        const cleanTarget = target
          ? target.replace(/^(\.\/|~\/)+/, '').replace(/\/+$/, '')
          : '';

        if (target && target !== '.' && target !== '~' && cleanTarget !== '') {
          const fileEntry = this.data.files ? this.data.files[cleanTarget] : null;

          if (!fileEntry) {
            return {
              output: `ls: ${target}: No such file or directory`,
              error: true
            };
          }

          if (cleanTarget === 'projects' || fileEntry.type === 'dir') {
            const projects = this.data.projects || [];
            if (isDetailed) {
              const rows = projects.map(
                p => `drwxr-xr-x  1 ablack  staff   160 Dec 14 2026 ${p.name}`
              );
              return { output: rows.join('\n') };
            }
            return { output: projects.map(p => p.name).join('  ') };
          }

          return { output: cleanTarget };
        }

        const files = Object.keys(this.data.files || {});
        if (isDetailed) {
          const rows = [
            'total 42',
            'drwxr-xr-x   8 ablack  staff   256 Dec 14 2026 .',
            'drwxr-xr-x   5 root    wheel   160 Dec 14 2026 ..',
            ...files.map(name => {
              const item = this.data.files[name];
              const isDir = item.type === 'dir';
              const perms = isDir ? 'drwxr-xr-x' : '-rw-r--r--';
              const size = isDir ? ' 160' : '4096';
              return `${perms}  1 ablack  staff  ${size} Dec 14 2026 ${name}`;
            })
          ];
          return { output: rows.join('\n') };
        }

        return { output: files.join('  ') };
      }

      case 'cat': {
        if (args.length === 0) {
          return { output: 'cat: missing file operand', error: true };
        }

        const filename = args[0];
        const cleanName = filename.replace(/^(\.\/|~\/)+/, '').replace(/\/+$/, '');
        const fileEntry = this.data.files ? this.data.files[cleanName] : null;

        if (!fileEntry) {
          return {
            output: `cat: ${filename}: No such file or directory`,
            error: true
          };
        }

        if (fileEntry.type === 'dir') {
          return { output: `cat: ${filename}: Is a directory`, error: true };
        }

        if (cleanName === 'resume.pdf' || cleanName === 'resume') {
          const downloadUrl = fileEntry.download || 'assets/resume.pdf';
          return {
            output: fileEntry.content || '',
            action: { type: 'resume_view', payload: downloadUrl }
          };
        }

        if (fileEntry.download || cleanName.endsWith('.pdf')) {
          const downloadUrl = fileEntry.download || 'assets/resume.pdf';
          return {
            output: `Opening and downloading ${cleanName} (${downloadUrl})...`,
            action: { type: 'download', payload: downloadUrl }
          };
        }

        return { output: fileEntry.content || '' };
      }

      case 'projects':
      case 'gh':
      case 'github': {
        const projList = this.data.projects || [];
        const lines = [
          'PROJECTS & OPEN SOURCE REPOSITORIES',
          '===================================',
          ''
        ];
        for (const p of projList) {
          const tags = p.tags ? ` [${p.tags.join(', ')}]` : '';
          lines.push(`• ${p.name}${tags}`);
          lines.push(`  ${p.description}`);
          lines.push(`  Link: ${p.url}`);
          lines.push('');
        }
        return { output: lines.join('\n').trimEnd() };
      }

      case 'resume': {
        const fileEntry = this.data.files?.['resume.pdf'] || {};
        const downloadUrl = fileEntry.download || 'assets/resume.pdf';
        return {
          output: fileEntry.content || '',
          action: {
            type: 'resume_view',
            payload: downloadUrl
          }
        };
      }

      case 'download': {
        const downloadUrl = this.data.files?.['resume.pdf']?.download || 'assets/resume.pdf';
        return {
          output: `Opening and downloading resume (${downloadUrl})...`,
          action: {
            type: 'download',
            payload: downloadUrl
          }
        };
      }

      case 'skills': {
        const skillsObj = this.data.skills || {};
        const lines = [
          'TECHNICAL SKILLS & COMPETENCIES',
          '==============================',
          ''
        ];
        for (const [category, items] of Object.entries(skillsObj)) {
          lines.push(`${category}:`);
          lines.push(`  ${items.join(', ')}`);
          lines.push('');
        }
        return { output: lines.join('\n').trimEnd() };
      }

      case 'experience': {
        const expList = this.data.experience || [];
        const lines = [
          'PROFESSIONAL EXPERIENCE',
          '=======================',
          ''
        ];
        for (const exp of expList) {
          lines.push(`${exp.role} | ${exp.company} (${exp.period})`);
          if (exp.highlights) {
            for (const h of exp.highlights) {
              lines.push(`  • ${h}`);
            }
          }
          lines.push('');
        }
        return { output: lines.join('\n').trimEnd() };
      }

      case 'contact':
      case 'email': {
        const u = this.data.user || {};
        const lines = [
          'CONTACT INFORMATION',
          '===================',
          `Name:     ${u.name || 'Andrew Black'}`,
          `Email:    ${u.email || 'andrew@black.is-a.dev'}`,
          `GitHub:   ${u.github || 'https://github.com/spoutin'}`,
          `LinkedIn: ${u.linkedin || 'https://www.linkedin.com/in/andrew-black-aa4964160/'}`,
          `Location: ${u.location || 'Milton, Ontario, Canada'}`
        ].join('\n');
        return { output: lines };
      }

      case 'linkedin': {
        const url = this.data.user?.linkedin || 'https://www.linkedin.com/in/andrew-black-aa4964160/';
        return {
          output: `Opening LinkedIn profile: ${url}`,
          action: { type: 'open_url', payload: url }
        };
      }

      case 'education': {
        const eduList = this.data.education || [];
        const lines = [
          'EDUCATION & CREDENTIALS',
          '=======================',
          ''
        ];
        for (const edu of eduList) {
          lines.push(`${edu.institution} (${edu.period})`);
          lines.push(`  ${edu.credential}`);
          lines.push('');
        }
        return { output: lines.join('\n').trimEnd() };
      }

      case 'help': {
        const lines = [
          'AVAILABLE COMMANDS',
          '==================',
          '  whoami      - Display user summary and role',
          '  ls [-la]    - List directory contents and files',
          '  cat <file>  - Display file contents (e.g. cat skills.txt)',
          '  projects    - List open-source GitHub projects (aliases: gh, github)',
          '  resume      - View and download PDF resume (alias: download)',
          '  skills      - View technical skills and competencies',
          '  experience  - View professional work history and leadership at Bell',
          '  education   - View education credentials and diplomas',
          '  contact     - View contact info, email, and social links (alias: email)',
          '  linkedin    - Open LinkedIn profile in a new tab',
          '  clear       - Clear the terminal screen (alias: cls)',
          '  history     - View terminal command history',
          '  date        - Display current date and time',
          '  uptime      - Display simulated system uptime',
          '  sudo <cmd>  - Execute command with superuser privileges (try it!)',
          '  help        - Show this help menu',
          '',
          'Shortcuts: Tab for auto-completion, Up/Down for command history, Ctrl+L to clear'
        ].join('\n');
        return { output: lines };
      }

      case 'clear':
      case 'cls': {
        return { output: '', action: { type: 'clear' } };
      }

      case 'history': {
        const lines = this.history.map(
          (c, idx) => `  ${String(idx + 1).padStart(3, ' ')}  ${c}`
        );
        return { output: lines.join('\n') };
      }

      case 'date': {
        return { output: new Date().toString() };
      }

      case 'uptime': {
        return {
          output: 'up 142 days, 3:21, 1 user, load averages: 1.12 1.05 0.98'
        };
      }

      case 'sudo': {
        const u = this.data.prompt?.user || 'ablack';
        return {
          output: `${u} is not in the sudoers file. This incident will be reported to Santa 🎅.`,
          error: true
        };
      }

      case 'exit': {
        return {
          output: 'Session closed. Type help to restart, or visit https://github.com/spoutin'
        };
      }

      default: {
        // Review Focus 2: Unknown command execution
        return {
          output: `zsh: command not found: ${tokens[0]}\nType 'help' to see available commands.`,
          error: true
        };
      }
    }
  }
}

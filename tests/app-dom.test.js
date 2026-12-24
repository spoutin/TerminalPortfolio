import test from 'node:test';
import assert from 'node:assert/strict';
import { TerminalApp, formatOutputHtml } from '../public/app.js';
import { portfolioData } from '../public/src/data.js';

// Minimal DOM mock environment for pure Node testing
function createMockElement(tagName = 'div', attributes = {}) {
  const listeners = new Map();
  const children = [];
  const classSet = new Set();

  if (attributes.className) {
    attributes.className.split(/\s+/).filter(Boolean).forEach(c => classSet.add(c));
  }

  const el = {
    tagName: tagName.toUpperCase(),
    id: attributes.id || '',
    attributes: { ...attributes },
    dataset: { ...(attributes.dataset || {}) },
    children,
    value: attributes.value || '',
    scrollTop: 0,
    scrollHeight: 100,
    focused: false,

    get className() {
      return Array.from(classSet).join(' ');
    },
    set className(val) {
      classSet.clear();
      (val || '').split(/\s+/).filter(Boolean).forEach(c => classSet.add(c));
    },

    classList: {
      add: (...classes) => classes.forEach(c => classSet.add(c)),
      remove: (...classes) => classes.forEach(c => classSet.delete(c)),
      contains: c => classSet.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classSet.has(c)) {
            classSet.delete(c);
            return false;
          } else {
            classSet.add(c);
            return true;
          }
        }
        if (force) classSet.add(c);
        else classSet.delete(c);
        return force;
      }
    },

    get textContent() {
      if (this._textContent !== undefined) return this._textContent;
      return children.map(c => (typeof c === 'string' ? c : c.textContent)).join('');
    },
    set textContent(text) {
      this._textContent = String(text);
      this.children.length = 0;
      this._innerHTML = undefined;
    },

    get innerHTML() {
      if (this._innerHTML !== undefined) return this._innerHTML;
      if (this._textContent !== undefined) return this._textContent;
      return children.map(c => (typeof c === 'string' ? c : c.innerHTML || c.textContent)).join('');
    },
    set innerHTML(html) {
      this._innerHTML = String(html);
      this._textContent = undefined;
      this.children.length = 0;
    },

    appendChild(child) {
      children.push(child);
      child.parentNode = el;
      return child;
    },

    removeChild(child) {
      const idx = children.indexOf(child);
      if (idx !== -1) {
        children.splice(idx, 1);
        child.parentNode = null;
      }
      return child;
    },

    replaceChildren(...nodes) {
      children.length = 0;
      for (const n of nodes) {
        this.appendChild(n);
      }
    },

    focus() {
      el.focused = true;
    },

    blur() {
      el.focused = false;
    },

    click() {
      el.dispatchEvent({ type: 'click' });
    },

    remove() {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    },

    getAttribute(name) {
      if (name === 'class') return el.className;
      if (name === 'id') return el.id;
      return el.attributes[name] !== undefined ? el.attributes[name] : null;
    },

    setAttribute(name, val) {
      el.attributes[name] = String(val);
      if (name === 'class') el.className = String(val);
      if (name === 'id') el.id = String(val);
    },

    addEventListener(type, handler) {
      if (!listeners.has(type)) {
        listeners.set(type, []);
      }
      listeners.get(type).push(handler);
    },

    removeEventListener(type, handler) {
      if (!listeners.has(type)) return;
      const list = listeners.get(type).filter(h => h !== handler);
      listeners.set(type, list);
    },

    dispatchEvent(event) {
      if (!event.target) event.target = el;
      event.currentTarget = el;
      const handlers = listeners.get(event.type) || [];
      for (const handler of handlers) {
        handler(event);
      }
      return !event.defaultPrevented;
    },

    querySelector(selector) {
      return findSelector(el, selector);
    },

    querySelectorAll(selector) {
      const matches = [];
      findAllSelector(el, selector, matches);
      return matches;
    }
  };

  return el;
}

function findSelector(root, selector) {
  if (matchesSelector(root, selector)) return root;
  for (const child of root.children) {
    if (typeof child !== 'object') continue;
    const res = findSelector(child, selector);
    if (res) return res;
  }
  return null;
}

function findAllSelector(root, selector, matches) {
  for (const child of root.children) {
    if (typeof child !== 'object') continue;
    if (matchesSelector(child, selector)) {
      matches.push(child);
    }
    findAllSelector(child, selector, matches);
  }
}

function matchesSelector(el, selector) {
  if (!el || !el.tagName) return false;
  if (selector.startsWith('#')) {
    return el.id === selector.slice(1);
  }
  if (selector.startsWith('.')) {
    return el.classList && el.classList.contains(selector.slice(1));
  }
  if (selector.includes('[data-command')) {
    const match = selector.match(/data-command=["']?([^"'\]]+)["']?/);
    if (match) {
      return el.dataset && el.dataset.command === match[1];
    }
    return Boolean(el.dataset && el.dataset.command);
  }
  return el.tagName.toLowerCase() === selector.toLowerCase();
}

function createMockTerminalDOM() {
  const terminalWindow = createMockElement('main', { id: 'terminal-window', className: 'terminal-window' });
  const terminalBody = createMockElement('div', { id: 'terminal-body', className: 'terminal-body' });
  const outputContainer = createMockElement('div', { id: 'output-container', className: 'output-container' });

  const activePrompt = createMockElement('div', { id: 'active-prompt', className: 'active-prompt' });
  const promptLine1 = createMockElement('div', { className: 'prompt-line-1' });
  const promptLeft = createMockElement('div', { className: 'prompt-left' });
  const osIcon = createMockElement('span', { className: 'os-icon' });
  osIcon.textContent = '';
  const dirSpan = createMockElement('span', { className: 'dir' });
  dirSpan.textContent = '~';
  const gitStatus = createMockElement('span', { className: 'git-status' });
  gitStatus.textContent = 'git:(main)';
  promptLeft.appendChild(osIcon);
  promptLeft.appendChild(dirSpan);
  promptLeft.appendChild(gitStatus);

  const promptRight = createMockElement('div', { className: 'prompt-right' });
  const timestamp = createMockElement('span', { className: 'timestamp' });
  timestamp.textContent = '12:00:00';
  promptRight.appendChild(timestamp);

  promptLine1.appendChild(promptLeft);
  promptLine1.appendChild(promptRight);

  const promptLine2 = createMockElement('div', { className: 'prompt-line-2' });
  const promptChar = createMockElement('span', { className: 'prompt-char' });
  promptChar.textContent = '❯';
  const inputWrapper = createMockElement('div', { className: 'input-wrapper' });
  const cliInput = createMockElement('input', { id: 'cli-input', value: '' });
  const cursor = createMockElement('span', { className: 'cursor' });
  inputWrapper.appendChild(cliInput);
  inputWrapper.appendChild(cursor);

  promptLine2.appendChild(promptChar);
  promptLine2.appendChild(inputWrapper);

  activePrompt.appendChild(promptLine1);
  activePrompt.appendChild(promptLine2);

  terminalBody.appendChild(outputContainer);
  terminalBody.appendChild(activePrompt);

  const quickActions = createMockElement('nav', { id: 'quick-actions', className: 'quick-actions' });
  const chipCommands = ['whoami', 'ls -la', 'projects', 'skills', 'experience', 'education', 'contact', 'resume', 'help', 'clear'];
  for (const cmd of chipCommands) {
    const btn = createMockElement('button', {
      className: 'chip-btn',
      dataset: { command: cmd }
    });
    btn.textContent = cmd;
    quickActions.appendChild(btn);
  }

  terminalWindow.appendChild(terminalBody);
  terminalWindow.appendChild(quickActions);

  const documentMock = {
    createElement: (tag, attrs = {}) => createMockElement(tag, attrs),
    getElementById: (id) => {
      if (id === 'terminal-window') return terminalWindow;
      if (id === 'terminal-body') return terminalBody;
      if (id === 'output-container') return outputContainer;
      if (id === 'active-prompt') return activePrompt;
      if (id === 'cli-input') return cliInput;
      if (id === 'quick-actions') return quickActions;
      return null;
    },
    body: createMockElement('body')
  };

  const windowMock = {
    open: () => {},
    getSelection: () => ({ toString: () => '' })
  };

  return {
    terminalWindow,
    terminalBody,
    outputContainer,
    activePrompt,
    cliInput,
    promptChar,
    timestamp,
    quickActions,
    documentMock,
    windowMock
  };
}

// -------------------------------------------------------------------------
// TESTS
// -------------------------------------------------------------------------

test('formatOutputHtml helper escapes HTML and linkifies URLs and emails', () => {
  const input = 'Visit https://github.com/spoutin or email ablack@spoutin.org & test <script>';
  const formatted = formatOutputHtml(input);

  assert.ok(formatted.includes('&lt;script&gt;'), 'HTML tags should be escaped');
  assert.ok(formatted.includes('&amp;'), 'Ampersands should be escaped');
  assert.ok(
    formatted.includes('<a href="https://github.com/spoutin" target="_blank" rel="noopener noreferrer">https://github.com/spoutin</a>'),
    'URLs should be turned into clickable links with target="_blank"'
  );
  assert.ok(
    formatted.includes('<a href="mailto:ablack@spoutin.org">ablack@spoutin.org</a>'),
    'Email addresses should be linkified with mailto:'
  );
});

test('TerminalApp initialization auto-renders Option 1 welcome banner and whoami', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });

  app.init();

  const output = dom.outputContainer.innerHTML;
  assert.match(output, /Last login:/i, 'Output should contain login banner');
  assert.match(output, /Welcome to Andrew Black's terminal portfolio/i, 'Output should contain welcome banner');
  assert.match(output, /Type 'help' or 'ls'/i, 'Output should contain helpful hint');

  // Verify auto-executed whoami
  assert.match(output, /Andrew Black/i, 'Output should contain Andrew Black from whoami');
  assert.match(output, /Principal Software Architect/i, 'Output should contain role title');
  assert.match(output, /whoami/i, 'Output should show whoami command line');

  assert.equal(dom.cliInput.focused, true, 'cli-input should be focused on init');
  assert.match(dom.timestamp.textContent, /^\d{2}:\d{2}:\d{2}$/, 'Active prompt timestamp should be updated');
});

test('Command execution creates frozen prompt line and output block', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  const initialCount = dom.outputContainer.children.length;
  dom.cliInput.value = 'ls';
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'Enter',
    preventDefault: () => {},
    defaultPrevented: false
  });

  assert.ok(dom.outputContainer.children.length > initialCount, 'Output container should have new elements');
  const fullHtml = dom.outputContainer.innerHTML;
  assert.match(fullHtml, /projects/, 'ls output should show projects directory');
  assert.equal(dom.cliInput.value, '', 'Input should be cleared after execution');
  assert.equal(dom.promptChar.classList.contains('error'), false, 'Prompt char should not have error class on success');
});

test('Review Focus 1: Empty or whitespace input execution outputs empty prompt without error', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  const prevCount = dom.outputContainer.children.length;
  dom.cliInput.value = '   ';
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'Enter',
    preventDefault: () => {},
    defaultPrevented: false
  });

  assert.ok(dom.outputContainer.children.length > prevCount, 'Should append empty prompt block');
  assert.equal(dom.cliInput.value, '', 'Input should be cleared');
  assert.equal(dom.promptChar.classList.contains('error'), false, 'Prompt char should not have error class');
});

test('Review Focus 2: Unknown command execution reflects error class and displays suggestion', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  dom.cliInput.value = 'nonexistentcmd';
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'Enter',
    preventDefault: () => {},
    defaultPrevented: false
  });

  assert.match(dom.outputContainer.innerHTML, /zsh: command not found: nonexistentcmd/, 'Should print command not found');
  assert.match(dom.outputContainer.innerHTML, /Type 'help'/i, 'Should suggest help');
  assert.equal(dom.promptChar.classList.contains('error'), true, 'Active prompt char should have error class');
});

test('Review Focus 4: Tab autocompletion with single match completes command', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  dom.cliInput.value = 'whoa';
  let prevented = false;
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'Tab',
    preventDefault: () => { prevented = true; },
    defaultPrevented: false
  });

  assert.equal(prevented, true, 'Tab default event should be prevented');
  assert.equal(dom.cliInput.value, 'whoami', 'Buffer should be completed to whoami');
});

test('Review Focus 4: Tab autocompletion with multiple matches shows candidates in output', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  dom.cliInput.value = 'c';
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'Tab',
    preventDefault: () => {},
    defaultPrevented: false
  });

  const output = dom.outputContainer.innerHTML;
  assert.match(output, /cat/);
  assert.match(output, /clear/);
  assert.match(output, /contact/);
  assert.equal(dom.cliInput.value, 'c', 'Input buffer should remain unchanged when multiple candidates');
});

test('Review Focus 5: History navigation with ArrowUp and ArrowDown and draft preservation', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  // Execute two commands
  app.executeCommand('skills');
  app.executeCommand('experience');

  // Type an uncommitted draft
  dom.cliInput.value = 'my-draft';

  // Press Up -> experience
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'ArrowUp',
    preventDefault: () => {},
    defaultPrevented: false
  });
  assert.equal(dom.cliInput.value, 'experience');

  // Press Up -> skills
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'ArrowUp',
    preventDefault: () => {},
    defaultPrevented: false
  });
  assert.equal(dom.cliInput.value, 'skills');

  // Press Down -> experience
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'ArrowDown',
    preventDefault: () => {},
    defaultPrevented: false
  });
  assert.equal(dom.cliInput.value, 'experience');

  // Press Down -> restores my-draft
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'ArrowDown',
    preventDefault: () => {},
    defaultPrevented: false
  });
  assert.equal(dom.cliInput.value, 'my-draft');
});

test('Ctrl+L clears the output container', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  assert.ok(dom.outputContainer.children.length > 0, 'Container should have output before clear');

  let prevented = false;
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'l',
    ctrlKey: true,
    preventDefault: () => { prevented = true; },
    defaultPrevented: false
  });

  assert.equal(prevented, true, 'Ctrl+L default should be prevented');
  assert.equal(dom.outputContainer.children.length, 0, 'Container should be cleared');
});

test('Ctrl+C cancels current input line and starts fresh prompt', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  dom.cliInput.value = 'curl http://cancel-me';
  let prevented = false;
  dom.cliInput.dispatchEvent({
    type: 'keydown',
    key: 'c',
    ctrlKey: true,
    preventDefault: () => { prevented = true; },
    defaultPrevented: false
  });

  assert.equal(prevented, true, 'Ctrl+C default should be prevented');
  assert.equal(dom.cliInput.value, '', 'Input should be cleared on Ctrl+C');
  assert.match(dom.outputContainer.innerHTML, /curl http:\/\/cancel-me\^C/, 'Should display canceled command with ^C');
  assert.equal(dom.promptChar.classList.contains('error'), true, 'Canceled command should set error status');
});

test('cat resume.pdf renders in-terminal resume view with interactive download button', () => {
  const dom = createMockTerminalDOM();
  let actionReceived = null;

  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData,
    onAction: (action) => {
      actionReceived = action;
    }
  });
  app.init();

  app.executeCommand('cat resume.pdf');
  assert.equal(actionReceived?.type, 'resume_view');
  assert.equal(actionReceived?.payload, 'assets/resume.pdf');
  assert.match(dom.outputContainer.innerHTML, /ANDREW BLACK/, 'Should render resume text in output');
  const dlBtn = dom.outputContainer.querySelector('.resume-download-btn');
  assert.ok(dlBtn, 'Should render download buttons in output');
  assert.equal(dlBtn.getAttribute('href'), 'assets/resume.pdf');
});

test('Action dispatcher triggers PDF download for download command via anchor click only without window.open', () => {
  const dom = createMockTerminalDOM();
  let windowOpenCalled = false;
  const createdAnchors = [];

  const originalCreateElement = dom.documentMock.createElement;
  dom.documentMock.createElement = (tag, attrs) => {
    const el = originalCreateElement(tag, attrs);
    if (tag.toLowerCase() === 'a') {
      let clicked = false;
      const originalClick = el.click.bind(el);
      el.click = () => {
        clicked = true;
        originalClick();
      };
      createdAnchors.push({ element: el, getClicked: () => clicked });
    }
    return el;
  };

  let actionPayload = null;
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: {
      ...dom.windowMock,
      open: () => { windowOpenCalled = true; }
    },
    data: portfolioData,
    onAction: (action) => {
      if (action.type === 'download') actionPayload = action.payload;
    }
  });
  app.init();

  app.executeCommand('download');
  assert.equal(actionPayload, 'assets/resume.pdf', 'download command should dispatch download action');
  assert.equal(windowOpenCalled, false, 'window.open must NOT be called (prevents dual download triggers and popup blockers)');
  assert.equal(createdAnchors.length, 1, 'Should create 1 anchor element');
  const anchor = createdAnchors[0];
  assert.equal(anchor.element.getAttribute('href'), 'assets/resume.pdf');
  assert.equal(anchor.element.getAttribute('download'), 'resume.pdf');
  assert.equal(anchor.element.getAttribute('target'), '_blank');
  assert.equal(anchor.element.getAttribute('rel'), 'noopener noreferrer');
  assert.equal(anchor.getClicked(), true, 'Anchor click() should be triggered');
});

test('Action dispatcher triggers open_url for linkedin command', () => {
  const dom = createMockTerminalDOM();
  let openedUrl = null;

  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: {
      ...dom.windowMock,
      open: (url) => { openedUrl = url; }
    },
    data: portfolioData
  });
  app.init();

  app.executeCommand('linkedin');
  assert.equal(openedUrl, 'https://www.linkedin.com/in/andrew-black-aa4964160/');
});

test('Mobile quick-action chips click executes command', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  const skillsBtn = dom.quickActions.querySelector('[data-command="skills"]');
  assert.ok(skillsBtn, 'skills quick action button should exist');

  skillsBtn.dispatchEvent({
    type: 'click',
    target: skillsBtn,
    currentTarget: skillsBtn
  });

  assert.match(dom.outputContainer.innerHTML, /TECHNICAL SKILLS &amp; COMPETENCIES|TECHNICAL SKILLS & COMPETENCIES/, 'Clicking skills chip should execute skills');
  assert.equal(dom.cliInput.focused, true, 'Cli input should remain focused after chip click');
});

test('Terminal window click focuses cli-input', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  dom.cliInput.focused = false;
  dom.terminalWindow.dispatchEvent({
    type: 'click',
    target: dom.terminalWindow
  });

  assert.equal(dom.cliInput.focused, true, 'Terminal click should focus cli-input');
});

test('Traffic lights: close clears output and zoom toggles maximized class', () => {
  const dom = createMockTerminalDOM();
  const closeBtn = createMockElement('button', { className: 'traffic-btn btn-close' });
  const zoomBtn = createMockElement('button', { className: 'traffic-btn btn-zoom' });
  dom.terminalWindow.appendChild(closeBtn);
  dom.terminalWindow.appendChild(zoomBtn);

  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  assert.ok(dom.outputContainer.children.length > 0, 'Should have initial output');

  // Close button click clears output
  closeBtn.dispatchEvent({ type: 'click', target: closeBtn, preventDefault: () => {} });
  assert.equal(dom.outputContainer.children.length, 0, 'Close button should clear terminal output');

  // Zoom button click toggles maximized class
  assert.equal(dom.terminalWindow.classList.contains('maximized'), false);
  zoomBtn.dispatchEvent({ type: 'click', target: zoomBtn, preventDefault: () => {} });
  assert.equal(dom.terminalWindow.classList.contains('maximized'), true, 'Zoom button should toggle maximized class');
  zoomBtn.dispatchEvent({ type: 'click', target: zoomBtn, preventDefault: () => {} });
  assert.equal(dom.terminalWindow.classList.contains('maximized'), false, 'Second zoom click removes maximized class');
});

test('Global constraint: output formatting never contains LaTeX math notation', () => {
  const dom = createMockTerminalDOM();
  const app = new TerminalApp({
    ...dom,
    document: dom.documentMock,
    window: dom.windowMock,
    data: portfolioData
  });
  app.init();

  const commandsToTest = ['whoami', 'help', 'skills', 'experience', 'projects', 'contact', 'date', 'uptime'];
  for (const cmd of commandsToTest) {
    app.executeCommand(cmd);
  }

  const allHtml = dom.outputContainer.innerHTML;
  assert.doesNotMatch(allHtml, /\$\$/, 'Must never contain LaTeX $$ delimiters');
  assert.doesNotMatch(allHtml, /\\times\b/, 'Must never contain LaTeX \\times');
  assert.doesNotMatch(allHtml, /\\approx\b/, 'Must never contain LaTeX \\approx');
  assert.doesNotMatch(allHtml, /\\frac\b/, 'Must never contain LaTeX \\frac');
});


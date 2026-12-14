import test from 'node:test';
import assert from 'node:assert/strict';
import { TerminalCore } from '../src/terminal-core.js';
import { portfolioData } from '../src/data.js';

test('TerminalCore initialization and getPromptInfo', () => {
  const core = new TerminalCore();
  const prompt = core.getPromptInfo();

  assert.equal(prompt.user, 'ablack');
  assert.equal(prompt.host, 'macbook');
  assert.equal(prompt.cwd, '~');
  assert.equal(prompt.branch, 'main');
  assert.match(prompt.time, /^\d{2}:\d{2}:\d{2}$/, 'time should be HH:MM:SS format');
});

test('TerminalCore initialization with custom data', () => {
  const customData = {
    ...portfolioData,
    prompt: { user: 'testuser', host: 'testhost', cwd: '/test', branch: 'dev' }
  };
  const core = new TerminalCore(customData);
  const prompt = core.getPromptInfo();

  assert.equal(prompt.user, 'testuser');
  assert.equal(prompt.host, 'testhost');
  assert.equal(prompt.cwd, '/test');
  assert.equal(prompt.branch, 'dev');
});

test('Review Focus 1: Empty and whitespace input execution', () => {
  const core = new TerminalCore();

  const emptyRes = core.execute('');
  assert.equal(emptyRes.output, '', 'empty input should yield empty output');
  assert.ok(!emptyRes.error, 'empty input must not set error');
  assert.ok(!emptyRes.action, 'empty input must not trigger action');

  const spacesRes = core.execute('   ');
  assert.equal(spacesRes.output, '', 'whitespace-only input should yield empty output');
  assert.ok(!spacesRes.error, 'whitespace-only input must not set error');
  assert.ok(!spacesRes.action, 'whitespace-only input must not trigger action');

  // Verify empty commands do not clutter history
  assert.deepEqual(core.getHistory(), []);
});

test('whoami command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('whoami');

  assert.ok(!res.error, 'whoami should succeed without error');
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('Andrew Black'), 'whoami output should include user name');
  assert.ok(text.includes('DevOps'), 'whoami output should include role/title');
  assert.ok(text.includes('Bell'), 'whoami output should include company');
});

test('ls and ls -la command execution', () => {
  const core = new TerminalCore();

  // Basic ls
  const resLs = core.execute('ls');
  assert.ok(!resLs.error);
  const lsText = typeof resLs.output === 'string' ? resLs.output : JSON.stringify(resLs.output);
  assert.ok(lsText.includes('resume.pdf'));
  assert.ok(lsText.includes('skills.txt'));
  assert.ok(lsText.includes('experience.txt'));
  assert.ok(lsText.includes('contact.txt'));
  assert.ok(lsText.includes('education.txt'));
  assert.ok(lsText.includes('projects'));

  // ls -la
  const resLa = core.execute('ls -la');
  assert.ok(!resLa.error);
  const laText = typeof resLa.output === 'string' ? resLa.output : JSON.stringify(resLa.output);
  assert.ok(laText.includes('drwx') || laText.includes('-rw'));
  assert.ok(laText.includes('resume.pdf'));
  assert.ok(laText.includes('projects'));

  // ls projects
  const resProjectsDir = core.execute('ls projects');
  assert.ok(!resProjectsDir.error);
  const projDirText = typeof resProjectsDir.output === 'string' ? resProjectsDir.output : JSON.stringify(resProjectsDir.output);
  assert.ok(projDirText.includes('LAN-Orangutan'));
  assert.ok(projDirText.includes('spoutin-pki'));
});

test('Review Focus 3: ls with non-existent directory returns realistic error', () => {
  const core = new TerminalCore();
  const res = core.execute('ls non_existent_dir');

  assert.equal(res.error, true, 'error flag must be true');
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.equal(text, 'ls: non_existent_dir: No such file or directory');
});

test('cat command execution on text files', () => {
  const core = new TerminalCore();

  const resSkills = core.execute('cat skills.txt');
  assert.ok(!resSkills.error);
  const skillsText = typeof resSkills.output === 'string' ? resSkills.output : JSON.stringify(resSkills.output);
  assert.ok(skillsText.includes('TECHNICAL SKILLS'));
  assert.ok(skillsText.includes('Kubernetes'));

  const resExp = core.execute('cat experience.txt');
  assert.ok(!resExp.error);
  const expText = typeof resExp.output === 'string' ? resExp.output : JSON.stringify(resExp.output);
  assert.ok(expText.includes('PROFESSIONAL EXPERIENCE'));
  assert.ok(expText.includes('Bell'));

  const resContact = core.execute('cat contact.txt');
  assert.ok(!resContact.error);
  const contactText = typeof resContact.output === 'string' ? resContact.output : JSON.stringify(resContact.output);
  assert.ok(contactText.includes('ablack@spoutin.org'));

  const resEdu = core.execute('cat education.txt');
  assert.ok(!resEdu.error);
  const eduText = typeof resEdu.output === 'string' ? resEdu.output : JSON.stringify(resEdu.output);
  assert.ok(eduText.includes('RCC College of Technology'));
});

test('cat resume.pdf triggers download action', () => {
  const core = new TerminalCore();
  const res = core.execute('cat resume.pdf');

  assert.ok(!res.error);
  assert.deepEqual(res.action, {
    type: 'download',
    payload: 'assets/resume.pdf'
  });
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.toLowerCase().includes('resume'));
});

test('Review Focus 3: cat error handling for missing files, directories, and missing operand', () => {
  const core = new TerminalCore();

  // Missing file
  const resMissing = core.execute('cat missing.txt');
  assert.equal(resMissing.error, true, 'missing file must set error flag');
  assert.equal(resMissing.output, 'cat: missing.txt: No such file or directory');

  // Cat on a directory
  const resDir = core.execute('cat projects');
  assert.equal(resDir.error, true, 'cat on dir must set error flag');
  assert.equal(resDir.output, 'cat: projects: Is a directory');

  // Cat without operand
  const resNoArgs = core.execute('cat');
  assert.equal(resNoArgs.error, true, 'cat without operand must set error flag');
  assert.equal(resNoArgs.output, 'cat: missing file operand');
});

test('projects command and aliases (gh, github)', () => {
  const core = new TerminalCore();

  for (const cmd of ['projects', 'gh', 'github']) {
    const res = core.execute(cmd);
    assert.ok(!res.error);
    const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
    assert.ok(text.includes('LAN-Orangutan'));
    assert.ok(text.includes('spoutin-pki'));
    assert.ok(text.includes('https://github.com/spoutin/LAN-Orangutan'));
  }
});

test('resume command and alias download', () => {
  const core = new TerminalCore();

  for (const cmd of ['resume', 'download']) {
    const res = core.execute(cmd);
    assert.ok(!res.error);
    assert.deepEqual(res.action, {
      type: 'download',
      payload: 'assets/resume.pdf'
    });
    const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
    assert.ok(text.toLowerCase().includes('resume'));
  }
});

test('skills command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('skills');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('Cloud & Platforms'));
  assert.ok(text.includes('CI/CD & GitOps'));
  assert.ok(text.includes('Kubernetes'));
  assert.ok(text.includes('HashiCorp Vault'));
});

test('experience command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('experience');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('Senior DevOps Engineer'));
  assert.ok(text.includes('Bell'));
  assert.ok(text.includes('Senior Manager'));
});

test('contact command and alias email', () => {
  const core = new TerminalCore();

  for (const cmd of ['contact', 'email']) {
    const res = core.execute(cmd);
    assert.ok(!res.error);
    const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
    assert.ok(text.includes('ablack@spoutin.org'));
    assert.ok(text.includes('https://github.com/spoutin'));
    assert.ok(text.includes('Milton'));
  }
});

test('education command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('education');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('RCC College of Technology'));
  assert.ok(text.includes('Georgetown District High School'));
});

test('help command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('help');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('whoami'));
  assert.ok(text.includes('ls'));
  assert.ok(text.includes('cat'));
  assert.ok(text.includes('projects'));
  assert.ok(text.includes('resume'));
  assert.ok(text.includes('skills'));
  assert.ok(text.includes('experience'));
  assert.ok(text.includes('contact'));
  assert.ok(text.includes('clear'));
  assert.ok(text.includes('history'));
});

test('clear command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('clear');

  assert.ok(!res.error);
  assert.deepEqual(res.action, { type: 'clear' });
});

test('date and uptime commands', () => {
  const core = new TerminalCore();

  const resDate = core.execute('date');
  assert.ok(!resDate.error);
  const dateText = typeof resDate.output === 'string' ? resDate.output : JSON.stringify(resDate.output);
  assert.ok(dateText.length > 5);

  const resUptime = core.execute('uptime');
  assert.ok(!resUptime.error);
  const uptimeText = typeof resUptime.output === 'string' ? resUptime.output : JSON.stringify(resUptime.output);
  assert.ok(uptimeText.includes('up'));
  assert.ok(uptimeText.includes('load'));
});

test('sudo command easter egg', () => {
  const core = new TerminalCore();
  const res = core.execute('sudo rm -rf /');

  assert.equal(res.error, true);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('ablack is not in the sudoers file'));
  assert.ok(text.includes('Santa'));
});

test('Review Focus 2: Unknown command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('foobar');

  assert.equal(res.error, true, 'unknown command must set error flag');
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('zsh: command not found: foobar'));
  assert.ok(text.toLowerCase().includes('help'), 'should suggest running help');
});

test('history tracking and history command', () => {
  const core = new TerminalCore();

  core.execute('whoami');
  core.execute('ls');
  core.execute('date');

  assert.deepEqual(core.getHistory(), ['whoami', 'ls', 'date']);

  const resHistory = core.execute('history');
  assert.ok(!resHistory.error);
  const text = typeof resHistory.output === 'string' ? resHistory.output : JSON.stringify(resHistory.output);
  assert.ok(text.includes('1  whoami'));
  assert.ok(text.includes('2  ls'));
  assert.ok(text.includes('3  date'));
  assert.ok(text.includes('4  history'));

  // addToHistory directly
  core.addToHistory('echo test');
  assert.ok(core.getHistory().includes('echo test'));
});

test('complete method interface', () => {
  const core = new TerminalCore();
  const comp = core.complete('who');
  assert.equal(typeof comp, 'object');
  assert.ok('completed' in comp);
  assert.ok(Array.isArray(comp.matches));
});

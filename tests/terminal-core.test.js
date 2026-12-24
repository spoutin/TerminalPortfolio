import test from 'node:test';
import assert from 'node:assert/strict';
import { TerminalCore } from '../public/src/terminal-core.js';
import { portfolioData } from '../public/src/data.js';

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
  assert.ok(text.includes('Architect'), 'whoami output should include role/title');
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
  assert.ok(contactText.includes('andrew@black.is-a.dev'));

  const resEdu = core.execute('cat education.txt');
  assert.ok(!resEdu.error);
  const eduText = typeof resEdu.output === 'string' ? resEdu.output : JSON.stringify(resEdu.output);
  assert.ok(eduText.includes('RCC College of Technology'));
});

test('cat resume.pdf views resume and provides download action', () => {
  const core = new TerminalCore();
  const res = core.execute('cat resume.pdf');

  assert.ok(!res.error);
  assert.deepEqual(res.action, {
    type: 'resume_view',
    payload: 'assets/resume.pdf'
  });
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('ANDREW BLACK'));
  assert.ok(text.includes('Senior DevOps Engineer'));
  assert.ok(text.includes('Bell'));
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

test('resume command views resume and download command triggers direct download', () => {
  const core = new TerminalCore();

  const resResume = core.execute('resume');
  assert.ok(!resResume.error);
  assert.deepEqual(resResume.action, {
    type: 'resume_view',
    payload: 'assets/resume.pdf'
  });
  assert.ok(resResume.output.includes('ANDREW BLACK'));

  const resDownload = core.execute('download');
  assert.ok(!resDownload.error);
  assert.deepEqual(resDownload.action, {
    type: 'download',
    payload: 'assets/resume.pdf'
  });
  assert.ok(resDownload.output.toLowerCase().includes('downloading'));
});

test('skills command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('skills');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('Platform & Cloud'));
  assert.ok(text.includes('IaC, GitOps & Orchestration'));
  assert.ok(text.includes('Kubernetes'));
  assert.ok(text.includes('HashiCorp Vault'));
});

test('experience command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('experience');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('Principal Software Architect'));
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
    assert.ok(text.includes('andrew@black.is-a.dev'));
    assert.ok(text.includes('https://github.com/spoutin'));
    assert.ok(text.includes('linkedin.com/in/andrew-black'));
    assert.ok(text.includes('Milton'));
  }
});

test('linkedin command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('linkedin');
  assert.ok(!res.error);
  assert.ok(res.output.includes('linkedin.com/in/andrew-black'));
  assert.equal(res.action?.type, 'open_url');
  assert.equal(res.action?.payload, 'https://www.linkedin.com/in/andrew-black-aa4964160/');

  const comp = core.complete('link');
  assert.equal(comp.completed, 'linkedin');
});

test('education command execution', () => {
  const core = new TerminalCore();
  const res = core.execute('education');

  assert.ok(!res.error);
  const text = typeof res.output === 'string' ? res.output : JSON.stringify(res.output);
  assert.ok(text.includes('RCC College of Technology'));
  assert.ok(text.includes('Electronics Engineering Technologist Diploma'));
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

test('cls command alias for clear in execute and complete', () => {
  const core = new TerminalCore();
  const res = core.execute('cls');

  assert.ok(!res.error);
  assert.deepEqual(res.action, { type: 'clear' });
  assert.equal(res.output, '');

  // Autocompletion includes cls
  const comp = core.complete('cl');
  assert.deepEqual(comp.matches, ['clear', 'cls']);

  const compCls = core.complete('cls');
  assert.equal(compCls.completed, 'cls');
  assert.deepEqual(compCls.matches, ['cls']);
});

test('ls and cat path normalization with ./ and ~/', () => {
  const core = new TerminalCore();

  // cat with ./ and ~/
  const resCatRelative = core.execute('cat ./skills.txt');
  assert.ok(!resCatRelative.error);
  assert.ok(resCatRelative.output.includes('TECHNICAL SKILLS'));

  const resCatHome = core.execute('cat ~/skills.txt');
  assert.ok(!resCatHome.error);
  assert.ok(resCatHome.output.includes('TECHNICAL SKILLS'));

  // cat pdf with ./ and ~/
  const resPdfRel = core.execute('cat ./resume.pdf');
  assert.ok(!resPdfRel.error);
  assert.deepEqual(resPdfRel.action, { type: 'resume_view', payload: 'assets/resume.pdf' });

  const resPdfHome = core.execute('cat ~/resume.pdf');
  assert.ok(!resPdfHome.error);
  assert.deepEqual(resPdfHome.action, { type: 'resume_view', payload: 'assets/resume.pdf' });

  // cat dir with ./ and ~/
  const resCatDirRel = core.execute('cat ./projects');
  assert.equal(resCatDirRel.error, true);
  assert.equal(resCatDirRel.output, 'cat: ./projects: Is a directory');

  const resCatDirHome = core.execute('cat ~/projects');
  assert.equal(resCatDirHome.error, true);
  assert.equal(resCatDirHome.output, 'cat: ~/projects: Is a directory');

  // cat missing with ./ and ~/
  const resCatMissingRel = core.execute('cat ./missing.txt');
  assert.equal(resCatMissingRel.error, true);
  assert.equal(resCatMissingRel.output, 'cat: ./missing.txt: No such file or directory');

  const resCatMissingHome = core.execute('cat ~/missing.txt');
  assert.equal(resCatMissingHome.error, true);
  assert.equal(resCatMissingHome.output, 'cat: ~/missing.txt: No such file or directory');

  // ls with ./ and ~/
  const resLsRelDir = core.execute('ls ./projects');
  assert.ok(!resLsRelDir.error);
  assert.ok(resLsRelDir.output.includes('LAN-Orangutan'));

  const resLsHomeDir = core.execute('ls ~/projects');
  assert.ok(!resLsHomeDir.error);
  assert.ok(resLsHomeDir.output.includes('LAN-Orangutan'));

  const resLsRelFile = core.execute('ls ./skills.txt');
  assert.ok(!resLsRelFile.error);
  assert.equal(resLsRelFile.output, 'skills.txt');

  const resLsHomeFile = core.execute('ls ~/skills.txt');
  assert.ok(!resLsHomeFile.error);
  assert.equal(resLsHomeFile.output, 'skills.txt');

  // ls current directory ./ and ~/
  const resLsDotSlash = core.execute('ls ./');
  assert.ok(!resLsDotSlash.error);
  assert.ok(resLsDotSlash.output.includes('skills.txt'));

  const resLsTildeSlash = core.execute('ls ~/');
  assert.ok(!resLsTildeSlash.error);
  assert.ok(resLsTildeSlash.output.includes('skills.txt'));

  // ls missing with ./ and ~/
  const resLsMissingRel = core.execute('ls ./nonexistent');
  assert.equal(resLsMissingRel.error, true);
  assert.equal(resLsMissingRel.output, 'ls: ./nonexistent: No such file or directory');

  const resLsMissingHome = core.execute('ls ~/nonexistent');
  assert.equal(resLsMissingHome.error, true);
  assert.equal(resLsMissingHome.output, 'ls: ~/nonexistent: No such file or directory');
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

test('complete: exact command match completes single command', () => {
  const core = new TerminalCore();
  const res = core.complete('who');
  assert.equal(res.completed, 'whoami');
  assert.deepEqual(res.matches, ['whoami']);
});

test('complete: multiple command matches leaves buffer untouched and lists matches', () => {
  const core = new TerminalCore();
  const res = core.complete('c');
  assert.equal(res.completed, 'c');
  assert.deepEqual(res.matches, ['cat', 'clear', 'cls', 'contact']);
});

test('complete: argument autocompletion completes file operand for cat and ls', () => {
  const core = new TerminalCore();
  const resCat = core.complete('cat sk');
  assert.equal(resCat.completed, 'cat skills.txt');
  assert.deepEqual(resCat.matches, ['skills.txt']);

  const resLs = core.complete('ls pr');
  assert.equal(resLs.completed, 'ls projects');
  assert.deepEqual(resLs.matches, ['projects']);
});

test('Review Focus 4: complete with unknown command leaves buffer untouched and empty matches', () => {
  const core = new TerminalCore();
  const resUnknown = core.complete('unknowncmd');
  assert.equal(resUnknown.completed, 'unknowncmd');
  assert.deepEqual(resUnknown.matches, []);

  const resCatUnknown = core.complete('cat non_existent_file.txt');
  assert.equal(resCatUnknown.completed, 'cat non_existent_file.txt');
  assert.deepEqual(resCatUnknown.matches, []);
});

test('Review Focus 4: complete with empty or whitespace input lists available commands without modifying buffer', () => {
  const core = new TerminalCore();
  const resEmpty = core.complete('');
  assert.equal(resEmpty.completed, '');
  assert.ok(resEmpty.matches.length > 10);
  assert.ok(resEmpty.matches.includes('whoami'));
  assert.ok(resEmpty.matches.includes('ls'));
  assert.ok(resEmpty.matches.includes('cat'));

  const resSpaces = core.complete('   ');
  assert.equal(resSpaces.completed, '   ');
  assert.ok(resSpaces.matches.length > 10);
});

test('complete: multiple argument matches lists file candidates and leaves buffer untouched', () => {
  const core = new TerminalCore();
  const res = core.complete('cat e');
  assert.equal(res.completed, 'cat e');
  assert.deepEqual(res.matches, ['education.txt', 'experience.txt']);
});

test('complete: preserves leading whitespace', () => {
  const core = new TerminalCore();
  const res = core.complete('  who');
  assert.equal(res.completed, '  whoami');
  assert.deepEqual(res.matches, ['whoami']);

  const resArg = core.complete('  cat sk');
  assert.equal(resArg.completed, '  cat skills.txt');
  assert.deepEqual(resArg.matches, ['skills.txt']);
});

test('history: getHistoryItem index access and boundary clamping', () => {
  const core = new TerminalCore();
  core.execute('whoami');
  core.execute('ls');
  core.execute('cat skills.txt');

  assert.equal(core.getHistoryItem(0), 'whoami');
  assert.equal(core.getHistoryItem(1), 'ls');
  assert.equal(core.getHistoryItem(2), 'cat skills.txt');

  // Review Focus 5: Oldest boundary clamp
  assert.equal(core.getHistoryItem(-1), 'whoami');
  assert.equal(core.getHistoryItem(-99), 'whoami');

  // Newest boundary clamp / beyond history
  assert.equal(core.getHistoryItem(3), '');
  assert.equal(core.getHistoryItem(100), '');
});

test('Review Focus 5: History navigation Up/Down boundary behavior and draft preservation', () => {
  const core = new TerminalCore();
  core.execute('whoami');
  core.execute('ls -la');
  core.execute('cat skills.txt');

  const draft = 'echo work in progress';

  // Navigate Up through history
  const up1 = core.historyUp(draft);
  assert.equal(up1, 'cat skills.txt', 'first Up returns newest history item');

  const up2 = core.historyUp();
  assert.equal(up2, 'ls -la', 'second Up returns previous item');

  const up3 = core.historyUp();
  assert.equal(up3, 'whoami', 'third Up returns oldest item');

  // Review Focus 5: Boundary clamp at oldest entry
  const up4 = core.historyUp();
  assert.equal(up4, 'whoami', 'Up past oldest clamps to oldest entry');

  const up5 = core.historyUp();
  assert.equal(up5, 'whoami', 'subsequent Up continues to clamp at oldest entry');

  // Navigate Down back toward draft
  const down1 = core.historyDown();
  assert.equal(down1, 'ls -la', 'first Down moves forward');

  const down2 = core.historyDown();
  assert.equal(down2, 'cat skills.txt', 'second Down returns newest entry');

  // Review Focus 5: Restores typed draft when cycling down past newest
  const down3 = core.historyDown();
  assert.equal(down3, draft, 'Down past newest restores typed uncommitted draft');

  // Clamps at draft
  const down4 = core.historyDown();
  assert.equal(down4, draft, 'subsequent Down stays at draft');
});

test('history navigation with navigateHistory unified method', () => {
  const core = new TerminalCore();
  core.execute('cmd1');
  core.execute('cmd2');

  assert.equal(core.navigateHistory('up', 'draft'), 'cmd2');
  assert.equal(core.navigateHistory('up'), 'cmd1');
  assert.equal(core.navigateHistory('up'), 'cmd1'); // clamped
  assert.equal(core.navigateHistory('down'), 'cmd2');
  assert.equal(core.navigateHistory('down'), 'draft'); // draft restored
});

test('complete: edge cases including non-string input, trailing spaces, and sudo subcommands', () => {
  const core = new TerminalCore();

  // Non-string input
  const resNull = core.complete(null);
  assert.equal(resNull.completed, '');
  assert.ok(resNull.matches.length > 10);

  // Subcommand with sudo
  const resSudo = core.complete('sudo who');
  assert.equal(resSudo.completed, 'sudo whoami');
  assert.deepEqual(resSudo.matches, ['whoami']);

  // Trailing space on cat lists all virtual files
  const resCatSpace = core.complete('cat ');
  assert.equal(resCatSpace.completed, 'cat ');
  assert.ok(resCatSpace.matches.includes('skills.txt'));
  assert.ok(resCatSpace.matches.includes('resume.pdf'));

  // Multi-flag ls completion
  const resLsFlags = core.complete('ls -la sk');
  assert.equal(resLsFlags.completed, 'ls -la skills.txt');
  assert.deepEqual(resLsFlags.matches, ['skills.txt']);
});

test('history: empty history navigation preserves draft', () => {
  const core = new TerminalCore();
  assert.equal(core.getHistoryItem(0), '');
  assert.equal(core.getHistoryItem(-1), '');

  const upRes = core.historyUp('my uncommitted text');
  assert.equal(upRes, 'my uncommitted text');

  const downRes = core.historyDown();
  assert.equal(downRes, 'my uncommitted text');
});

test('history navigation resets after command execution or resetHistoryIndex', () => {
  const core = new TerminalCore();
  core.execute('first');
  core.historyUp('draft1');
  assert.equal(core.getHistoryDraft(), 'draft1');

  core.execute('second');
  assert.equal(core.getHistoryDraft(), '');

  const up = core.historyUp('draft2');
  assert.equal(up, 'second');

  core.resetHistoryIndex();
  assert.equal(core.getHistoryDraft(), '');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioData } from '../public/src/data.js';

test('portfolioData structure and basic fields', () => {
  assert.ok(portfolioData, 'portfolioData must be defined');
  assert.equal(typeof portfolioData, 'object');

  // User details
  assert.ok(portfolioData.user, 'user must be defined');
  assert.equal(portfolioData.user.name, 'Andrew Black');
  assert.ok(portfolioData.user.title.includes('Architect'));
  assert.equal(portfolioData.user.company, 'Bell');
  assert.ok(portfolioData.user.location.includes('Milton'));
  assert.equal(portfolioData.user.email, 'andrew@black.is-a.dev');
  assert.ok(portfolioData.user.github.includes('spoutin'));
  assert.ok(portfolioData.user.linkedin.includes('andrew-black'));

  // Bio
  assert.equal(typeof portfolioData.bio, 'string');
  assert.ok(portfolioData.bio.length > 20);

  // Prompt configuration
  assert.ok(portfolioData.prompt, 'prompt config must be defined');
  assert.equal(portfolioData.prompt.user, 'ablack');
  assert.equal(portfolioData.prompt.host, 'macbook');
  assert.equal(portfolioData.prompt.cwd, '~');
  assert.equal(portfolioData.prompt.branch, 'main');
});

test('portfolioData virtual files', () => {
  const { files } = portfolioData;
  assert.ok(files, 'files must be defined');

  // Required files from brief
  assert.ok(files['resume.pdf'], 'resume.pdf must exist in files');
  assert.equal(files['resume.pdf'].type, 'file');
  assert.equal(files['resume.pdf'].download, 'assets/resume.pdf');

  assert.ok(files['skills.txt'], 'skills.txt must exist in files');
  assert.equal(files['skills.txt'].type, 'file');
  assert.equal(typeof files['skills.txt'].content, 'string');

  assert.ok(files['experience.txt'], 'experience.txt must exist in files');
  assert.equal(files['experience.txt'].type, 'file');
  assert.equal(typeof files['experience.txt'].content, 'string');

  assert.ok(files['contact.txt'], 'contact.txt must exist in files');
  assert.equal(files['contact.txt'].type, 'file');
  assert.equal(typeof files['contact.txt'].content, 'string');

  assert.ok(files['education.txt'], 'education.txt must exist in files');
  assert.equal(files['education.txt'].type, 'file');
  assert.equal(typeof files['education.txt'].content, 'string');

  assert.ok(files['projects'], 'projects directory must exist in files');
  assert.equal(files['projects'].type, 'dir');
});

test('portfolioData projects list', () => {
  const { projects } = portfolioData;
  assert.ok(Array.isArray(projects), 'projects must be an array');
  assert.ok(projects.length >= 5, 'projects should have multiple repositories');

  const names = projects.map(p => p.name);
  assert.ok(names.includes('LAN-Orangutan'), 'projects must include LAN-Orangutan');
  assert.ok(names.includes('spoutin-pki'), 'projects must include spoutin-pki');

  for (const project of projects) {
    assert.equal(typeof project.name, 'string');
    assert.equal(typeof project.description, 'string');
    assert.ok(project.url.startsWith('https://github.com/spoutin/'), `url should be valid GitHub url: ${project.url}`);
  }
});

test('portfolioData experience entries', () => {
  const { experience } = portfolioData;
  assert.ok(Array.isArray(experience), 'experience must be an array');
  assert.ok(experience.length >= 3, 'experience must have multiple Bell roles');

  for (const exp of experience) {
    assert.equal(typeof exp.role, 'string');
    assert.ok(exp.company.startsWith('Bell'));
    assert.equal(typeof exp.period, 'string');
    assert.ok(Array.isArray(exp.highlights));
    assert.ok(exp.highlights.length > 0);
  }

  const roles = experience.map(e => e.role);
  assert.ok(roles.some(r => r.includes('DevOps Engineer') || r.includes('DevOps Team Lead')));
  assert.ok(roles.some(r => r.includes('Senior Manager')));
});

test('portfolioData skills categories', () => {
  const { skills } = portfolioData;
  assert.ok(skills && typeof skills === 'object', 'skills must be an object');

  const categories = Object.keys(skills);
  assert.ok(categories.length >= 4, 'skills should have multiple categories');

  for (const [cat, skillList] of Object.entries(skills)) {
    assert.ok(Array.isArray(skillList), `category ${cat} must be an array`);
    assert.ok(skillList.length > 0, `category ${cat} must not be empty`);
  }

  // Check some core expected skills across categories
  const allSkills = Object.values(skills).flat();
  assert.ok(allSkills.includes('Kubernetes') || allSkills.includes('OpenShift'));
  assert.ok(allSkills.includes('Docker'));
  assert.ok(allSkills.includes('Go') || allSkills.includes('Golang'));
  assert.ok(allSkills.includes('Python'));
  assert.ok(allSkills.includes('HashiCorp Vault') || allSkills.includes('Vault'));
});

test('portfolioData education entries', () => {
  const { education } = portfolioData;
  assert.ok(Array.isArray(education), 'education must be an array');
  assert.ok(education.length >= 2, 'education should have RCC College entries');

  for (const edu of education) {
    assert.equal(typeof edu.institution, 'string');
    assert.equal(typeof edu.period, 'string');
    assert.equal(typeof edu.credential, 'string');
  }

  assert.ok(education.some(e => e.institution.includes('RCC College of Technology')));
});

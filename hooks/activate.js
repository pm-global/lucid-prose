#!/usr/bin/env node
// SessionStart hook. Prints SKILL.md so the rules apply from the first reply
// instead of waiting for a description match.
//
// On the first run it also prints a one-time notice naming the behavior and how
// to stop it, then writes a flag file so later sessions stay quiet.

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

// A closed stdout is normal when the caller stops reading. Exit quietly rather
// than crashing the session start.
process.stdout.on('error', (err) => {
  if (err.code === 'EPIPE') process.exit(0);
  throw err;
});

const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const flagPath = path.join(claudeDir, 'lucid-prose-notice');

const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');

// The skill sits at the plugin root in the flat layout and under skills/ when
// packaged as a plugin. Try both so one file serves both installs.
const skillCandidates = [
  path.join(pluginRoot, 'SKILL.md'),
  path.join(pluginRoot, 'skills', 'lucid-prose', 'SKILL.md'),
];

function readSkill() {
  for (const candidate of skillCandidates) {
    try {
      return fs.readFileSync(candidate, 'utf8');
    } catch (err) {
      if (err.code !== 'ENOENT') {
        process.stderr.write(`lucid-prose: cannot read ${candidate}: ${err.message}\n`);
      }
    }
  }
  return null;
}

function isFirstRun() {
  try {
    fs.accessSync(flagPath);
    return false;
  } catch {
    return true;
  }
}

function writeFlag() {
  // A failed write costs one repeated notice, so a failure here is not fatal.
  try {
    fs.mkdirSync(claudeDir, { recursive: true });
    fs.writeFileSync(flagPath, new Date().toISOString(), 'utf8');
  } catch {
    // Leave the flag unwritten and continue.
  }
}

const skill = readSkill();

if (skill === null) {
  process.stderr.write('lucid-prose: SKILL.md not found, rules not loaded\n');
  process.exit(0);
}

if (isFirstRun()) {
  process.stdout.write(
    'lucid-prose is active. Its writing rules load at the start of every session.\n' +
    'To stop that, disable the lucid-prose plugin. The skill still works on demand.\n\n'
  );
  writeFlag();
}

process.stdout.write(
  'LUCID-PROSE ACTIVE. The rules below govern every word you write this session: ' +
  'chat replies, documents, commit messages, code comments, issue and pull request text. ' +
  'They hold however long the session runs and need no re-invoking.\n\n' +
  skill + '\n'
);

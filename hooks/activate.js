#!/usr/bin/env node
// SessionStart hook. Sends SKILL.md to the model so the rules apply from the
// first reply instead of waiting for a description match.
//
// Claude Code hands a SessionStart hook's plain stdout to the model and shows
// the user none of it, so the output is one JSON object with two slots.
// additionalContext carries the rules to the model, and systemMessage carries
// the first-run greeting to the user's transcript.
//
// After the greeting the hook writes a flag file, so later sessions stay quiet.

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

// Claude Code creates CLAUDE_PLUGIN_DATA on first reference and deletes it when
// the user uninstalls the plugin, so a reinstall greets the user again. The
// fallback covers a run outside a plugin install.
const dataDir = process.env.CLAUDE_PLUGIN_DATA ||
  path.join(claudeDir, 'plugins', 'data', 'lucid-prose');
const flagPath = path.join(dataDir, 'first-run');

const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');
const skillPath = path.join(pluginRoot, 'skills', 'lucid-prose', 'SKILL.md');

function readSkill() {
  try {
    return fs.readFileSync(skillPath, 'utf8');
  } catch (err) {
    process.stderr.write(`lucid-prose: cannot read ${skillPath}: ${err.message}\n`);
    return null;
  }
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
  // A failed write costs one repeated greeting, so a failure here is not fatal.
  try {
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(flagPath, new Date().toISOString(), 'utf8');
  } catch {
    // Leave the flag unwritten and continue.
  }
}

const skill = readSkill();

if (skill === null) {
  process.exit(0);
}

const output = {
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext:
      'LUCID-PROSE ACTIVE. The rules below govern every word you write this session: ' +
      'chat replies, documents, commit messages, code comments, issue and pull request text. ' +
      'They hold however long the session runs and need no re-invoking.\n\n' +
      skill + '\n',
  },
};

if (isFirstRun()) {
  output.systemMessage =
    'lucid-prose is active. Its writing rules load at the start of every session. ' +
    'To stop that, disable the lucid-prose plugin. The skill still works on demand.';
  writeFlag();
}

process.stdout.write(JSON.stringify(output));

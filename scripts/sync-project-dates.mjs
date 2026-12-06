#!/usr/bin/env node
/**
 * Synchronize `lastUpdated` (YYYY-MM-DD) in every `src/content/projects/<slug>/project.json`.
 *
 * Date resolution per project directory:
 * 1. If the directory has meaningful uncommitted/untracked changes in git (ignoring
 *    `lastUpdated`-only edits to `project.json`), use today's local date (YYYY-MM-DD).
 * 2. Otherwise use the latest git commit date (`git log -1 --format=%cs`) for that folder,
 *    falling back to the newest file mtime in the folder if untracked/outside git.
 * 3. For parent nodes in `src/content/catalog.json` (`suite` and `module`), roll up
 *    `max(ownDate, ...childrenDates)` so updating a submodule updates its parent.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROJECTS_DIR = path.join(ROOT, 'src', 'content', 'projects');
const CATALOG_PATH = path.join(ROOT, 'src', 'content', 'catalog.json');

function formatLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const TODAY = formatLocalDate();

function git(args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function stripLastUpdated(jsonText) {
  const obj = JSON.parse(jsonText);
  delete obj.lastUpdated;
  return JSON.stringify(obj);
}

function hasMeaningfulChanges(slug) {
  const relDir = `src/content/projects/${slug}`;
  const status = git(['status', '--porcelain', '--', relDir]);
  if (!status) return false;

  const lines = status.split('\n').filter(Boolean);
  for (const line of lines) {
    const filePath = line.slice(3).trim();
    if (!filePath.endsWith('/project.json')) {
      return true;
    }
    const headJson = git(['show', `HEAD:${relDir}/project.json`]);
    if (!headJson) {
      return true;
    }
    try {
      const workingJson = fs.readFileSync(path.join(PROJECTS_DIR, slug, 'project.json'), 'utf8');
      if (stripLastUpdated(headJson) !== stripLastUpdated(workingJson)) {
        return true;
      }
    } catch {
      return true;
    }
  }
  return false;
}

function getOwnDate(slug) {
  const relDir = `src/content/projects/${slug}`;
  const absDir = path.join(PROJECTS_DIR, slug);

  if (hasMeaningfulChanges(slug)) {
    return TODAY;
  }

  const commitDate = git(['log', '-1', '--format=%cs', '--', relDir]);
  if (/^\d{4}-\d{2}-\d{2}$/.test(commitDate)) {
    return commitDate;
  }

  let maxMs = 0;
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const stat = fs.statSync(path.join(absDir, entry.name));
    if (stat.mtimeMs > maxMs) maxMs = stat.mtimeMs;
  }
  return maxMs > 0 ? formatLocalDate(new Date(maxMs)) : TODAY;
}

function maxDate(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a >= b ? a : b;
}

function collectCatalogRollups(ownDates) {
  const effectiveDates = new Map(ownDates);
  if (!fs.existsSync(CATALOG_PATH)) return effectiveDates;

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const workGrid = Array.isArray(catalog.workGrid) ? catalog.workGrid : [];

  function resolveGroups(groups) {
    let latest = '';
    for (const grp of groups || []) {
      for (const item of grp.items || []) {
        if (item.inline) continue;
        const childLatest = resolveGroups(item.children);
        const selfOwn = effectiveDates.get(item.slug) || '';
        const combined = maxDate(selfOwn, childLatest);
        if (combined) effectiveDates.set(item.slug, combined);
        latest = maxDate(latest, combined);
      }
    }
    return latest;
  }

  for (const top of workGrid) {
    const childLatest = resolveGroups(top.children);
    const selfOwn = effectiveDates.get(top.slug) || '';
    const combined = maxDate(selfOwn, childLatest);
    if (combined) effectiveDates.set(top.slug, combined);
  }

  return effectiveDates;
}

function upsertLastUpdatedRaw(rawText, dateStr) {
  const parsed = JSON.parse(rawText);
  if (parsed.lastUpdated === dateStr) return null;

  // Replace existing `"lastUpdated": "..."` in place
  const existingRe = /^([ \t]*"lastUpdated"\s*:\s*)"[^"]*"(,?)$/m;
  if (existingRe.test(rawText)) {
    return rawText.replace(existingRe, `$1"${dateStr}"$2`);
  }

  // Insert cleanly after `"timeline"`, `"role"`, or `"title"` preserving indentation
  for (const anchor of ['timeline', 'role', 'title']) {
    const anchorRe = new RegExp(`^([ \\t]*)"${anchor}"\\s*:.*$`, 'm');
    const match = anchorRe.exec(rawText);
    if (match) {
      const indent = match[1];
      const lineEnd = match.index + match[0].length;
      const lineText = match[0].trimEnd();
      const needsComma = !lineText.endsWith(',');
      const prefix = rawText.slice(0, lineEnd) + (needsComma ? ',' : '');
      const suffix = rawText.slice(lineEnd);
      return `${prefix}\n${indent}"lastUpdated": "${dateStr}",${suffix}`;
    }
  }

  // Fallback: insert at top of object
  return rawText.replace(/^\{\s*\n([ \t]*)/, `{\n$1"lastUpdated": "${dateStr}",\n$1`);
}

function main() {
  if (!fs.existsSync(PROJECTS_DIR)) {
    console.error('Projects directory not found:', PROJECTS_DIR);
    process.exit(1);
  }

  const slugs = fs
    .readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(PROJECTS_DIR, d.name, 'project.json')))
    .map((d) => d.name)
    .sort();

  const ownDates = new Map();
  for (const slug of slugs) {
    ownDates.set(slug, getOwnDate(slug));
  }

  const effectiveDates = collectCatalogRollups(ownDates);
  let updatedCount = 0;

  for (const slug of slugs) {
    const jsonPath = path.join(PROJECTS_DIR, slug, 'project.json');
    const raw = fs.readFileSync(jsonPath, 'utf8');
    const targetDate = effectiveDates.get(slug) || TODAY;
    const nextRaw = upsertLastUpdatedRaw(raw, targetDate);
    if (nextRaw !== null) {
      fs.writeFileSync(jsonPath, nextRaw, 'utf8');
      updatedCount++;
    }
  }

  console.log(`Synced lastUpdated across ${slugs.length} projects (${updatedCount} updated).`);
}

main();

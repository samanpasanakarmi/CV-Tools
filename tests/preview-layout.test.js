import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('completion and live preview share the right-hand workspace column', () => {
  const html = read('index.html');
  // The explicit layout has a sidebar, editor and preview as separate panes.
  assert.match(html, /<\/aside>\s*<section id="editor-pane"[^>]*>/);
  assert.match(html, /<\/section>\s*<main id="preview-pane"[^>]*>/);
  const pane = html.match(/<main id="preview-pane"[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(pane, 'Preview pane exists');
  const completion = pane.match(/<section id="cv-completion"[^>]*>[\s\S]*?<\/section>/);
  assert.ok(completion, 'Completion is inside the preview pane');
  assert.match(completion[0], /class="cv-completion no-print" hidden/);
  const toolbar = pane.indexOf('class="preview-toolbar no-print"');
  const preview = pane.indexOf('id="preview" class="preview-stage"');
  assert.ok(toolbar > completion.index && preview > toolbar);
  for (const id of ['cv-completion', 'cv-progress', 'cv-percent', 'cv-progress-message', 'preview']) {
    assert.equal(html.split('id="' + id + '"').length - 1, 1, id + ' is unique');
  }
});

test('preview retains narrow-screen stacking and print-only document layout', () => {
  const css = read('styles/resume.css');
  const layout = read('styles/modern-workspace.css');
  assert.match(layout, /grid-template-areas: "sidebar editor preview"/);
  assert.match(layout, /@media screen and \(max-width: 760px\)/);
  assert.match(layout, /\[data-view="edit"\] \.preview-pane \{ display: none; \}/);
  assert.match(layout, /@media print[\s\S]*?\.preview-stage \{ width: 100% !important; \}/);
  assert.match(css, /@media print\s*\{[\s\S]*?\.no-print\s*\{\s*display:none!important/);
  assert.match(css, /\.app-shell,\.preview-pane,\.preview-stage\s*\{\s*display:block!important/);
  assert.match(read('styles/editor-feedback.css'), /\.cv-completion\s*\{[^}]*max-width:\s*880px;[^}]*margin:\s*0 auto 16px;/);
});

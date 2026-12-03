// Presentation-only settings. No CV data or network requests are changed.
import { el } from './dom.js';
import { state } from '../state.js';

let previousScreen = '';

function selectView(view) {
  el('workspace').dataset.view = view;
  el('view-edit').setAttribute('aria-pressed', String(view === 'edit'));
  el('view-preview').setAttribute('aria-pressed', String(view === 'preview'));
}

function selectMode(mode) {
  el('variant-panel').dataset.mode = mode;
  for (const name of ['content', 'design']) {
    const button = el('mode-' + name);
    button.className = 'btn' + (name === mode ? ' btn-primary' : '');
    button.setAttribute('aria-pressed', String(name === mode));
  }
}

function selectSidebar(collapsed) {
  el('workspace').dataset.sidebar = collapsed ? 'collapsed' : 'expanded';
  const button = el('toggle-sidebar');
  button.setAttribute('aria-expanded', String(!collapsed));
  button.setAttribute('aria-label', collapsed ? 'Expand navigation' : 'Collapse navigation');
}

function selectPreviewSize(value) {
  const size = ['100', '85', '70'].includes(value) ? value : '100';
  el('preview-size').value = size;
  el('preview').dataset.size = size;
}

// Reset the editor view when changing screens, not during editing or autosave.
export function syncWorkspaceLayout(screen, withPreview) {
  el('workspace-view-controls').hidden = !withPreview;
  el('cv-editor-modes').hidden = screen !== 'editor';
  el('preview-save-status').hidden = !['profile', 'editor'].includes(screen);
  if (screen !== previousScreen) {
    previousScreen = screen;
    selectView('edit');
    selectMode('content');
    el('editor-pane').scrollTop = 0;
    el('preview-pane').scrollTop = 0;
    window.scrollTo?.(0, 0);
  }
}

// Clear display preferences when ending a private session.
export function resetWorkspaceLayout() {
  previousScreen = '';
  selectSidebar(false);
  selectView('edit');
  selectMode('content');
  selectPreviewSize('100');
  el('workspace-view-controls').hidden = true;
  el('cv-editor-modes').hidden = true;
  el('preview-save-status').hidden = true;
}

export function registerWorkspaceLayout() {
  resetWorkspaceLayout();
  el('toggle-sidebar').addEventListener('click', () => {
    if (state.busy) return;
    selectSidebar(el('workspace').dataset.sidebar !== 'collapsed');
  });
  el('view-edit').addEventListener('click', () => {
    if (!state.busy) {
      selectView('edit');
      if (window.matchMedia?.('(max-width: 1099px)').matches) window.scrollTo?.(0, 0);
    }
  });
  el('view-preview').addEventListener('click', () => {
    if (!state.busy) {
      selectView('preview');
      if (window.matchMedia?.('(max-width: 1099px)').matches) window.scrollTo?.(0, 0);
    }
  });
  el('mode-content').addEventListener('click', () => {
    if (!state.busy) selectMode('content');
  });
  el('mode-design').addEventListener('click', () => {
    if (!state.busy) selectMode('design');
  });
  el('preview-size').addEventListener('change', event => {
    if (!state.busy) selectPreviewSize(event.target.value);
  });
}

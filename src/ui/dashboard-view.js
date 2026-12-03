
import { escapeHtml as esc } from '../model.js';
import { el } from './dom.js';

// Main dashboard and saved CV overview.
export function renderDashboard(master, variants) {
  const name = master.profile.name?.trim().split(/\s+/)[0] || '';
  const total = variants.length;
  const targeted = variants.filter(cv => cv.target_role?.trim()).length;
  const companies = new Set(
    variants.map(cv => cv.company?.trim()).filter(Boolean)
  ).size;

  let html = `
    <section class="simple-dashboard">

      <div class="dashboard-welcome">
        <div class="dashboard-welcome-content">
          <span class="dashboard-label">YOUR WORKSPACE</span>
          <h2>${name ? `Welcome back, ${esc(name)}!` : 'Welcome to CV Studio!'}</h2>
          <p>
            Your next opportunity starts here.
            Create, manage and customise your CVs in one place.
          </p>
          <button data-action="new" class="dashboard-create" type="button">
            <span aria-hidden="true">＋</span>
            Create a new CV
          </button>
        </div>
        <div class="dashboard-decoration" aria-hidden="true">
          <span class="dashboard-decoration-icon">CV</span>
        </div>
      </div>

      <div class="dashboard-section-heading">
        <div>
          <span class="dashboard-label">AT A GLANCE</span>
          <h3>Your activity</h3>
        </div>
      </div>

      <div class="dashboard-stats">
        <article class="dashboard-stat">
          <div class="dashboard-stat-icon purple">▤</div>
          <strong>${total}</strong>
          <span>Saved CVs</span>
        </article>

        <article class="dashboard-stat">
          <div class="dashboard-stat-icon blue">◎</div>
          <strong>${targeted}</strong>
          <span>Targeted roles</span>
        </article>

        <article class="dashboard-stat">
          <div class="dashboard-stat-icon green">⌂</div>
          <strong>${companies}</strong>
          <span>Companies</span>
        </article>
      </div>

      <div class="dashboard-section-heading dashboard-recent-heading">
        <div>
          <span class="dashboard-label">YOUR DOCUMENTS</span>
          <h3>Recent CVs</h3>
        </div>
        <button data-action="go-cvs" class="dashboard-text-button" type="button">
          View all CVs →
        </button>
      </div>

      <div class="dashboard-recent-list">
  `;

  if (total) {
    for (const cv of variants.slice(0, 3)) {
      const details = [cv.target_role, cv.company]
        .filter(Boolean)
        .map(esc);

      html += `
        <article class="dashboard-cv-card">
          <div class="dashboard-cv-icon" aria-hidden="true">CV<span class="mini-document-lines"></span></div>

          <div class="dashboard-cv-info">
            <strong>${esc(cv.title || 'Untitled CV')}</strong>
            <span>${details.join(' · ') || 'No target selected yet'}</span>
          </div>

          <button
            class="dashboard-edit-button"
            data-action="open"
            data-id="${esc(cv.id)}"
            type="button">
            Edit CV →
          </button>
        </article>
      `;
    }
  } else {
    html += `
      <div class="dashboard-empty">
        <div class="dashboard-empty-icon" aria-hidden="true">＋</div>
        <h3>Your CV collection starts here</h3>
        <p>You haven't created any CVs yet. Start with your saved profile and build your first professional CV.</p>
        <button data-action="new" class="dashboard-create dashboard-empty-button" type="button">
          Create your first CV
        </button>
      </div>
    `;
  }

  html += `
      </div>

      <section class="dashboard-tip">
        <div class="dashboard-tip-icon" aria-hidden="true">✦</div>
        <div>
          <strong>A little tip for your next application</strong>
          <p>Tailor each CV to the job you're applying for. Highlight the experience and skills most relevant to that role.</p>
        </div>
      </section>

      <div class="dashboard-footer-actions">
        <button data-action="go-profile" type="button">
          Manage my profile →
        </button>
      </div>

    </section>
  `;

  el('dashboard-panel').innerHTML = html;
}

// Saved CV list.
export function renderVariants(variants) {
  let html = `<p class="tip">Your personal details come from My Profile. Create a separate CV for each company and role, choosing only the experience and skills relevant to that application.</p><div class="actions"><button data-action="new" class="btn btn-primary" type="button">+ New CV</button></div>`;

  if (!variants.length) {
    html += '<p class="empty-section">No CVs yet. Save your profile, then create your first CV.</p>';
  }

  for (const cv of variants) {
    html += `
      <div class="cv-list-item">
        <div>
          <strong>${esc(cv.title)}</strong>
          <small>${esc([cv.target_role, cv.company].filter(Boolean).join(' · ') || 'No target selected')}</small>
        </div>
        <div class="actions">
          <button class="btn btn-small" data-action="open" data-id="${esc(cv.id)}" type="button">Edit</button>
          <button class="btn btn-small" data-action="duplicate" data-id="${esc(cv.id)}" type="button">Duplicate</button>
          <button class="btn btn-small remove" data-action="delete" data-id="${esc(cv.id)}" type="button">Delete</button>
        </div>
      </div>
    `;
  }

  el('cvs-panel').innerHTML = html;
}

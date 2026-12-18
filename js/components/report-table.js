/*
  +----------------------------------------------------------------------------+
  | Airgead Investment Calculator                                              |
  | Purpose: report-table.js Provides the single reusable yearly               |
  |          balance/interest report-table structure for both required result  |
  |          scenarios.                                                        |
  | Author: Alysha Pursley                                                     |
  | Copyright (c) 2026 Alysha Pursley.                                         |
  +----------------------------------------------------------------------------+
*/

/**
 * Replaces report placeholders with table markup, retaining data-body-id
 * as the table body ID used by the Results page to populate yearly rows.
 * @returns {void}
 */
export function renderReportTables() {
  document.querySelectorAll('[data-report-table]').forEach(container => {
    if (!(container instanceof HTMLElement)) return;
    const article = document.createElement('article');
    const panel = document.createElement('div');
    const heading = document.createElement('h2');
    const scroll = document.createElement('div');
    const table = document.createElement('table');
    const head = document.createElement('thead');
    const headRow = document.createElement('tr');
    const body = document.createElement('tbody');

    article.className = 'card table-card';
    panel.className = 'panel';
    scroll.className = 'table-scroll';
    heading.className = 'card-heading';
    heading.textContent = container.dataset.title;
    heading.id = `${container.dataset.bodyId}-heading`;
    body.id = container.dataset.bodyId;
    table.setAttribute('aria-labelledby', heading.id);
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-labelledby', heading.id);
    scroll.tabIndex = 0;

    ['Year', 'Year End Balance', 'Year End Earned Interest']
      .forEach(label => {
        const cell = document.createElement('th');
        cell.scope = 'col';
        cell.textContent = label;
        headRow.append(cell);
      });

    head.append(headRow);
    table.append(head, body);
    panel.append(heading);
    scroll.append(table);
    article.append(panel, scroll);
    container.replaceWith(article);
  });
}

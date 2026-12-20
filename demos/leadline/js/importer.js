// CSV import (paste or upload, with column mapping and preview) and CSV export.
import * as store from './store.js';
import { parseCSV, guessMapping, rowsToLeads, leadsToCSV, IMPORT_FIELDS, STATUS_BY_ID, isoDate, fmtMoney } from './logic.js';
import { openOverlay, toast, esc, icon, options, download } from './ui.js';

const SAMPLE = `Full Name,Email Address,Phone,Company,Lead Source,Deal Value,Tags
Nora Castellanos,nora@castellanosdesign.example.com,(415) 555-0142,"Castellanos Design, LLC",Referral,"$4,500",hot; local
Idris Whitcombe,idris@whitcombeclinic.example.com,(312) 555-0177,Whitcombe Clinic,Website,2800,
Pilar Okonkwo,pilar@okonkwoevents.example.com,(646) 555-0119,Okonkwo Events,LinkedIn,7200,retainer
,missing-name@example.com,,Unknown Co,Website,900,
Soren Achterberg,soren@achterbergauto.example.com,(503) 555-0163,Achterberg Auto,Google Ads,1500,seasonal
Tamsin Yeo,tamsin@yeoarchitects.example.com,(720) 555-0188,Yeo Architects,Event,12k,multi-location`;

export function exportLeads(leads, label = 'leads') {
  if (!leads.length) return toast('Nothing to export.');
  download(`leadline-${label}-${isoDate(Date.now())}.csv`, leadsToCSV(leads));
  toast(`Exported ${leads.length} lead${leads.length === 1 ? '' : 's'} to CSV.`);
}

export function openImport() {
  let text = '';
  let rows = [];
  let mapping = [];
  openOverlay({
    kind: 'modal',
    wide: true,
    title: 'Import leads from CSV',
    content: '',
    footer: ' ',
    onMount(box, close) {
      const body = box.querySelector('.overlay__body');
      const foot = box.querySelector('.overlay__foot');

      const step1 = (error = '') => {
        body.innerHTML = `<p class="muted">Paste CSV text or upload a .csv file. The first row should contain column names.</p>
          <div class="import-actions">
            <label class="btn btn--file">${icon('upload')}Upload file<input type="file" accept=".csv,.txt,text/csv,text/plain" class="sr-only"></label>
            <button type="button" class="btn" data-sample>Use sample data</button>
          </div>
          <label class="sr-only" for="csv-text">CSV text</label>
          <textarea id="csv-text" data-autofocus class="mono" rows="10" spellcheck="false" placeholder="Name,Email,Company,Source&#10;Jordan Avery,jordan@example.com,Avery Co,Referral">${esc(text)}</textarea>
          <p class="field__msg is-error" role="alert">${esc(error)}</p>`;
        foot.innerHTML = `<button type="button" class="btn" data-close>Cancel</button><button type="button" class="btn btn--primary" data-next>Continue</button>`;
        const ta = body.querySelector('textarea');
        ta.addEventListener('input', () => (text = ta.value));
        body.querySelector('[data-sample]').addEventListener('click', () => {
          ta.value = text = SAMPLE;
          ta.focus();
        });
        body.querySelector('input[type=file]').addEventListener('change', (e) => {
          const f = e.target.files[0];
          if (!f) return;
          if (f.size > 2e6) return step1('That file is over 2 MB. Try a smaller export.');
          const fr = new FileReader();
          fr.onload = () => {
            text = String(fr.result);
            next();
          };
          fr.onerror = () => step1('Could not read that file.');
          fr.readAsText(f);
        });
        foot.querySelector('[data-next]').addEventListener('click', next);
      };

      const next = () => {
        const all = parseCSV(text);
        if (all.length < 2) return step1(all.length ? 'Only a header row was found. Add at least one data row.' : 'Paste some CSV text or upload a file first.');
        rows = all;
        mapping = guessMapping(all[0]);
        step2();
      };

      const step2 = () => {
        const headers = rows[0];
        const data = rows.slice(1);
        body.innerHTML = `<p class="muted">Match each column in your file to a Leadline field. Columns set to "Don't import" are ignored.</p>
          <div class="map-grid" role="group" aria-label="Column mapping">
            ${headers.map((h, i) => `<div class="map-row">
              <label for="map-${i}"><b>${esc(h || `Column ${i + 1}`)}</b><span class="muted">${esc(data[0][i] || 'empty')}</span></label>
              <select id="map-${i}" data-col="${i}">${options(IMPORT_FIELDS, mapping[i], "Don't import")}</select>
            </div>`).join('')}
          </div>
          <div class="import-preview" aria-live="polite"></div>`;
        foot.innerHTML = `<button type="button" class="btn" data-back>Back</button><button type="button" class="btn btn--primary" data-import></button>`;
        const preview = () => {
          const hasName = mapping.includes('name') || mapping.includes('firstName') || mapping.includes('lastName');
          const { leads, skipped } = rowsToLeads(data, mapping);
          const btn = foot.querySelector('[data-import]');
          btn.textContent = leads.length ? `Import ${leads.length} lead${leads.length === 1 ? '' : 's'}` : 'Nothing to import';
          btn.disabled = !leads.length;
          body.querySelector('.import-preview').innerHTML = !hasName
            ? `<p class="callout callout--warn">Map a column to <b>Full name</b> (or first and last name) to continue.</p>`
            : `<p class="import-summary"><b>${leads.length}</b> ready to import${skipped.length ? ` · <span class="warn-text">${skipped.length} skipped</span> <span class="muted">(${esc(skipped.slice(0, 3).map((s) => `row ${s.row}: ${s.reason.toLowerCase()}`).join('; '))}${skipped.length > 3 ? '…' : ''})</span>` : ''}</p>
              <div class="table-scroll"><table class="mini-table"><caption class="sr-only">Preview of the first rows</caption><thead><tr><th>Name</th><th>Email</th><th>Company</th><th>Status</th><th>Source</th><th class="num">Value</th><th>Tags</th></tr></thead><tbody>
              ${leads.slice(0, 5).map((l) => `<tr><td>${esc(l.name)}</td><td>${esc(l.email || '–')}</td><td>${esc(l.company || '–')}</td><td>${esc(STATUS_BY_ID[l.status].label)}</td><td>${esc(l.source)}</td><td class="num">${l.value ? fmtMoney(l.value) : '–'}</td><td>${esc(l.tags.join(', ') || '–')}</td></tr>`).join('')}
              </tbody></table></div>${leads.length > 5 ? `<p class="muted small">Showing 5 of ${leads.length}.</p>` : ''}`;
        };
        body.querySelector('.map-grid').addEventListener('change', (e) => {
          const sel = e.target.closest('select');
          if (!sel) return;
          const col = +sel.dataset.col;
          // A field can only be mapped once: clear it from any other column.
          if (sel.value) mapping.forEach((f, i) => {
            if (i !== col && f === sel.value) {
              mapping[i] = '';
              body.querySelector(`#map-${i}`).value = '';
            }
          });
          mapping[col] = sel.value;
          preview();
        });
        foot.querySelector('[data-back]').addEventListener('click', () => step1());
        foot.querySelector('[data-import]').addEventListener('click', () => {
          const { leads } = rowsToLeads(data, mapping, { owner: store.get().settings.me });
          if (!leads.length) return;
          const undo = store.importLeads(leads);
          close();
          toast(`Imported ${leads.length} lead${leads.length === 1 ? '' : 's'}.`, { action: { label: 'Undo', fn: () => { undo(); toast('Import undone.'); } } });
        });
        preview();
        body.querySelector('select')?.focus();
      };

      step1();
    },
  });
}

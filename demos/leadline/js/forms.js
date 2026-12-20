// Side-panel forms for leads, deals and tasks.
import * as store from './store.js';
import { STATUSES, validateLead } from './logic.js';
import { openOverlay, field, selectField, showErrors, formData, toast, esc } from './ui.js';
import { go } from './router.js';

const leadOptions = (s) => [...s.leads].sort((a, b) => a.name.localeCompare(b.name)).map((l) => ({ id: l.id, label: l.company ? `${l.name} (${l.company})` : l.name }));
const footer = (formId, label) => `<button type="button" class="btn" data-close>Cancel</button><button type="submit" class="btn btn--primary" form="${formId}">${esc(label)}</button>`;

export function openLeadForm(lead) {
  const s = store.get();
  const v = lead || { status: 'new', source: s.settings.sources[0], owner: s.settings.me, tags: [] };
  openOverlay({
    title: lead ? 'Edit lead' : 'Add lead',
    content: `<form id="lead-form" class="form" novalidate>
      ${field({ name: 'name', label: 'Full name', value: v.name, required: true, placeholder: 'Jordan Avery', attrs: 'autocomplete="off" maxlength="80"' })}
      ${field({ name: 'email', label: 'Email', type: 'email', value: v.email, required: true, placeholder: 'jordan@example.com', attrs: 'autocomplete="off" maxlength="120"' })}
      ${field({ name: 'phone', label: 'Phone', type: 'tel', value: v.phone, placeholder: '(415) 555-0123', half: true, attrs: 'autocomplete="off" maxlength="30"' })}
      ${field({ name: 'company', label: 'Company', value: v.company, half: true, attrs: 'autocomplete="off" maxlength="80"' })}
      ${field({ name: 'title', label: 'Job title', value: v.title, attrs: 'autocomplete="off" maxlength="80"' })}
      ${selectField({ name: 'status', label: 'Status', list: STATUSES, value: v.status, half: true })}
      ${selectField({ name: 'source', label: 'Source', list: s.settings.sources, value: v.source, half: true })}
      ${selectField({ name: 'owner', label: 'Owner', list: s.settings.owners, value: v.owner, half: true })}
      ${field({ name: 'value', label: 'Est. value (USD)', value: v.value || '', placeholder: '0', half: true, attrs: 'inputmode="numeric" autocomplete="off"' })}
      ${field({ name: 'tags', label: 'Tags', value: (v.tags || []).join(', '), hint: 'Separate tags with commas.', attrs: 'autocomplete="off"' })}
    </form>`,
    footer: footer('lead-form', lead ? 'Save changes' : 'Add lead'),
    onMount(box, close) {
      const form = box.querySelector('form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = formData(form);
        d.value = String(d.value).replace(/[$,\s]/g, '');
        const errors = validateLead(d);
        const email = d.email.trim().toLowerCase();
        if (!errors.email && store.get().leads.some((l) => l.email === email && l.id !== lead?.id)) errors.email = 'Another lead already uses this email.';
        if (!showErrors(form, errors)) return;
        if (lead) {
          store.updateLead(lead.id, d);
          close();
          toast('Lead updated.');
        } else {
          const l = store.addLead(d);
          close();
          toast(`${l.name} added.`, { action: { label: 'Open', fn: () => go(`leads/${l.id}`) } });
        }
      });
    },
  });
}

export function openDealForm(deal, defaults = {}) {
  const s = store.get();
  const v = deal || { stageId: s.settings.stages[0].id, owner: s.settings.me, leadId: '', ...defaults };
  openOverlay({
    title: deal ? 'Edit deal' : 'New deal',
    content: `<form id="deal-form" class="form" novalidate>
      ${field({ name: 'title', label: 'Deal name', value: v.title, required: true, placeholder: 'Website redesign', attrs: 'autocomplete="off" maxlength="80"' })}
      ${selectField({ name: 'leadId', label: 'Lead', list: leadOptions(s), value: v.leadId, placeholder: 'No linked lead' })}
      ${field({ name: 'value', label: 'Value (USD)', value: v.value ?? '', required: true, placeholder: '2500', half: true, attrs: 'inputmode="numeric" autocomplete="off"' })}
      ${selectField({ name: 'stageId', label: 'Stage', list: s.settings.stages, value: v.stageId, half: true })}
      ${selectField({ name: 'owner', label: 'Owner', list: s.settings.owners, value: v.owner, half: true })}
      ${field({ name: 'expectedClose', label: 'Expected close', type: 'date', value: v.expectedClose || '', half: true })}
    </form>`,
    footer: footer('deal-form', deal ? 'Save changes' : 'Create deal'),
    onMount(box, close) {
      const form = box.querySelector('form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = formData(form);
        d.value = String(d.value).replace(/[$,\s]/g, '');
        const errors = {};
        if (!d.title.trim()) errors.title = 'Give the deal a name.';
        if (d.value === '' || isNaN(Number(d.value)) || Number(d.value) < 0) errors.value = 'Enter the deal value as a number.';
        if (!showErrors(form, errors)) return;
        if (deal) store.updateDeal(deal.id, d);
        else store.addDeal(d);
        close();
        toast(deal ? 'Deal updated.' : 'Deal created.');
      });
    },
  });
}

export function openTaskForm(task, defaults = {}) {
  const s = store.get();
  const v = task || { leadId: '', due: '', ...defaults };
  openOverlay({
    title: task ? 'Edit task' : 'New task',
    content: `<form id="task-form" class="form" novalidate>
      ${field({ name: 'title', label: 'Task', value: v.title, required: true, placeholder: 'Follow up on proposal', attrs: 'autocomplete="off" maxlength="120"' })}
      ${field({ name: 'due', label: 'Due date', type: 'date', value: v.due || '', half: true })}
      ${selectField({ name: 'leadId', label: 'Related lead', list: leadOptions(s), value: v.leadId, placeholder: 'None', half: true })}
    </form>`,
    footer: footer('task-form', task ? 'Save changes' : 'Add task'),
    onMount(box, close) {
      const form = box.querySelector('form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = formData(form);
        if (!showErrors(form, d.title.trim() ? {} : { title: 'Describe the task.' })) return;
        if (task) store.updateTask(task.id, d);
        else store.addTask(d);
        close();
        toast(task ? 'Task updated.' : 'Task added.');
      });
    },
  });
}

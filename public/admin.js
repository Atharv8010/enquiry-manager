const API_URL = 'api.php';
const STATUSES = ['New', 'Contacted', 'Closed'];
const SEARCH_DELAY_MS = 300;

const $ = id => document.getElementById(id);
const searchInput  = $('q');
const statusFilter = $('filter');
const listEl       = $('list');
const noteEl       = $('note');

let latestRequest = 0;
let searchTimer;

// textContent keeps user text from running as HTML
function el(tag, text = '', parent = null) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent?.append(node);
  return node;
}

function showMessage(text) {
  noteEl.textContent = text;
}

// GET without data, POST (JSON) with data
async function api(url, data) {
  const options = data && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  };
  const res  = await fetch(url, options);
  const body = await res.json().catch(() => ({ message: 'The server sent an unreadable reply.' }));

  if (!res.ok || (!data && !body.items)) throw new Error(body.message);
  return body;
}

async function loadEnquiries() {
  const thisRequest = ++latestRequest;
  try {
    const params = new URLSearchParams({
      action: 'list',
      q: searchInput.value,
      status: statusFilter.value,
    });
    const { items } = await api(`${API_URL}?${params}`);

    if (thisRequest !== latestRequest) return; // newer search already running
    renderList(items);
  } catch (err) {
    showMessage('Could not load enquiries. ' + err.message);
  }
}

async function sendChange(action, data) {
  try {
    const result = await api(`${API_URL}?action=${action}`, data);
    showMessage(result.message);
  } catch (err) {
    showMessage(err.message);
  }
  loadEnquiries();
}

function updateStatus(item, newStatus) {
  sendChange('status', { id: item.id, status: newStatus });
}

function deleteEnquiry(item) {
  const sure = confirm(`Delete the enquiry from ${item.name}? This cannot be undone.`);
  if (sure) sendChange('delete', { id: item.id });
}

function renderList(items) {
  listEl.replaceChildren(...items.map(buildCard));
  if (!items.length) el('li', 'No enquiries match.', listEl);
}

function buildCard(item) {
  const card = el('li');
  card.dataset.status = item.status;

  const head = el('div', '', card);
  head.className = 'card-head';
  el('strong', item.name, head);
  el('span', item.status, head).className = 'badge';

  const info = el('dl', '', card);
  addRow(info, 'Service', item.service);
  addRow(info, 'Phone', item.phone, 'tel:' + item.phone);
  addRow(info, 'Email', item.email, 'mailto:' + encodeURIComponent(item.email));
  addRow(info, 'Received', formatDate(item.created_at));

  el('p', item.message, card).className = 'message';
  card.append(buildActions(item));
  return card;
}

function addRow(list, label, value, href) {
  el('dt', label, list);
  const dd = el('dd', '', list);
  if (href) el('a', value, dd).href = href;
  else dd.textContent = value;
}

function formatDate(sqlDate) {
  const d = new Date(sqlDate.replace(' ', 'T'));
  return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function buildActions(item) {
  const box = el('div');
  box.className = 'actions';

  const select = el('select', '', box);
  select.setAttribute('aria-label', 'Status for ' + item.name);
  STATUSES.forEach(s => el('option', s, select));
  select.value = item.status;
  select.onchange = () => updateStatus(item, select.value);

  const deleteBtn = el('button', 'Delete', box);
  deleteBtn.onclick = () => deleteEnquiry(item);

  return box;
}

searchInput.oninput = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadEnquiries, SEARCH_DELAY_MS);
};
statusFilter.onchange = loadEnquiries;

loadEnquiries();
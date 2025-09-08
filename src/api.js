export const API_BASE = "https://script.google.com/macros/s/AKfycbzfPW2mzNe_7F1qD8wGSi5m986vjEAXog92cnFJ7TgreDilDvnD_vU8atuRa0tyEKoY/exec";

export async function apiPost(action, body) {
  const url = API_BASE + "?action=" + encodeURIComponent(action);
  const res = await fetch(url, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
  return res.json();
}

export async function readSheet(sheetName) {
  const url = API_BASE + "?sheet=" + encodeURIComponent(sheetName);
  const res = await fetch(url);
  return res.json();
}

/* CallPlanner PRO v7 – Front-only (no backend). */
const state = {
  manager:false,
  data:[]
};

const els = {
  code: document.getElementById('codeInput'),
  loginBtn: document.getElementById('loginBtn'),
  loginMsg: document.getElementById('loginMsg'),
  plannerCard: document.getElementById('plannerCard'),
  excel: document.getElementById('excelInput'),
  grid: document.getElementById('grid'),
  exportBtn: document.getElementById('exportBtn')
};

async function loadCodes(){
  try{
    const res = await fetch('codes.json', {cache:'no-store'});
    if(!res.ok) throw new Error('Codes introuvables');
    const json = await res.json();
    return json;
  }catch(e){
    console.warn(e);
    return { managerCodes: ["MGR-2025","URSSAF-CESU-OK"] };
  }
}

async function tryLogin(){
  const val = (els.code.value||'').trim();
  const codes = await loadCodes();
  const ok = codes.managerCodes.some(c => c === val);
  if(ok){
    state.manager = true;
    els.loginMsg.textContent = "Accès manager confirmé.";
    els.plannerCard.hidden = false;
  }else{
    els.loginMsg.textContent = "Code invalide.";
  }
}

function renderGrid(){
  const grid = els.grid;
  grid.innerHTML='';
  if(!state.data.length){
    const empty = document.createElement('div');
    empty.className='pill';
    empty.textContent = 'Aucun fichier importé. Importez un Excel ou CSV.';
    grid.appendChild(empty);
    return;
  }
  // Simple visualization: create a pill per row with joined cells
  state.data.forEach((row,i)=>{
    const div = document.createElement('div');
    div.className='pill';
    div.innerHTML = `<b>Ligne ${i+1}</b><br>${row.join(' | ')}`;
    grid.appendChild(div);
  });
}

function exportCSV(){
  if(!state.data.length){ alert('Rien à exporter'); return; }
  const csv = state.data.map(r => r.map(cell => {
    const s = (cell ?? '').toString();
    if(s.includes(',')||s.includes(';')||s.includes('"')){
      return '"' + s.replace(/"/g,'""') + '"';
    }
    return s;
  }).join(';')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url; a.download='planning_export.csv';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

els.loginBtn.addEventListener('click', tryLogin);
els.code.addEventListener('keydown', (e)=>{ if(e.key==='Enter') tryLogin(); });
els.exportBtn.addEventListener('click', exportCSV);

els.excel.addEventListener('change', async (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const data = await file.arrayBuffer();
  const wb = XLSX.read(data, {type:'array'});
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(ws, {header:1});
  state.data = rows.filter(r => r && r.length);
  renderGrid();
});

renderGrid();

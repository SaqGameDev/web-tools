
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function NW(key){try{return JSON.parse(localStorage.getItem(key)||'[]');}catch(e){return [];}}
function NWsave(key,v){localStorage.setItem(key, JSON.stringify(v));}
function addAsset(){var n=document.getElementById('aname').value.trim(), v=+document.getElementById('aval').value||0;
  if(!n||!v){alert('Enter a name and value.');return;}
  var a=NW('wt_nw_assets'); a.push({n:n,v:v}); NWsave('wt_nw_assets',a);
  document.getElementById('aname').value=''; document.getElementById('aval').value=''; showNW();}
function addLiab(){var n=document.getElementById('lname').value.trim(), v=+document.getElementById('lval').value||0;
  if(!n||!v){alert('Enter a name and value.');return;}
  var a=NW('wt_nw_liab'); a.push({n:n,v:v}); NWsave('wt_nw_liab',a);
  document.getElementById('lname').value=''; document.getElementById('lval').value=''; showNW();}
function NWtotal(key){return NW(key).reduce(function(s,x){return s+x.v;},0);}
function showNW(){
  var A=NWtotal('wt_nw_assets'), L=NWtotal('wt_nw_liab'), nw=A-L;
  var list=function(key){return NW(key).map(function(x){return '<p>'+x.n+' — $'+x.v.toLocaleString()+'</p>';}).join('')||'<p class="muted">None yet.</p>';};
  document.getElementById('out').innerHTML='<h3>Assets ($'+A.toLocaleString()+')</h3>'+list('wt_nw_assets')+'<h3>Liabilities ($'+L.toLocaleString()+')</h3>'+list('wt_nw_liab')+'<p style="font-size:26px;font-weight:700;margin:12px 0 4px">Net worth: $'+nw.toLocaleString()+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('snapBtn').style.display='inline-block'; renderSnaps();
}
function saveSnap(){var snaps=NW('wt_nw_snaps'); snaps.push({d:new Date().toLocaleDateString(), nw:NWtotal('wt_nw_assets')-NWtotal('wt_nw_liab')}); NWsave('wt_nw_snaps',snaps); renderSnaps();}
function renderSnaps(){var s=NW('wt_nw_snaps'); if(!s.length)return;
  document.getElementById('snaps').innerHTML='<h3>Snapshots</h3>'+s.map(function(x){return '<p>'+x.d+' — $'+x.nw.toLocaleString()+'</p>';}).join('');
  document.getElementById('snaps').style.display='block';}

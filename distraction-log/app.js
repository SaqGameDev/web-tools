
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fmt(x,a,b){return x.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function DL(){try{return JSON.parse(localStorage.getItem('wt_distractions')||'[]');}catch(e){return [];}}
function addDistraction(){var w=document.getElementById('what').value.trim(), m=+document.getElementById('mins').value||0;
  if(!w||!m){alert('Enter what interrupted you and minutes lost.');return;}
  var d=DL(); d.push({w:w, m:m}); localStorage.setItem('wt_distractions', JSON.stringify(d));
  document.getElementById('what').value=''; document.getElementById('mins').value=''; renderDL();}
function clearDistractions(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_distractions'); renderDL();}}
function renderDL(){var d=DL();
  var total=d.reduce(function(s,x){return s+x.m;},0);
  var counts={}; d.forEach(function(x){counts[x.w]=(counts[x.w]||0)+x.m;});
  var top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];})[0]||'—';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+d.length+' interruption(s) — <b>'+fmt(total,0,0)+' minutes lost</b></h3><p>Biggest thief: <b>'+top+'</b></p>'
    +d.map(function(x){return '<p>'+x.w+' — '+fmt(x.m,0,0)+' min</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDL();

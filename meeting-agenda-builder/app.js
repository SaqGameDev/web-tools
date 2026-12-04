
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(x,a,b){return x.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function AG(){try{return JSON.parse(localStorage.getItem('wt_agenda')||'[]');}catch(e){return [];}}
function addAgenda(){var t=document.getElementById('topic').value.trim();
  if(!t){alert('Enter a topic.');return;}
  var a=AG(); a.push({t:t, m:+document.getElementById('mins').value||0, o:document.getElementById('owner').value});
  localStorage.setItem('wt_agenda', JSON.stringify(a));
  document.getElementById('topic').value=''; renderAG();}
function clearAgenda(){if(confirm('Clear the whole agenda?')){localStorage.removeItem('wt_agenda'); renderAG();}}
function renderAG(){var a=AG();
  var total=a.reduce(function(s,x){return s+x.m;},0);
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">MEETING AGENDA — '+m(total,0,0)+' minutes total</h3>'
    +a.map(function(x,i){return '<p>'+(i+1)+'. '+x.t+' — '+m(x.m,0,0)+' min'+(x.o?' — '+x.o:'')+'</p>';}).join('');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderAG();

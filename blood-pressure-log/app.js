
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BP(){try{return JSON.parse(localStorage.getItem('wt_bp')||'[]');}catch(e){return [];}}
function addBP(){var s=+document.getElementById('sys').value||0, d=+document.getElementById('dia').value||0;
  if(!s||!d){alert('Enter both numbers.');return;}
  var b=BP(); b.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), s:s, dia:d});
  localStorage.setItem('wt_bp', JSON.stringify(b));
  document.getElementById('sys').value=''; document.getElementById('dia').value=''; renderBP();}
function clearBP(){if(confirm('Clear the whole blood pressure log?')){localStorage.removeItem('wt_bp'); renderBP();}}
function bpCat(s,d){if(s>=140||d>=90)return 'High'; if(s>=130||d>=80)return 'Stage 1 high'; if(s>=120)return 'Elevated'; return 'Normal';}
function renderBP(){var b=BP();
  var avgS=b.length?b.reduce(function(x,y){return x+y.s;},0)/b.length:0;
  var avgD=b.length?b.reduce(function(x,y){return x+y.dia;},0)/b.length:0;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+b.length+' reading(s) — average <b>'+Math.round(avgS)+'/'+Math.round(avgD)+'</b> ('+bpCat(Math.round(avgS),Math.round(avgD))+')</p>'
    +b.map(function(x){return '<p>'+x.d+' — '+x.s+'/'+x.dia+' ('+bpCat(x.s,x.dia)+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBP();

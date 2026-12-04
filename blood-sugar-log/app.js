
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BS(){try{return JSON.parse(localStorage.getItem('wt_bs')||'[]');}catch(e){return [];}}
function addBS(){var v=+document.getElementById('val').value||0;
  if(!v){alert('Enter a reading.');return;}
  var b=BS(); b.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), v:v, w:document.getElementById('when').value});
  localStorage.setItem('wt_bs', JSON.stringify(b));
  document.getElementById('val').value=''; renderBS();}
function clearBS(){if(confirm('Clear the whole blood sugar log?')){localStorage.removeItem('wt_bs'); renderBS();}}
function renderBS(){var b=BS();
  var avg=b.length?b.reduce(function(s,x){return s+x.v;},0)/b.length:0;
  var inRange=b.length?b.filter(function(x){return x.v>=70&&x.v<=180;}).length/b.length*100:0;
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+b.length+' reading(s) — average <b>'+avg.toFixed(0)+' mg/dL</b> — '+inRange.toFixed(0)+'% in range (70–180)</p>'
    +b.map(function(x){return '<p>'+x.d+' — '+x.v+' mg/dL ('+x.w+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBS();

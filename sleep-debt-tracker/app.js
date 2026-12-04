
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SD(){try{return JSON.parse(localStorage.getItem('wt_sleep_debt')||'[]');}catch(e){return [];}}
function addSleep(){var h=+document.getElementById('hours').value||0;
  if(!h){alert('Enter hours slept.');return;}
  var s=SD(); s.push({d:document.getElementById('night').value||new Date().toLocaleDateString(), h:h});
  localStorage.setItem('wt_sleep_debt', JSON.stringify(s));
  document.getElementById('hours').value=''; renderSD();}
function clearSleep(){if(confirm('Clear the whole sleep log?')){localStorage.removeItem('wt_sleep_debt'); renderSD();}}
function renderSD(){var s=SD(), target=+document.getElementById('target').value||8;
  var total=s.reduce(function(a,x){return a+x.h;},0), need=s.length*target, debt=need-total;
  document.getElementById('out').innerHTML='<h3>'+s.length+' night(s) logged — slept '+total.toFixed(1)+'h of '+need.toFixed(1)+'h needed</h3>'
    +'<p style="font-size:24px;font-weight:700;margin:12px 0 4px"><b>Sleep debt: '+Math.max(0,debt).toFixed(1)+' hours</b></p>'
    +s.map(function(x){return '<p>'+x.d+' — '+x.h+'h</p>';}).join('')
    +(debt>0?'<p class="muted">Pay it back with earlier bedtimes — one extra hour a night, not one huge lie-in.</p>':'<p class="muted">No debt — you are sleeping enough.</p>');
  document.getElementById('out').style.display='block';}
renderSD();

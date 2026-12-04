
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function SR(){try{return JSON.parse(localStorage.getItem('wt_recplan')||'[]');}catch(e){return [];}}
function planTotal(steps){return steps.reduce(function(n,s){return n+s.secs;},0);}
function addStep(){var name=document.getElementById('step').value.trim();
  var secs=parseFloat(document.getElementById('secs').value);
  if(!name||!secs){alert('Enter a step and seconds.');return;}
  var a=SR(); a.push({name:name, secs:secs});
  localStorage.setItem('wt_recplan', JSON.stringify(a));
  document.getElementById('step').value=''; document.getElementById('secs').value=''; renderPlan();}
function clearPlan(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_recplan'); renderPlan();}}
function renderPlan(){var a=SR();
  var title=document.getElementById('title').value.trim()||'Tutorial';
  var total=planTotal(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RECORDING PLAN — '+title+' ('+m(total,0)+'s total)</h3>'
    +a.map(function(s,i){return '<p>'+(i+1)+'. '+s.name+' — '+s.secs+'s</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPlan();

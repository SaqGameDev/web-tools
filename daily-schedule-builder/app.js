
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function DS(){try{return JSON.parse(localStorage.getItem('wt_schedule')||'[]');}catch(e){return [];}}
function addItem(){var it=document.getElementById('item').value.trim();
  if(!it){alert('Enter what happens then.');return;}
  var d=DS(); d.push({t:document.getElementById('time').value, it:it});
  localStorage.setItem('wt_schedule', JSON.stringify(d));
  document.getElementById('item').value=''; renderDS();}
function clearSchedule(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_schedule'); renderDS();}}
function renderDS(){var d=DS().sort(function(a,b){return a.t<b.t?-1:1;});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">TOMORROW — '+d.length+' item(s)</h3>'
    +d.map(function(x){return '<p><b>'+x.t+'</b> — '+x.it+'</p>';}).join('');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=d.length?'inline-block':'none';}
renderDS();

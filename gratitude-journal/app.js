
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GJ(){try{return JSON.parse(localStorage.getItem('wt_gratitude')||'[]');}catch(e){return [];}}
function addGratitude(){var t=document.getElementById('items').value.trim();
  if(!t){alert('Write at least one thing.');return;}
  var g=GJ(); g.push({d:new Date().toLocaleDateString(), t:t});
  localStorage.setItem('wt_gratitude', JSON.stringify(g));
  document.getElementById('items').value=''; renderGJ();}
function clearGratitude(){if(confirm('Clear the whole journal?')){localStorage.removeItem('wt_gratitude'); renderGJ();}}
function renderGJ(){var g=GJ();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+g.length+' day(s) of gratitude</h3>'
    +g.slice(-5).reverse().map(function(x){return '<p><b>'+x.d+':</b><br>'+x.t.replace(/\n/g,'<br>')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGJ();

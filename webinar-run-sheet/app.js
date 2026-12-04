
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RS(){try{return JSON.parse(localStorage.getItem('wt_runsheet')||'[]');}catch(e){return [];}}
function addRunItem(){var at=parseFloat(document.getElementById('at').value);
  var activity=document.getElementById('activity').value.trim();
  if(isNaN(at)||!activity){alert('Enter a time and an activity.');return;}
  var a=RS(); a.push({at:at, activity:activity, owner:document.getElementById('owner').value.trim()});
  localStorage.setItem('wt_runsheet', JSON.stringify(a));
  document.getElementById('activity').value=''; document.getElementById('owner').value=''; renderRunSheet();}
function clearRunSheet(){if(confirm('Clear the whole run sheet?')){localStorage.removeItem('wt_runsheet'); renderRunSheet();}}
function renderRunSheet(){var a=RS().sort(function(x,y){return x.at-y.at;});
  var title=document.getElementById('title').value.trim()||'Webinar';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RUN SHEET — '+title+' ('+a.length+' item(s))</h3>'
    +a.map(function(x){return '<p><b>'+x.at+' min:</b> '+x.activity+(x.owner?' — '+x.owner:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderRunSheet();

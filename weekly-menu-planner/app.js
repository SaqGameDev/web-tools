
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WM(){try{return JSON.parse(localStorage.getItem('wt_menu')||'[]');}catch(e){return [];}}
function addMenu(){var dinner=document.getElementById('dinner').value.trim();
  if(!dinner){alert('Enter a dinner.');return;}
  var a=WM(); a.push({day:document.getElementById('day').value, dinner:dinner});
  localStorage.setItem('wt_menu', JSON.stringify(a));
  document.getElementById('dinner').value=''; renderMenu();}
function clearMenu(){if(confirm('Clear the menu?')){localStorage.removeItem('wt_menu'); renderMenu();}}
function renderMenu(){var a=WM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEEKLY MENU — '+a.length+' dinner(s) planned</h3>'
    +a.map(function(m){return '<p><b>'+m.day+':</b> '+m.dinner+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderMenu();


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MN(){try{return JSON.parse(localStorage.getItem('wt_menu')||'[]');}catch(e){return [];}}
function addDish(){var d=document.getElementById('dish').value.trim();
  var p=document.getElementById('price').value.trim();
  if(!d||!p){alert('Enter a dish and a price.');return;}
  var a=MN(); a.push({d:d, p:p});
  localStorage.setItem('wt_menu', JSON.stringify(a));
  document.getElementById('dish').value=''; document.getElementById('price').value=''; renderMenu();}
function clearMenu(){if(confirm('Clear the whole menu?')){localStorage.removeItem('wt_menu'); renderMenu();}}
function renderMenu(){var a=MN();
  var name=document.getElementById('name').value.trim()||'Restaurant';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MENU — '+name+' ('+a.length+' dish(es))</h3>'
    +a.map(function(x){return '<p>'+x.d+' .......... '+x.p+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderMenu();

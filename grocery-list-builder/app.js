
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GL(){try{return JSON.parse(localStorage.getItem('wt_grocery')||'[]');}catch(e){return [];}}
function addGrocery(){var item=document.getElementById('item').value.trim();
  if(!item){alert('Enter an item.');return;}
  var a=GL(); a.push({item:item, cat:document.getElementById('cat').value});
  localStorage.setItem('wt_grocery', JSON.stringify(a));
  document.getElementById('item').value=''; renderGrocery();}
function clearGrocery(){if(confirm('Clear the whole list?')){localStorage.removeItem('wt_grocery'); renderGrocery();}}
function renderGrocery(){var a=GL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GROCERY LIST — '+a.length+' item(s)</h3>'
    +a.map(function(i){return '<p>['+i.cat+'] '+i.item+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderGrocery();

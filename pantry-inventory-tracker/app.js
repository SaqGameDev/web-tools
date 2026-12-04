
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PN(){try{return JSON.parse(localStorage.getItem('wt_pantry')||'[]');}catch(e){return [];}}
function lowStock(items){return items.filter(function(i){return i.qty<=1;});}
function addPantry(){var item=document.getElementById('item').value.trim();
  var qty=parseInt(document.getElementById('qty').value,10);
  if(!item||isNaN(qty)){alert('Enter an item and a quantity.');return;}
  var a=PN(); a.push({item:item, qty:qty});
  localStorage.setItem('wt_pantry', JSON.stringify(a));
  document.getElementById('item').value=''; renderPantry();}
function clearPantry(){if(confirm('Clear the whole pantry?')){localStorage.removeItem('wt_pantry'); renderPantry();}}
function renderPantry(){var a=PN();
  var low=lowStock(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PANTRY — '+a.length+' item(s)</h3>'
    +(low.length?'<p><b>Low stock:</b> '+low.map(function(i){return i.item;}).join(', ')+'</p>':'')
    +a.map(function(i){return '<p>'+i.item+' — '+i.qty+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPantry();

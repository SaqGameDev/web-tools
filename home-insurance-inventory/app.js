
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function IN(){try{return JSON.parse(localStorage.getItem('wt_insurance')||'[]');}catch(e){return [];}}
function inventoryTotal(items){return items.reduce(function(n,i){return n+i.value;},0);}
function addInsured(){var item=document.getElementById('item').value.trim();
  var value=parseFloat(document.getElementById('value').value);
  if(!item||isNaN(value)){alert('Enter an item and a value.');return;}
  var a=IN(); a.push({item:item, value:value, room:document.getElementById('room').value.trim()});
  localStorage.setItem('wt_insurance', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('value').value=''; document.getElementById('room').value=''; renderInsured();}
function clearInsured(){if(confirm('Clear the whole inventory?')){localStorage.removeItem('wt_insurance'); renderInsured();}}
function renderInsured(){var a=IN();
  document.getElementById('out').innerHTML='<h3>INSURANCE INVENTORY — total value '+inventoryTotal(a)+'</h3>'
    +a.map(function(i){return '<p>'+i.item+(i.room?' ('+i.room+')':'')+' — '+i.value+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderInsured();

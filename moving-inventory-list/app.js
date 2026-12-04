
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function MI(){try{return JSON.parse(localStorage.getItem('wt_moveitems')||'[]');}catch(e){return [];}}
function moveTotal(items){return items.reduce(function(n,i){return n+i.value;},0);}
function addMoveItem(){var item=document.getElementById('item').value.trim();
  var box=document.getElementById('box').value.trim();
  var value=parseFloat(document.getElementById('value').value);
  if(!item||!box||isNaN(value)){alert('Enter an item, a box and a value.');return;}
  var a=MI(); a.push({item:item, box:box, value:value});
  localStorage.setItem('wt_moveitems', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('box').value=''; document.getElementById('value').value=''; renderMoveItems();}
function clearMoveItems(){if(confirm('Clear the inventory?')){localStorage.removeItem('wt_moveitems'); renderMoveItems();}}
function renderMoveItems(){var a=MI();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MOVING INVENTORY — '+a.length+' item(s), total value '+m(moveTotal(a),2,2)+'</h3>'
    +a.map(function(i){return '<p>'+i.item+' ('+i.box+') — '+m(i.value,2,2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderMoveItems();

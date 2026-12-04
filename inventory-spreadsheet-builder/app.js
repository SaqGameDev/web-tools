
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadInventory(){try{return JSON.parse(localStorage.getItem('wt_inventory')||'[]');}catch(e){return [];}}
function m(v,d){return Number(v).toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d});}
function inventoryValue(items){
  var total=0;
  items.forEach(function(i){total+=i.qty*i.price;});
  return total;
}
function addInventoryItem(){
  var name=document.getElementById('name').value.trim();
  var qty=parseFloat(document.getElementById('qty').value);
  var price=parseFloat(document.getElementById('price').value);
  if(!name||isNaN(qty)||isNaN(price)){alert('Fill in item, quantity and price.');return;}
  var list=loadInventory(); list.push({name:name, qty:qty, price:price});
  localStorage.setItem('wt_inventory', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>INVENTORY</h3><p style="font-size:24px">'+list.length+' item(s) — total value <b>'+m(inventoryValue(list),2)+'</b>.</p><p>Latest: '+name+' x'+qty+' at '+m(price,2)+' each.</p>';
  document.getElementById('out').style.display='block';
}

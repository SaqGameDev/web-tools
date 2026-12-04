
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function loadWishes(){try{return JSON.parse(localStorage.getItem('wt_wishes')||'[]');}catch(e){return [];}}
function wishTotal(items){
  var total=0;
  items.forEach(function(i){total+=i.price;});
  return total;
}
function addWish(){
  var item=document.getElementById('item').value.trim();
  var price=parseFloat(document.getElementById('price').value);
  if(!item||isNaN(price)){alert('Fill in wish and price.');return;}
  var list=loadWishes(); list.push({item:item, price:price});
  localStorage.setItem('wt_wishes', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>WISH LIST</h3><p style="font-size:24px">'+list.length+' wish(es) — total <b>'+m(wishTotal(list),2)+'</b>.</p><p>Latest: '+item+'.</p>';
  document.getElementById('out').style.display='block';
}

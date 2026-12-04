
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function loadReceipts(){try{return JSON.parse(localStorage.getItem('wt_receipts')||'[]');}catch(e){return [];}}
function receiptTotal(items){
  var total=0;
  items.forEach(function(i){total+=i.amount;});
  return total;
}
function addReceipt(){
  var store=document.getElementById('store').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  var date=document.getElementById('date').value;
  if(!store||isNaN(amount)||!date){alert('Fill in store, amount and date.');return;}
  var list=loadReceipts(); list.push({store:store, amount:amount, date:date});
  localStorage.setItem('wt_receipts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>RECEIPTS</h3><p style="font-size:24px">'+list.length+' receipt(s) — total spent <b>'+m(receiptTotal(list),2)+'</b>.</p><p>Latest: '+store+' on '+date+'.</p>';
  document.getElementById('out').style.display='block';
}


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
function SH(){try{return JSON.parse(localStorage.getItem('wt_shared')||'[]');}catch(e){return [];}}
function splitCost(amount, people){return Math.round(amount/people*100)/100;}
function addShared(){var item=document.getElementById('item').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  var payer=document.getElementById('payer').value.trim();
  var people=parseInt(document.getElementById('people').value,10);
  if(!item||isNaN(amount)||isNaN(people)||people<=0){alert('Enter a cost, an amount and how many people split it.');return;}
  var a=SH(); a.push({item:item, amount:amount, payer:payer, people:people});
  localStorage.setItem('wt_shared', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('amount').value=''; document.getElementById('payer').value=''; renderShared();}
function clearShared(){if(confirm('Clear all shared costs?')){localStorage.removeItem('wt_shared'); renderShared();}}
function renderShared(){var a=SH();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHARED COSTS — '+a.length+' entr(ies)</h3>'
    +a.map(function(s){return '<p>'+s.item+' — '+m(s.amount,2)+(s.payer?' (paid by '+s.payer+')':'')+', '+m(splitCost(s.amount, s.people),2)+' each across '+s.people+' people</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderShared();

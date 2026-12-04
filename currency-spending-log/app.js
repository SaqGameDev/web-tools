
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CS(){try{return JSON.parse(localStorage.getItem('wt_currspend')||'[]');}catch(e){return [];}}
function convertAmount(localAmount, rate){return Math.round(localAmount*rate*100)/100;}
function addSpend(){var item=document.getElementById('item').value.trim();
  var price=parseFloat(document.getElementById('price').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(!item||isNaN(price)||isNaN(rate)){alert('Enter an item, a price and a rate.');return;}
  var a=CS(); a.push({item:item, price:price, rate:rate, home:convertAmount(price, rate)});
  localStorage.setItem('wt_currspend', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('price').value=''; renderSpends();}
function clearSpends(){if(confirm('Clear the spending log?')){localStorage.removeItem('wt_currspend'); renderSpends();}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function renderSpends(){var a=CS();
  var total=Math.round(a.reduce(function(n,s){return n+s.home;},0)*100)/100;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CURRENCY SPENDING — '+a.length+' spend(s), total in home currency '+m(total,2)+'</h3>'
    +a.map(function(s){return '<p>'+s.item+' — '+m(s.price,2)+' local = '+m(s.home,2)+' home</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSpends();

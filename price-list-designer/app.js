
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PL(){try{return JSON.parse(localStorage.getItem('wt_prices')||'[]');}catch(e){return [];}}
function addService(){var s=document.getElementById('service').value.trim();
  var p=document.getElementById('price').value.trim();
  if(!s||!p){alert('Enter a service and a price.');return;}
  var a=PL(); a.push({s:s, p:p});
  localStorage.setItem('wt_prices', JSON.stringify(a));
  document.getElementById('service').value=''; document.getElementById('price').value=''; renderPrices();}
function clearPrices(){if(confirm('Clear the whole list?')){localStorage.removeItem('wt_prices'); renderPrices();}}
function renderPrices(){var a=PL();
  var name=document.getElementById('name').value.trim()||'Business';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PRICE LIST — '+name+' ('+a.length+' service(s))</h3>'
    +a.map(function(x){return '<p>'+x.s+' .......... '+x.p+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPrices();

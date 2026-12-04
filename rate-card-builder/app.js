
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadRates(){try{return JSON.parse(localStorage.getItem('wt_rates')||'[]');}catch(e){return [];}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function countRates(){return loadRates().length;}
function addRate(){
  var service=document.getElementById('service').value.trim();
  var rate=parseFloat(document.getElementById('rate').value);
  if(!service||isNaN(rate)){alert('Fill in service and rate.');return;}
  var list=loadRates(); list.push({service:service, rate:rate});
  localStorage.setItem('wt_rates', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>RATE CARD</h3><p style="font-size:24px">'+list.length+' rate(s) on your card.</p><p>Latest: '+service+' — '+m(rate,2)+'.</p>';
  document.getElementById('out').style.display='block';
}

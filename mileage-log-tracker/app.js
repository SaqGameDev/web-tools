
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ML(){try{return JSON.parse(localStorage.getItem('wt_mileage')||'[]');}catch(e){return [];}}
function addTrip(){var mi=+document.getElementById('tmiles').value||0;
  var f=document.getElementById('tfrom').value.trim(), t=document.getElementById('tto').value.trim();
  if(!mi||!f||!t){alert('Enter from, to and miles.');return;}
  var m=ML(); m.push({d:document.getElementById('tdate').value||new Date().toLocaleDateString(), f:f, t:t, mi:mi, p:document.getElementById('tpurp').value.trim()});
  localStorage.setItem('wt_mileage', JSON.stringify(m));
  document.getElementById('tfrom').value=''; document.getElementById('tto').value=''; document.getElementById('tmiles').value=''; document.getElementById('tpurp').value='';
  renderML();}
function clearTrips(){if(confirm('Delete the whole mileage log?')){localStorage.removeItem('wt_mileage'); renderML();}}
function renderML(){var m=ML(), rate=+document.getElementById('rate').value||0;
  var total=m.reduce(function(s,x){return s+x.mi;},0);
  document.getElementById('out').innerHTML='<h3>Total business miles: <b>'+total.toFixed(1)+'</b></h3><p style="font-size:24px;margin:0 0 8px">Deduction value: <b>$'+(total*rate).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p><p class="muted">At $'+rate+' per mile</p>'
    +m.map(function(x){return '<p>'+x.d+' — '+x.f+' → '+x.t+' — '+x.mi+' mi ('+x.p+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderML();

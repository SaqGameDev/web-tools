
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PP(){try{return JSON.parse(localStorage.getItem('wt_passports')||'[]');}catch(e){return [];}}
function monthsUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000/30.44);}
function addPassport(){var holder=document.getElementById('holder').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!holder||!expiry){alert('Enter a holder and an expiry date.');return;}
  var a=PP(); a.push({holder:holder, expiry:expiry});
  localStorage.setItem('wt_passports', JSON.stringify(a));
  document.getElementById('holder').value=''; renderPassports();}
function clearPassports(){if(confirm('Clear all passports?')){localStorage.removeItem('wt_passports'); renderPassports();}}
function renderPassports(){var a=PP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PASSPORTS — '+a.length+' tracked</h3>'
    +a.map(function(p){var m=monthsUntil(p.expiry); return '<p>'+p.holder+' — expires '+p.expiry+' (about '+m+' month(s) left)'+(m<6?' — <b>renew soon</b>':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPassports();

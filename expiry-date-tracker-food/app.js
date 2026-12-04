
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EX(){try{return JSON.parse(localStorage.getItem('wt_expiryfood')||'[]');}catch(e){return [];}}
function daysBetween(fromDate, toDate){return Math.round((new Date(toDate)-new Date(fromDate))/86400000);}
function addExpiry(){var food=document.getElementById('food').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!food||!expiry){alert('Enter a food and an expiry date.');return;}
  var a=EX(); a.push({food:food, expiry:expiry});
  localStorage.setItem('wt_expiryfood', JSON.stringify(a));
  document.getElementById('food').value=''; renderExpiry();}
function clearExpiry(){if(confirm('Clear the list?')){localStorage.removeItem('wt_expiryfood'); renderExpiry();}}
function renderExpiry(){var a=EX().sort(function(x,y){return x.expiry<y.expiry?-1:1;});
  var today=new Date().toISOString().slice(0,10);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EXPIRY DATES — '+a.length+' item(s), soonest first</h3>'
    +a.map(function(i){var left=daysBetween(today, i.expiry); return '<p>'+i.food+' — '+i.expiry+' ('+(left<0?'expired '+Math.abs(left)+' day(s) ago':left===0?'expires today':left+' day(s) left')+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderExpiry();

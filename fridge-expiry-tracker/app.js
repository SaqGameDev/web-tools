
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FR(){try{return JSON.parse(localStorage.getItem('wt_fridge')||'[]');}catch(e){return [];}}
function daysUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000);}
function addFridge(){var item=document.getElementById('item').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!item||!expiry){alert('Enter an item and an expiry date.');return;}
  var a=FR(); a.push({item:item, expiry:expiry});
  localStorage.setItem('wt_fridge', JSON.stringify(a));
  document.getElementById('item').value=''; renderFridge();}
function clearFridge(){if(confirm('Clear the whole fridge?')){localStorage.removeItem('wt_fridge'); renderFridge();}}
function renderFridge(){var a=FR().sort(function(x,y){return x.expiry<y.expiry?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FRIDGE — '+a.length+' item(s)</h3>'
    +a.map(function(i){var d=daysUntil(i.expiry); return '<p>'+i.item+' — expires '+i.expiry+' ('+(d<0?'expired '+Math.abs(d)+' day(s) ago':d===0?'today':d+' day(s) left')+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFridge();

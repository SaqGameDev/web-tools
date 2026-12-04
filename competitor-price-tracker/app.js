
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CT(){try{return JSON.parse(localStorage.getItem('wt_comp_prices')||'[]');}catch(e){return [];}}
function addComp(){var c=document.getElementById('comp').value.trim(), p=document.getElementById('prod').value.trim();
  var t=+document.getElementById('their').value||0, y=+document.getElementById('yours').value||0;
  if(!c||!p||!t||!y){alert('Enter competitor, product and both prices.');return;}
  var a=CT(); a.push({c:c,p:p,t:t,y:y}); localStorage.setItem('wt_comp_prices', JSON.stringify(a));
  document.getElementById('comp').value=''; document.getElementById('prod').value=''; document.getElementById('their').value=''; document.getElementById('yours').value=''; renderCT();}
function clearComp(){if(confirm('Clear the whole tracker?')){localStorage.removeItem('wt_comp_prices'); renderCT();}}
function renderCT(){var a=CT();
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+a.length+' price(s) tracked</b></p>'
    +a.map(function(x){var gap=((x.y-x.t)/x.t*100).toFixed(1);
      return '<p><b>'+x.c+'</b> — '+x.p+': theirs $'+x.t.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' vs yours $'+x.y.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' — '+(x.y>x.t?'you are '+gap+'% dearer':x.y<x.t?'you are '+Math.abs(gap)+'% cheaper':'same price')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCT();


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SH(){try{return JSON.parse(localStorage.getItem('wt_sidehustle')||'[]');}catch(e){return [];}}
function addPay(){var s=document.getElementById('src').value.trim(), a=+document.getElementById('amt').value||0;
  if(!s||!a){alert('Enter who paid and how much.');return;}
  var p=SH(); p.push({s:s,a:a,d:new Date().toLocaleDateString()}); localStorage.setItem('wt_sidehustle', JSON.stringify(p));
  document.getElementById('src').value=''; document.getElementById('amt').value=''; renderSH();}
function clearPay(){if(confirm('Delete all logged payments?')){localStorage.removeItem('wt_sidehustle'); renderSH();}}
function renderSH(){var p=SH(), total=p.reduce(function(s,x){return s+x.a;},0), bySrc={};
  p.forEach(function(x){bySrc[x.s]=(bySrc[x.s]||0)+x.a;});
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Total earned: <b>$'+Number(total.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p><p>Across '+p.length+' payments</p>'
    +Object.keys(bySrc).map(function(s){return '<p>'+s+': $'+Number(bySrc[s].toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>';}).join('')
    +(p.length?'<hr>'+p.map(function(x){return '<p>'+x.d+' — '+x.s+' — $'+x.a.toLocaleString()+'</p>';}).join(''):'');
  document.getElementById('out').style.display='block';}
renderSH();

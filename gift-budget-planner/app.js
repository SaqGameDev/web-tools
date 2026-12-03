
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GB(){try{return JSON.parse(localStorage.getItem('wt_gifts')||'[]');}catch(e){return [];}}
function addPerson(){var n=document.getElementById('pname').value.trim(), a=+document.getElementById('pamt').value||0;
  if(!n||!a){alert('Enter a person and an amount.');return;}
  var p=GB(); p.push({n:n,a:a}); localStorage.setItem('wt_gifts', JSON.stringify(p));
  document.getElementById('pname').value=''; document.getElementById('pamt').value=''; renderGB();}
function clearGift(){if(confirm('Clear the gift list?')){localStorage.removeItem('wt_gifts'); renderGB();}}
function renderGB(){var p=GB(), budget=+document.getElementById('budget').value||0;
  var total=p.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Left to spend: <b>$'+(budget-total).toLocaleString()+'</b></p>Budget: $'+budget.toLocaleString()+' — Planned: <b>$'+total.toLocaleString()+'</b><br>'
    +p.map(function(x){return '<p>'+x.n+' — $'+x.a.toLocaleString()+'</p>';}).join('')
    +(total>budget?'<p><b>Over budget by $'+(total-budget).toLocaleString()+' — trim a gift.</b></p>':'');
  document.getElementById('out').style.display='block';}
renderGB();

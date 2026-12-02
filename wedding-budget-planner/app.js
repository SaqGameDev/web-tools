
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WB(){try{return JSON.parse(localStorage.getItem('wt_wedding')||'[]');}catch(e){return [];}}
function addCost(){var n=document.getElementById('iname').value.trim(), a=+document.getElementById('iamt').value||0;
  if(!n||!a){alert('Enter an item and amount.');return;}
  var w=WB(); w.push({n:n,a:a,c:document.getElementById('icat').value}); localStorage.setItem('wt_wedding', JSON.stringify(w));
  document.getElementById('iname').value=''; document.getElementById('iamt').value=''; renderWB();}
function renderWB(){var w=WB(), budget=+document.getElementById('budget').value||0;
  var spent=w.reduce(function(s,x){return s+x.a;},0), byCat={};
  w.forEach(function(x){byCat[x.c]=(byCat[x.c]||0)+x.a;});
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Left to spend: <b>$'+(budget-spent).toLocaleString()+'</b></p><p>Budget: $'+budget.toLocaleString()+' · Spent: <b>$'+spent.toLocaleString()+'</b></p>'
    +Object.keys(byCat).map(function(c){return '<p>'+c+': $'+byCat[c].toLocaleString()+'</p>';}).join('')
    +(w.length?'<hr>'+w.map(function(x){return '<p>'+x.n+' — $'+x.a.toLocaleString()+' ('+x.c+')</p>';}).join(''):'')
    +(spent>budget?'<p><b>Over budget by $'+(spent-budget).toLocaleString()+' — trim something.</b></p>':'');
  document.getElementById('out').style.display='block';}
renderWB();

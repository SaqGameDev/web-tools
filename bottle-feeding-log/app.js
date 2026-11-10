
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BO(){try{return JSON.parse(localStorage.getItem('wt_bottles')||'[]');}catch(e){return [];}}
function bottleTotal(bottles){return bottles.reduce(function(n,b){return n+b.amount;},0);}
function addBottle(){var amount=parseFloat(document.getElementById('amount').value);
  if(isNaN(amount)){alert('Enter an amount.');return;}
  var a=BO(); a.push({amount:amount, time:new Date().toISOString().slice(0,16).replace('T',' ')});
  localStorage.setItem('wt_bottles', JSON.stringify(a)); renderBottles();}
function clearBottles(){if(confirm('Clear the log?')){localStorage.removeItem('wt_bottles'); renderBottles();}}
function renderBottles(){var a=BO();
  document.getElementById('out').innerHTML='<h3>BOTTLE FEEDING — '+a.length+' bottle(s), '+bottleTotal(a)+' ml total</h3>'
    +a.map(function(b){return '<p>'+b.amount+' ml ('+b.time+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBottles();

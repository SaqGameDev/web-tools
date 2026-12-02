
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CO(){try{return JSON.parse(localStorage.getItem('wt_crypto')||'[]');}catch(e){return [];}}
function addCoin(){var coin=document.getElementById('coin').value.trim().toUpperCase();
  var amt=+document.getElementById('camt').value||0, buy=+document.getElementById('cbuy').value||0, cur=+document.getElementById('ccur').value||0;
  if(!coin||!amt){alert('Enter a coin and amount.');return;}
  var c=CO(); c.push({coin:coin,amt:amt,buy:buy,cur:cur}); localStorage.setItem('wt_crypto', JSON.stringify(c));
  document.getElementById('coin').value=''; document.getElementById('camt').value=''; document.getElementById('cbuy').value=''; document.getElementById('ccur').value='';
  renderCoins();}
function clearCoins(){if(confirm('Delete the whole portfolio?')){localStorage.removeItem('wt_crypto'); renderCoins();}}
function renderCoins(){var c=CO();
  var val=c.reduce(function(s,x){return s+x.amt*x.cur;},0), cost=c.reduce(function(s,x){return s+x.amt*x.buy;},0);
  var gain=val-cost;
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:4px 0">Portfolio value: $'+val.toLocaleString(undefined,{maximumFractionDigits:2})+'</p>'
    +c.map(function(x){var v=x.amt*x.cur, g=v-x.amt*x.buy; return '<p>'+x.coin+' — '+x.amt+' × $'+x.cur+' = $'+v.toFixed(2)+' ('+(g>=0?'+':'')+'$'+g.toFixed(2)+')</p>';}).join('')
    +'<p>Total gain/loss: <b>'+(gain>=0?'+':'')+'$'+gain.toFixed(2)+'</b></p>';
  document.getElementById('out').style.display='block';}
renderCoins();

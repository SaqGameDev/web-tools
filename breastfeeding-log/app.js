
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function BF(){try{return JSON.parse(localStorage.getItem('wt_feeds')||'[]');}catch(e){return [];}}
function addFeed(){var minutes=parseFloat(document.getElementById('minutes').value);
  if(isNaN(minutes)){alert('Enter minutes.');return;}
  var a=BF(); a.push({side:document.getElementById('side').value, minutes:minutes, time:new Date().toISOString().slice(0,16).replace('T',' ')});
  localStorage.setItem('wt_feeds', JSON.stringify(a)); renderFeeds();}
function clearFeeds(){if(confirm('Clear the log?')){localStorage.removeItem('wt_feeds'); renderFeeds();}}
function renderFeeds(){var a=BF();
  var total=a.reduce(function(n,f){return n+f.minutes;},0);
  var last=a.length?a[a.length-1]:null;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BREASTFEEDING — '+a.length+' feed(s), '+m(total,0)+' minutes total</h3>'
    +(last?'<p>Last feed: '+last.side+' side, '+m(last.minutes,0)+' minutes ('+last.time+'). Next time, start on the '+(last.side==='Left'?'right':'left')+' side.</p>':'')
    +a.map(function(f){return '<p>'+f.side+' — '+m(f.minutes,0)+' minutes ('+f.time+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFeeds();

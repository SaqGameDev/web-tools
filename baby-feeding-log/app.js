
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FL(){try{return JSON.parse(localStorage.getItem('wt_feeds')||'[]');}catch(e){return [];}}
function addFeed(){var t=document.getElementById('time').value||new Date().toTimeString().slice(0,5);
  var f=FL(); f.push({t:t, type:document.getElementById('type').value, a:document.getElementById('amount').value||''});
  localStorage.setItem('wt_feeds', JSON.stringify(f));
  document.getElementById('amount').value=''; renderFL();}
function clearFeeds(){if(confirm('Clear the whole feeding log?')){localStorage.removeItem('wt_feeds'); renderFL();}}
function renderFL(){var f=FL();
  var last=f.length?f[f.length-1]:null;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+f.length+' feed(s) logged</h3>'
    +(last?'<p>Last feed: <b>'+last.t+'</b> — '+last.type+(last.a?' ('+last.a+')':'')+'</p>':'<p>No feeds logged yet.</p>')
    +f.slice(-5).reverse().map(function(x){return '<p>'+x.t+' — '+x.type+(x.a?' ('+x.a+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFL();

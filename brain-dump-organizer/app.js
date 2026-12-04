
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BD(){try{return JSON.parse(localStorage.getItem('wt_braindump')||'[]');}catch(e){return [];}}
function addThought(){var t=document.getElementById('thought').value.trim();
  if(!t){alert('Enter a thought.');return;}
  var b=BD(); b.push({t:t, bucket:document.getElementById('bucket').value});
  localStorage.setItem('wt_braindump', JSON.stringify(b));
  document.getElementById('thought').value=''; renderBD();}
function clearThoughts(){if(confirm('Clear the whole dump?')){localStorage.removeItem('wt_braindump'); renderBD();}}
function renderBD(){var b=BD();
  function bucket(name){var items=b.filter(function(x){return x.bucket===name;});
    return '<h3>'+name.toUpperCase()+' ('+items.length+')</h3>'+items.map(function(x){return '<p>• '+x.t+'</p>';}).join('');}
  document.getElementById('out').innerHTML='<p style="font-size:24px"><b>'+b.length+' thought(s) sorted</b></p>'+bucket('Do')+bucket('Delegate')+bucket('Defer')+bucket('Delete');
  document.getElementById('out').style.display='block';}
renderBD();

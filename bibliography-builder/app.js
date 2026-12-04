
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BB(){try{return JSON.parse(localStorage.getItem('wt_bib')||'[]');}catch(e){return [];}}
function addRef(){var a=document.getElementById('author').value.trim(), t=document.getElementById('title').value.trim();
  if(!a||!t){alert('Enter an author and a title.');return;}
  var b=BB(); b.push({a:a, y:document.getElementById('year').value||'n.d.', t:t, s:document.getElementById('style').value});
  localStorage.setItem('wt_bib', JSON.stringify(b));
  document.getElementById('author').value=''; document.getElementById('title').value=''; renderBB();}
function clearRefs(){if(confirm('Clear the whole list?')){localStorage.removeItem('wt_bib'); renderBB();}}
function renderBB(){var b=BB().sort(function(x,y){return x.a<y.a?-1:1;});
  var rows=b.map(function(x){return x.s==='APA'?'<p>'+x.a+' ('+x.y+'). <i>'+x.t+'</i>.</p>':'<p>'+x.a+'. "'+x.t+'." '+x.y+'.</p>';}).join('');
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">BIBLIOGRAPHY — '+b.length+' reference(s)</h3>'+rows;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=b.length?'inline-block':'none';}
renderBB();

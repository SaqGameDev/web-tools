
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PC(){try{return JSON.parse(localStorage.getItem('wt_proscons')||'{"pros":[],"cons":[]}');}catch(e){return {pros:[],cons:[]};}}
function addPro(){var p=document.getElementById('pro').value.trim();
  if(!p){alert('Enter a pro.');return;}
  var d=PC(); d.pros.push(p); localStorage.setItem('wt_proscons', JSON.stringify(d));
  document.getElementById('pro').value=''; renderPC();}
function addCon(){var c=document.getElementById('con').value.trim();
  if(!c){alert('Enter a con.');return;}
  var d=PC(); d.cons.push(c); localStorage.setItem('wt_proscons', JSON.stringify(d));
  document.getElementById('con').value=''; renderPC();}
function clearPC(){if(confirm('Clear the whole list?')){localStorage.removeItem('wt_proscons'); renderPC();}}
function renderPC(){var d=PC();
  var dec=document.getElementById('decision').value||'Your decision';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+dec+' — '+d.pros.length+' pros, '+d.cons.length+' cons</h3>'
    +'<p><b>Pros:</b></p>'+d.pros.map(function(x){return '<p>+ '+x+'</p>';}).join('')
    +'<p><b>Cons:</b></p>'+d.cons.map(function(x){return '<p>− '+x+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPC();

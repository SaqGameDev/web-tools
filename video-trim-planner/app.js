
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VT(){try{return JSON.parse(localStorage.getItem('wt_cuts')||'[]');}catch(e){return [];}}
function keptDuration(duration, cuts){var cut=cuts.reduce(function(n,c){return n+(c.to-c.from);},0); return Math.max(0, Math.round((duration-cut)*100)/100);}
function addCut(){var from=parseFloat(document.getElementById('from').value);
  var to=parseFloat(document.getElementById('to').value);
  if(isNaN(from)||isNaN(to)||to<=from){alert('Enter a valid cut range (to must be after from).');return;}
  var a=VT(); a.push({from:from, to:to});
  localStorage.setItem('wt_cuts', JSON.stringify(a));
  document.getElementById('from').value=''; document.getElementById('to').value=''; renderCuts();}
function clearCuts(){if(confirm('Clear all cuts?')){localStorage.removeItem('wt_cuts'); renderCuts();}}
function renderCuts(){var a=VT();
  var duration=parseFloat(document.getElementById('duration').value)||0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRIM PLAN — '+duration+'s video</h3>'
    +'<p>Kept: '+keptDuration(duration, a)+'s after '+a.length+' cut(s).</p>'
    +a.map(function(c,i){return '<p>Cut '+(i+1)+': remove '+c.from+'s–'+c.to+'s ('+(c.to-c.from)+'s)</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCuts();

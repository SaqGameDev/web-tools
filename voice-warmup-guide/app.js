
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WARMUP=[{name:'Hum on a low note', mins:2},{name:'Lip trills, up and down', mins:2},{name:'Tongue twisters, slow then fast', mins:3},{name:'Read a paragraph aloud', mins:3},{name:'Hum the first song line', mins:2}];
function warmupTotal(steps){return steps.reduce(function(n,s){return n+s.mins;},0);}
function renderWarmup(){
  var done=JSON.parse(localStorage.getItem('wt_warmup')||'[]');
  document.getElementById('steps').innerHTML=WARMUP.map(function(s,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Warmup step: '+s.name+'" '+(on?'checked':'')+' onchange="toggleWarmup('+i+')"> '+s.name+' — '+s.mins+' min</label>';
  }).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VOICE WARMUP — '+warmupTotal(WARMUP)+' min total</h3><p>'+done.length+' of '+WARMUP.length+' steps done.'+(done.length===WARMUP.length?' Your voice is ready.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleWarmup(i){
  var done=JSON.parse(localStorage.getItem('wt_warmup')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_warmup', JSON.stringify(done));
  renderWarmup();
}
function resetWarmup(){localStorage.removeItem('wt_warmup'); renderWarmup();}
renderWarmup();


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcIns(){
  var pa=+document.getElementById('pa').value||0, da=+document.getElementById('da').value||0;
  var pb=+document.getElementById('pb').value||0, db=+document.getElementById('db').value||0;
  var claims=+document.getElementById('claims').value||0;
  var costA=pa+claims*da, costB=pb+claims*db;
  document.getElementById('out').innerHTML='Option A expected yearly cost: <b>$'+costA.toFixed(0)+'</b> ($'+pa+' premium + '+claims+' × $'+da+' deductible)<br>Option B expected yearly cost: <b>$'+costB.toFixed(0)+'</b> ($'+pb+' premium + '+claims+' × $'+db+' deductible)<p style="font-size:20px;margin:12px 0 0"><b>'+(costA<costB?'Option A wins by $'+(costB-costA).toFixed(0)+'/year.':'Option B wins by $'+(costA-costB).toFixed(0)+'/year.')+'</b></p><span class="muted">With 0 claims, A costs $'+pa+' and B costs $'+pb+' — the cheap premium wins only if you rarely claim.</span>';
  document.getElementById('out').style.display='block';
}

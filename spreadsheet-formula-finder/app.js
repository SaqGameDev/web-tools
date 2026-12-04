
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FORMULAS={sum:'SUM(A1:A10) — adds A1 to A10.', average:'AVERAGE(A1:A10) — averages A1 to A10.', count:'COUNT(A1:A10) — counts numbers in A1 to A10.', lookup:'VLOOKUP(A1, B1:C10, 2, FALSE) — looks A1 up in B1:C10.', if:'IF(A1>100, "Big", "Small") — Big when A1 is over 100.'};
function formulaFor(task){return FORMULAS[task]||'Pick a task to see its formula.';}
function findFormula(){
  var task=document.getElementById('task').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FORMULA</h3><p>='+formulaFor(task)+'</p>';
  document.getElementById('out').style.display='block';
}

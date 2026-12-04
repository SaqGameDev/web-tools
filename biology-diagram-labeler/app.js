
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CELL_JOBS={nucleus:'control', cytoplasm:'jelly', membrane:'border', mitochondria:'energy'};
function labelCorrect(part, job){return CELL_JOBS[part]===job;}
function checkLabel(){
  var part=document.getElementById('part').value;
  var job=document.getElementById('job').value;
  var ok=labelCorrect(part, job);
  document.getElementById('out').innerHTML='<h3>DIAGRAM — ANIMAL CELL</h3><p style="font-size:24px">'+(ok?'Correct! The '+part+' '+({control:'controls the cell', jelly:'is the jelly where reactions happen', border:'controls what enters and leaves', energy:'releases energy'})[job]+'.':'Not quite — check what the '+part+' does and try again.')+'</p>';
  document.getElementById('out').style.display='block';
}

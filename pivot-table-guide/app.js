
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pivotSteps(topic){
  return [
   'Put your '+topic+' data in a table with headers',
   'Select the data, then Insert > PivotTable',
   'Drag the grouping field to Rows',
   'Drag the numbers to Values and pick Sum',
   'Read the summary — sort it biggest first',
  ];
}
function showPivotSteps(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in what you are summarising.');return;}
  var steps=pivotSteps(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PIVOT TABLE — '+topic+'</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}

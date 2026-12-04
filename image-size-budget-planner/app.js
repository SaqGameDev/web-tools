
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function imageBudget(count, avg){return count*avg;}
function showImageBudget(){
  var count=parseFloat(document.getElementById('count').value);
  var avg=parseFloat(document.getElementById('avg').value);
  if(isNaN(count)||isNaN(avg)){alert('Fill in image count and average size.');return;}
  document.getElementById('out').innerHTML='<h3>IMAGE BUDGET</h3><p style="font-size:24px">'+m(count,0,2)+' images at '+m(avg,0,2)+' KB — total <b>'+m(imageBudget(count, avg),0,2)+' KB</b>.</p>';
  document.getElementById('out').style.display='block';
}

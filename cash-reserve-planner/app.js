
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcReserve(){
  var exp=+document.getElementById('exp').value||0, months=+document.getElementById('months').value||0;
  var have=+document.getElementById('have').value||0, add=+document.getElementById('add').value||0;
  if(exp<=0||months<=0){alert('Enter expenses and months of cover.');return;}
  var target=exp*months, gap=Math.max(0,target-have), covered=have/exp;
  var eta=add>0?Math.ceil(gap/add):Infinity;
  document.getElementById('out').innerHTML='Reserve target ('+months+' months): <b>$'+target.toLocaleString()+'</b><br>You have: $'+have.toLocaleString()+' — that covers <b>'+covered.toFixed(1)+' months</b><br>'+(gap>0?'Gap: <b>$'+gap.toLocaleString()+'</b><br>At $'+add+'/month you close it in <b>'+eta+' months</b>.':'<b>Reserve is fully funded.</b>');
  document.getElementById('out').style.display='block';
}

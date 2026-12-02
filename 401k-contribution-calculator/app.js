
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calc401k(){
  var sal=+document.getElementById('sal').value||0, mine=(+document.getElementById('mine').value||0)/100;
  var match=(+document.getElementById('match').value||0)/100, cap=(+document.getElementById('cap').value||0)/100;
  var yrs=+document.getElementById('years').value||0, r=(+document.getElementById('ret').value||0)/100;
  if(sal<=0||yrs<=0){alert('Enter a salary and years.');return;}
  var myYear=sal*mine, matchYear=sal*Math.min(mine,cap)*match;
  var missed=sal*Math.max(0,cap-mine)*match;
  var yearly=myYear+matchYear, n=12, f=Math.pow(1+r/n,n*yrs);
  var fv=r>0 ? yearly/12*(f-1)/(r/n) : yearly*yrs;
  document.getElementById('out').innerHTML='You put in: <b>$'+myYear.toFixed(0)+'/yr</b><br>Employer adds: <b>$'+matchYear.toFixed(0)+'/yr</b><br>Total in per year: <b>$'+yearly.toFixed(0)+'</b><p style="font-size:24px;margin:12px 0 0">Projected at retirement: <b>$'+fv.toFixed(0)+'</b></p>'
    +(missed>0?'<p><b>You are leaving $'+missed.toFixed(0)+'/yr of free match money behind.</b> Raising your contribution to '+((cap*100).toFixed(0))+'% gets all of it.</p>':'<p><b>You get the full employer match. Nothing left on the table.</b></p>');
  document.getElementById('out').style.display='block';
}

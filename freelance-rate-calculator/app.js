
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRate(){
  var sal=+document.getElementById('salary').value||0, hrs=+document.getElementById('hrs').value||0;
  var wks=+document.getElementById('weeks').value||0, exp=+document.getElementById('exp').value||0;
  var tb=(+document.getElementById('taxb').value||0)/100;
  if(!hrs||!wks){alert('Enter billable hours and working weeks.');return;}
  var need=(sal+exp)*(1+tb), billable=hrs*wks, hourly=need/billable;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Charge at least: <b>$'+hourly.toFixed(2)+'/hour</b></p>Day rate (8h): <b>$'+(hourly*8).toFixed(2)+'</b><br>Weekly (at '+hrs+' billable h): <b>$'+(hourly*hrs).toFixed(2)+'</b><br><br><span class="muted">That covers $'+sal.toLocaleString()+' income + $'+exp.toLocaleString()+' expenses + '+(tb*100)+'% tax/buffer, across '+billable+' billable hours.</span>';
  document.getElementById('out').style.display='block';
}

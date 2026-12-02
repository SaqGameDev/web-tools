
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convS2H(){
  var sal=+document.getElementById('sal').value||0, hrs=+document.getElementById('hrs').value||0;
  var wks=+document.getElementById('weeks').value||0;
  if(sal<=0||hrs<=0||wks<=0){alert('Enter salary, hours and weeks.');return;}
  var hourly=sal/(hrs*wks);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">$'+sal.toLocaleString()+'/year = <b>$'+hourly.toFixed(2)+'/hour</b></p>Per day (8h): <b>$'+(hourly*8).toFixed(2)+'</b><br>Per minute: <b>$'+(hourly/60).toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}

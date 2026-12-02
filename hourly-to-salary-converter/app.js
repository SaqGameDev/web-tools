
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convH2S(){
  var rate=+document.getElementById('rate').value||0, hrs=+document.getElementById('hrs').value||0;
  var wks=+document.getElementById('weeks').value||0;
  if(rate<=0||hrs<=0||wks<=0){alert('Enter rate, hours and weeks.');return;}
  var yearly=rate*hrs*wks;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">$'+rate+'/hour = <b>$'+yearly.toLocaleString(undefined,{maximumFractionDigits:2})+' per year</b></p>Per month: <b>$'+(yearly/12).toFixed(2)+'</b><br>Per week: <b>$'+(rate*hrs).toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}

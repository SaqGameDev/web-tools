
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcHomeOffice(){
  var home=+document.getElementById('home').value||0, office=+document.getElementById('office').value||0;
  var costs=+document.getElementById('costs').value||0;
  if(home<=0||office<=0){alert('Enter home and office sizes.');return;}
  var pct=office/home*100;
  var simplified=Math.min(office,300)*5, actual=costs*(office/home);
  document.getElementById('out').innerHTML='Office is <b>'+pct.toFixed(1)+'%</b> of your home.<br>Simplified method: <b>$'+simplified.toFixed(2)+'</b> ('+Math.min(office,300)+' sq ft × $5)<br>Actual method: <b>$'+actual.toFixed(2)+'</b> ('+pct.toFixed(1)+'% of $'+costs.toLocaleString()+')<br><b>Best for you: '+(simplified>actual?'simplified ($'+simplified.toFixed(2)+')':'actual ($'+actual.toFixed(2)+')')+'</b>';
  document.getElementById('out').style.display='block';
}

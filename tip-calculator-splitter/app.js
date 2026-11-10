
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcTip(){
  var bill=+document.getElementById('bill').value||0, tip=+document.getElementById('tip').value||0;
  var ppl=+document.getElementById('people').value||1;
  if(bill<=0||ppl<1){alert('Enter a bill and number of people.');return;}
  var tipAmt=bill*tip/100, total=bill+tipAmt, each=total/ppl;
  if(document.getElementById('round').value==='yes') each=Math.ceil(each);
  document.getElementById('out').innerHTML='Tip: <b>$'+tipAmt.toFixed(2)+'</b><br>Total with tip: <b>$'+total.toFixed(2)+'</b><br>Each of '+ppl+' pays: <b>$'+each.toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}

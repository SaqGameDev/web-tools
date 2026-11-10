
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPropTax(){
  var value=+document.getElementById('value').value||0, rate=(+document.getElementById('rate').value||0)/100;
  if(value<=0){alert('Enter the home value.');return;}
  var annual=value*rate;
  document.getElementById('out').innerHTML='Annual property tax: <b>$'+annual.toLocaleString()+'/yr</b><br>That is <b>$'+(annual/12).toFixed(2)+'/month</b> on top of your mortgage.<br><span class="muted">Add this to your monthly housing cost before you decide what you can afford.</span>';
  document.getElementById('out').style.display='block';
}

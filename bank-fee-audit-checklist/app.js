
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FEES=[['Monthly maintenance fee',10],['ATM fee (other banks)',3],['Overdraft fee',35],['Paper statement fee',5],['Wire transfer fee',25],['Foreign transaction fee',3],['Minimum balance fee',12],['Replacement card fee',10],['Account inactivity fee',5],['Cheque book fee',15]];
(function(){document.getElementById('fees').innerHTML=FEES.map(function(f,i){
  return '<label><input type="checkbox" class="fc" data-amt="'+f[1]+'" style="width:auto"> '+f[0]+' — $<input type="number" class="fa" value="'+f[1]+'" aria-label="Monthly amount in dollars for '+f[0]+'" min="0" step="any" style="width:90px;display:inline"> / month</label>';}).join('');})();
function auditFees(){
  var total=0, picked=[];
  document.querySelectorAll('.fc').forEach(function(c,i){
    if(c.checked){var amt=+document.querySelectorAll('.fa')[i].value||0; total+=amt; picked.push(FEES[i][0]+' $'+amt+'/mo');}});
  document.getElementById('out').innerHTML=picked.length?('<h3>You pay <b>$'+total.toFixed(2)+'/month — $'+(total*12).toFixed(2)+'/year</b> in bank fees</h3>'+picked.map(function(p){return '<p>'+p+'</p>';}).join('')+'<p><b>Ask your bank about a no-fee account, or switch — $'+(total*12).toFixed(2)+'/yr is real money.</b></p>'):'Tick the fees your bank charges first.';
  document.getElementById('out').style.display='block';
}

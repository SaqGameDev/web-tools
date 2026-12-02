
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pay(P,r,n){return P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function calcRefi(){
  var bal=+document.getElementById('bal').value||0;
  var cr=(+document.getElementById('crate').value||0)/100/12, cn=(+document.getElementById('cyears').value||0)*12;
  var nr=(+document.getElementById('nrate').value||0)/100/12, nn=(+document.getElementById('nyears').value||0)*12;
  var costs=+document.getElementById('costs').value||0;
  if(bal<=0||cn<=0||nn<=0){alert('Enter balance and terms.');return;}
  var mOld=pay(bal,cr,cn), mNew=pay(bal,nr,nn);
  var saveMo=mOld-mNew, breakEven=saveMo>0?costs/saveMo:Infinity;
  var totOld=mOld*cn, totNew=mNew*nn+costs;
  document.getElementById('out').innerHTML='Current payment: <b>$'+mOld.toFixed(2)+'/mo</b> — total remaining <b>$'+totOld.toFixed(0)+'</b><br>New payment: <b>$'+mNew.toFixed(2)+'/mo</b> — total with costs <b>$'+totNew.toFixed(0)+'</b><br>Monthly saving: <b>$'+saveMo.toFixed(2)+'</b><br>'
    +(saveMo>0?('Break-even on closing costs: <b>'+breakEven.toFixed(1)+' months</b><br>'+(totNew<totOld?'<p style="font-size:20px;margin:12px 0 0"><b>Refinancing saves $'+(totOld-totNew).toFixed(0)+' overall.</b></p>':'<p style="font-size:20px;margin:12px 0 0"><b>Lower payment, but you pay $'+(totNew-totOld).toFixed(0)+' MORE overall</b> — the longer term restarts the interest clock.</p>')):'<p style="font-size:20px;margin:12px 0 0"><b>The new payment is higher — refinancing does not help at this rate.</b></p>');
  document.getElementById('out').style.display='block';
}

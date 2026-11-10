
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDisc(){
  var price=+document.getElementById('price').value||0, disc=(+document.getElementById('disc').value||0)/100;
  var qty=+document.getElementById('qty').value||1;
  if(price<=0){alert('Enter an original price.');return;}
  var sale=price*(1-disc), save=price-sale;
  document.getElementById('out').innerHTML='Sale price each: <b>$'+sale.toFixed(2)+'</b><br>You save: <b>$'+save.toFixed(2)+'</b> per item ('+((disc*100).toFixed(0))+'%)<br>Total for '+qty+': <b>$'+(sale*qty).toFixed(2)+'</b> (was $'+(price*qty).toFixed(2)+')';
  document.getElementById('out').style.display='block';
}

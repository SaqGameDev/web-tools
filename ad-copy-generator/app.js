
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeAdCopy(){
  var product=document.getElementById('product').value.trim();
  var price=document.getElementById('price').value;
  var benefit=document.getElementById('benefit').value.trim();
  if(!product||!price||!benefit){alert('Fill in product, price and benefit.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">AD COPY</h3><p><b>'+product+'</b> — '+benefit+'. Only '+price+'. Try it now.</p>';
  document.getElementById('out').style.display='block';
}

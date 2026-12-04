
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeBarcode(){
  var code=document.getElementById('code').value.trim();
  if(!code){alert('Fill in the product code.');return;}
  var img='https://barcode.tec-it.com/barcode.ashx?data='+encodeURIComponent(code)+'&code=Code128';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BARCODE — '+code+'</h3><p><img src="'+img+'" alt="Barcode for '+code+'"></p>';
  document.getElementById('out').style.display='block';
}

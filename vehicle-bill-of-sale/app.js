
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function makeVehicleBill(){
  var seller=document.getElementById('seller').value.trim();
  var buyer=document.getElementById('buyer').value.trim();
  var vehicle=document.getElementById('vehicle').value.trim();
  var vin=document.getElementById('vin').value.trim();
  var price=document.getElementById('price').value;
  if(!seller||!buyer||!vehicle||!vin||!price){alert('Fill in seller, buyer, vehicle, VIN and price.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VEHICLE BILL OF SALE (DRAFT)</h3><p><b>'+seller+'</b> sells <b>'+vehicle+'</b> (VIN '+vin+') to <b>'+buyer+'</b> for '+m(price,2)+'.</p><p>Ownership passes on payment. Signed by the seller and the buyer.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

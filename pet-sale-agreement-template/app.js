
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePet(){
  var seller=document.getElementById('seller').value.trim();
  var buyer=document.getElementById('buyer').value.trim();
  var pet=document.getElementById('pet').value.trim();
  var price=document.getElementById('price').value;
  if(!seller||!buyer||!pet||!price){alert('Fill in seller, buyer, pet and price.');return;}
  document.getElementById('out').innerHTML='<h3>PET SALE AGREEMENT (DRAFT)</h3><p><b>'+seller+'</b> sells <b>'+pet+'</b> to <b>'+buyer+'</b> for '+price+'.</p><p>The pet is healthy at the time of sale and has had its first vaccinations. The buyer has 7 days to have the pet checked by a vet.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

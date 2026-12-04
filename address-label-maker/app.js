
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function addressLabel(name, street, city){
  return name+'\n'+street+'\n'+city;
}
function makeAddressLabel(){
  var name=document.getElementById('name').value.trim();
  var street=document.getElementById('street').value.trim();
  var city=document.getElementById('city').value.trim();
  if(!name||!street||!city){alert('Fill in name, street and city.');return;}
  document.getElementById('out').innerHTML='<h3>ADDRESS LABEL</h3><p style="font-size:24px">'+addressLabel(name, street, city).replace(/\n/g,'<br>')+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

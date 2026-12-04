
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function makeProposal(){
  var name=document.getElementById('name').value.trim();
  var client=document.getElementById('client').value.trim();
  var project=document.getElementById('project').value.trim();
  var price=document.getElementById('price').value;
  if(!name||!client||!project||!price){alert('Fill in name, client, project and price.');return;}
  document.getElementById('out').innerHTML='<h3>PROPOSAL (DRAFT)</h3><p>Dear '+client+',</p><p style="font-size:24px">I, <b>'+name+'</b>, propose '+project+' for '+m(parseFloat(price),2)+'.</p><p>Delivery in 2 weeks, with one round of changes included.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

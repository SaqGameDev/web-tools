
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pickLicense(need){
  if(need==='patent'){return 'Apache-2.0 — permissive, with a patent grant.';}
  if(need==='copyleft'){return 'GPL-3.0 — copyleft: changes must stay open source.';}
  return 'MIT — permissive: anyone can use it, even commercially, with credit.';
}
function pickLicenseUI(){
  var need=document.getElementById('need').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LICENCE</h3><p>'+pickLicense(need)+'</p>';
  document.getElementById('out').style.display='block';
}

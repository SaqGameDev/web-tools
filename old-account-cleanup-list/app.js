
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadOldAccounts(){try{return JSON.parse(localStorage.getItem('wt_oldaccounts')||'[]');}catch(e){return [];}}
function countAccounts(){return loadOldAccounts().length;}
function addOldAccount(){
  var account=document.getElementById('account').value.trim();
  if(!account){alert('Type the old account to close.');return;}
  var list=loadOldAccounts(); list.push(account);
  localStorage.setItem('wt_oldaccounts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>OLD ACCOUNT CLEANUP</h3><p style="font-size:24px">'+list.length+' account(s) to close.</p><p>Latest: '+account+'.</p>';
  document.getElementById('out').style.display='block';
}

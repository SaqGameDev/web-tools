
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FOLDER_NAMES={photos:'Photos/', docs:'Documents/', games:'Games/', music:'Music/', videos:'Videos/', work:'Work/', receipts:'Receipts/'};
function folderPlan(kinds){
  return kinds.map(function(k){
    var key=k.trim().toLowerCase();
    return FOLDER_NAMES[key]||(key.charAt(0).toUpperCase()+key.slice(1)+'/');
  });
}
function makeFolderPlan(){
  var kinds=document.getElementById('kinds').value.split(',').map(function(k){return k.trim();}).filter(function(k){return k;});
  if(!kinds.length){alert('List what you store.');return;}
  var folders=folderPlan(kinds);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FOLDER PLAN</h3><ol><li>'+folders.join('</li><li>')+'</li></ol><p>Sort every file into its folder, then delete the duplicates.</p>';
  document.getElementById('out').style.display='block';
}

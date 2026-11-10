
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function findDuplicates(csv){
  var seen={}, dups=[];
  csv.split('\n').map(function(l){return l.trim();}).filter(function(l){return l;}).forEach(function(l){
    if(seen[l]){if(dups.indexOf(l)===-1){dups.push(l);}}
    else{seen[l]=true;}
  });
  return dups;
}
function findDuplicatesUI(){
  var csv=document.getElementById('input').value;
  if(!csv.trim()){alert('Paste some CSV.');return;}
  var dups=findDuplicates(csv);
  document.getElementById('out').innerHTML='<h3>DUPLICATES</h3><p>'+(dups.length?dups.length+' duplicate row(s): '+dups.join(', '):'No duplicates found.')+'</p>';
  document.getElementById('out').style.display='block';
}

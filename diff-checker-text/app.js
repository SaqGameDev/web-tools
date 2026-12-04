
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function diffLines(a, b){
  var al=a.split('\n'), bl=b.split('\n');
  var removed=[], added=[];
  al.forEach(function(line){if(bl.indexOf(line)===-1){removed.push(line);}});
  bl.forEach(function(line){if(al.indexOf(line)===-1){added.push(line);}});
  return {removed:removed, added:added};
}
function diffTextUI(){
  var a=document.getElementById('a').value;
  var b=document.getElementById('b').value;
  if(!a||!b){alert('Fill in both texts.');return;}
  var d=diffLines(a, b);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DIFF</h3><p>Removed: '+(d.removed.join(', ')||'none')+'</p><p>Added: '+(d.added.join(', ')||'none')+'</p>';
  document.getElementById('out').style.display='block';
}

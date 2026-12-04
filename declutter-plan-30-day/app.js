
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function declutterTask(day){
  if(day<=5)return 'One drawer — empty it, keep what you use, bag the rest.';
  if(day<=10)return 'One shelf — clear it completely, then put back only what belongs.';
  if(day<=15)return 'One cupboard — check every expiry date and toss what is gone.';
  if(day<=20)return 'One bag of clothes — try everything on, keep what fits and you wear.';
  if(day<=25)return 'One box of papers — shred what is old, file what matters.';
  if(day<=29)return 'One room surface — clear every flat surface, wipe it down.';
  return 'Celebrate — walk the whole home and enjoy the clear space.';
}
function showDeclutter(){
  var day=parseInt(document.getElementById('day').value,10);
  if(isNaN(day)||day<1||day>30){alert('Enter a day from 1 to 30.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DECLUTTER — DAY '+day+' OF 30</h3><p>'+declutterTask(day)+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

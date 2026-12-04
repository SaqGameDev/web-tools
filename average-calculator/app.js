
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function average(nums){
  var total=0;
  nums.forEach(function(n){total+=n;});
  return Math.round(total/nums.length*100)/100;
}
function showAverage(){
  var nums=document.getElementById('nums').value.split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
  if(nums.length===0){alert('Enter numbers separated by commas.');return;}
  document.getElementById('out').innerHTML='<h3>AVERAGE</h3><p style="font-size:24px">The average of '+nums.length+' number(s) is <b>'+average(nums)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}

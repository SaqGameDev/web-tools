
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function isLeapYear(year){
  return (year%4===0 && year%100!==0) || year%400===0;
}
function showLeap(){
  var year=parseInt(document.getElementById('year').value,10);
  if(isNaN(year)){alert('Enter a year.');return;}
  var verdict=isLeapYear(year) ? 'Yes — '+year+' is a leap year with 366 days.' : 'No — '+year+' is not a leap year, it has 365 days.';
  document.getElementById('out').innerHTML='<h3>LEAP YEAR CHECK</h3><p style="font-size:24px">'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}

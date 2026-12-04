
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function zodiacSign(month, day){
  var bounds=[[1,20,'Aquarius'],[2,19,'Pisces'],[3,21,'Aries'],[4,20,'Taurus'],[5,21,'Gemini'],[6,21,'Cancer'],[7,23,'Leo'],[8,23,'Virgo'],[9,23,'Libra'],[10,23,'Scorpio'],[11,22,'Sagittarius'],[12,22,'Capricorn']];
  var sign='Capricorn';
  for(var i=0;i<bounds.length;i++){
    if(month>bounds[i][0] || (month===bounds[i][0] && day>=bounds[i][1])){sign=bounds[i][2];}
  }
  return sign;
}
function showZodiac(){
  var month=parseInt(document.getElementById('month').value,10);
  var day=parseInt(document.getElementById('day').value,10);
  if(isNaN(month)||isNaN(day)||month<1||month>12||day<1||day>31){alert('Enter a valid month and day.');return;}
  document.getElementById('out').innerHTML='<h3>YOUR ZODIAC SIGN</h3><p style="font-size:24px"><b>'+zodiacSign(month, day)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}

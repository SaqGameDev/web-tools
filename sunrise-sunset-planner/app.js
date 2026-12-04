
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function sunTimes(month){
  var table={
   1:{sunrise:'7:05',sunset:'17:15'},2:{sunrise:'6:45',sunset:'17:45'},3:{sunrise:'6:10',sunset:'18:10'},
   4:{sunrise:'5:35',sunset:'18:35'},5:{sunrise:'5:05',sunset:'19:05'},6:{sunrise:'4:50',sunset:'19:30'},
   7:{sunrise:'5:00',sunset:'19:25'},8:{sunrise:'5:20',sunset:'18:55'},9:{sunrise:'5:40',sunset:'18:20'},
   10:{sunrise:'6:00',sunset:'17:45'},11:{sunrise:'6:30',sunset:'17:20'},12:{sunrise:'6:55',sunset:'17:10'}
  };
  return table[month] || table[1];
}
function showSunTimes(){
  var month=parseInt(document.getElementById('month').value,10);
  var t=sunTimes(month);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SUNRISE AND SUNSET — ISLAMABAD</h3><p>Sunrise <b>'+t.sunrise+'</b>, sunset <b>'+t.sunset+'</b>.</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DAYS={SUN:'Sunday',MON:'Monday',TUE:'Tuesday',WED:'Wednesday',THU:'Thursday',FRI:'Friday',SAT:'Saturday'};
var MONTHS={JAN:'January',FEB:'February',MAR:'March',APR:'April',MAY:'May',JUN:'June',JUL:'July',AUG:'August',SEP:'September',OCT:'October',NOV:'November',DEC:'December'};
function explainCron(expr){
  var parts=expr.trim().split(/\s+/);
  if(parts.length!==5){return 'Not a 5-field cron expression.';}
  var minute=parts[0], hour=parts[1], dom=parts[2], month=parts[3], dow=parts[4].toUpperCase();
  var when='';
  if(minute==='0'&&hour!=='*'){when='at '+hour.padStart(2,'0')+':00';}
  else if(minute!=='*'&&hour!=='*'){when='at '+hour.padStart(2,'0')+':'+minute.padStart(2,'0');}
  else if(minute!=='*'){when='at minute '+minute+' of every hour';}
  else{when='every minute';}
  var days='';
  if(dow!=='*'){days=' on '+(DAYS[dow]||('weekday '+dow));}
  var months='';
  if(month!=='*'){months=' in '+(MONTHS[month.toUpperCase()]||month);}
  var doms='';
  if(dom!=='*'){doms=' on day '+dom+' of the month';}
  return 'Runs '+when+days+doms+months+'.';
}
function explainCronUI(){
  var expr=document.getElementById('cron').value.trim();
  if(!expr){alert('Fill in the cron expression.');return;}
  document.getElementById('out').innerHTML='<h3>CRON EXPLAINED</h3><p style="font-size:24px">'+explainCron(expr)+'</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SW={t:null, start:0, elapsed:0, laps:[], running:false};
function fmtSW(ms){var s=Math.floor(ms/1000), t=Math.floor(ms%1000/100); return Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60+'.'+t;}
function startWatch(){
  if(SW.running)return;
  SW.running=true; SW.start=Date.now()-SW.elapsed;
  SW.t=setInterval(function(){SW.elapsed=Date.now()-SW.start; document.getElementById('clock').innerText=fmtSW(SW.elapsed);},100);
}
function lapWatch(){
  if(!SW.running){alert('Start the stopwatch first.');return;}
  SW.laps.push(SW.elapsed); renderLaps();
}
function stopWatch(){clearInterval(SW.t); SW.running=false;}
function resetWatch(){clearInterval(SW.t); SW.running=false; SW.elapsed=0; SW.laps=[]; document.getElementById('clock').innerText='0:00.0'; renderLaps();}
function renderLaps(){
  document.getElementById('out').innerHTML='<h3>'+SW.laps.length+' lap(s)</h3>'
    +SW.laps.map(function(l,i){return '<p>Lap '+(i+1)+': '+fmtSW(l)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}

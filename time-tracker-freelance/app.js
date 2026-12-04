
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TT={t:null, start:0, task:''};
function SS(){try{return JSON.parse(localStorage.getItem('wt_sessions')||'[]');}catch(e){return [];}}
function startWork(){
  var task=document.getElementById('task').value.trim();
  if(!task){alert('Enter what you are working on.');return;}
  TT.task=task; TT.start=Date.now();
  document.getElementById('timer').style.display='block';
  clearInterval(TT.t); TT.t=setInterval(function(){var s=Math.floor((Date.now()-TT.start)/1000); document.getElementById('clock').innerText=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;},1000);
}
function stopWork(){
  if(!TT.start){alert('Start the timer first.');return;}
  clearInterval(TT.t);
  var mins=Math.round((Date.now()-TT.start)/60000);
  var s=SS(); s.push({t:TT.task, mins:mins}); localStorage.setItem('wt_sessions', JSON.stringify(s));
  TT.start=0; renderSS();
}
function clearSessions(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_sessions'); renderSS();}}
function renderSS(){var s=SS();
  var total=s.reduce(function(a,x){return a+x.mins;},0);
  document.getElementById('out').innerHTML='<h3>'+s.length+' session(s) — total <b>'+Math.round(total).toLocaleString('en-US')+' minutes ('+(total/60).toFixed(1)+' hours)</b></h3>'
    +s.map(function(x){return '<p>'+x.t+' — '+x.mins+' min</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSS();

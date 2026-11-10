
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CD={t:null};
function startCountdown(){
  var name=document.getElementById('name').value.trim()||'Event';
  var when=document.getElementById('when').value;
  if(!when){alert('Enter an event date and time.');return;}
  document.getElementById('event').innerText=name;
  document.getElementById('timer').style.display='block';
  clearInterval(CD.t);
  function tick(){
    var ms=new Date(when)-new Date();
    if(ms<=0){clearInterval(CD.t); document.getElementById('clock').innerText='It is here!'; return;}
    var d=Math.floor(ms/86400000), h=Math.floor(ms%86400000/3600000), m=Math.floor(ms%3600000/60000), s=Math.floor(ms%60000/1000);
    document.getElementById('clock').innerText=d+'d '+h+'h '+m+'m '+s+'s';
  }
  tick(); CD.t=setInterval(tick,1000);
}

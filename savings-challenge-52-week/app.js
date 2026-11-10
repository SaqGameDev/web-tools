
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function challenge52(){
  var base=+document.getElementById('base').value||0, dir=document.getElementById('dir').value;
  var week=+document.getElementById('week').value||0;
  if(base<=0||week<1||week>52){alert('Enter a starting amount and a week from 1 to 52.');return;}
  var amt=function(w){return dir==='up'?base*w:base*(53-w);};
  var saved=0; for(var w=1;w<=week;w++){saved+=amt(w);}
  var total=0; for(var w2=1;w2<=52;w2++){total+=amt(w2);}
  document.getElementById('out').innerHTML='This week (week '+week+') save: <b>$'+amt(week).toFixed(2)+'</b><br>Saved so far: <b>$'+saved.toFixed(2)+'</b><br>At week 52 you will have: <b>$'+total.toFixed(2)+'</b><br><span class="muted">Classic $1 start = $1,378 in a year. Small steps, real money.</span>';
  document.getElementById('out').style.display='block';
}

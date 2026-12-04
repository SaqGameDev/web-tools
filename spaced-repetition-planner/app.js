
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planReviews(){
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var d=document.getElementById('learned').value;
  if(!d){alert('Enter the date you first learned it.');return;}
  function addDays(dt,n){var x=new Date(dt); x.setDate(x.getDate()+n); return x;}
  function fmt(x){return x.toISOString().slice(0,10);}
  var base=new Date(d);
  var gaps=[1,3,7,14,30];
  var rows=gaps.map(function(g,i){return '<p>Review '+(i+1)+': <b>'+fmt(addDays(base,g))+'</b> ('+g+' day(s) after learning)</p>';}).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+topic+' — learned '+fmt(base)+'</h3>'+rows;
  document.getElementById('out').style.display='block';
}

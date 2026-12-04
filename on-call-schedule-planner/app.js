
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildOnCall(){
  var team=document.getElementById('team').value.split('\n').filter(function(x){return x.trim();});
  var s=document.getElementById('start').value, weeks=+document.getElementById('weeks').value||4;
  if(!team.length||!s){alert('Enter a team and a start date.');return;}
  function addDays(d,n){var x=new Date(d); x.setDate(x.getDate()+n); return x;}
  function fmt(d){return d.toISOString().slice(0,10);}
  var start=new Date(s);
  var rows='';
  for(var w=0;w<weeks;w++){rows+='<p><b>Week of '+fmt(addDays(start,w*7))+':</b> '+team[w%team.length].trim()+' on call</p>';}
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">ON-CALL SCHEDULE — '+weeks+' weeks</h3>'+rows;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

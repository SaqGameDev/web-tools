
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildRota(){
  var team=document.getElementById('team').value.split('\n').filter(function(x){return x.trim();});
  var week=+document.getElementById('week').value||1;
  if(!team.length){alert('Enter team members.');return;}
  var roles=['Morning','Afternoon','Night','Off'];
  var rows=team.map(function(person,i){
    var role=roles[(i+week-1)%roles.length];
    return '<p><b>'+person.trim()+':</b> '+role+'</p>';
  }).join('');
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">WEEK '+week+' ROTA</h3>'+rows+'<p class="muted">Next week, everyone moves one role along.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

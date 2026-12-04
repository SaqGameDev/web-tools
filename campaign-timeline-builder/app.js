
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeTimeline(){
  var campaign=document.getElementById('campaign').value.trim();
  var launch=document.getElementById('launch').value;
  var tasks=document.getElementById('tasks').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s;});
  if(!campaign||!launch||!tasks.length){alert('Fill in campaign, launch date and tasks.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CAMPAIGN TIMELINE — '+campaign+'</h3><p>Launch: '+launch+'.</p><ol><li>'+tasks.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}

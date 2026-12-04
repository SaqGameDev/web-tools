
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildChangelog(version, date, changes){
  return '## '+version+' — '+date+'\n'+changes.map(function(c){return '- '+c;}).join('\n');
}
function buildChangelogUI(){
  var version=document.getElementById('version').value.trim();
  var date=document.getElementById('date').value;
  var changes=document.getElementById('changes').value.split('\n').map(function(c){return c.trim();}).filter(function(c){return c;});
  if(!version||!date||!changes.length){alert('Fill in version, date and at least one change.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHANGELOG</h3><pre>'+buildChangelog(version, date, changes)+'</pre>';
  document.getElementById('out').style.display='block';
}

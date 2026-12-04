
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadContent(){try{return JSON.parse(localStorage.getItem('wt_content')||'[]');}catch(e){return [];}}
function countContent(){return loadContent().length;}
function addContent(){
  var date=document.getElementById('date').value;
  var channel=document.getElementById('channel').value;
  var topic=document.getElementById('topic').value.trim();
  if(!date||!topic){alert('Fill in date and topic.');return;}
  var list=loadContent(); list.push({date:date, channel:channel, topic:topic});
  localStorage.setItem('wt_content', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>CONTENT CALENDAR</h3><p style="font-size:24px">'+list.length+' post(s) planned.</p><p>Latest: '+date+' on '+channel+' — '+topic+'.</p>';
  document.getElementById('out').style.display='block';
}

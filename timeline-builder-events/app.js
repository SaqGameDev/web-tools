
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadTimeline(){try{return JSON.parse(localStorage.getItem('wt_timeline')||'[]');}catch(e){return [];}}
function sortEvents(events){
  return events.slice().sort(function(a,b){return a.year-b.year;});
}
function addTimelineEvent(){
  var year=parseInt(document.getElementById('year').value,10);
  var event=document.getElementById('event').value.trim();
  if(isNaN(year)||!event){alert('Fill in year and event.');return;}
  var list=loadTimeline(); list.push({year:year, event:event});
  localStorage.setItem('wt_timeline', JSON.stringify(list));
  var sorted=sortEvents(list);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TIMELINE</h3><ol><li>'+sorted.map(function(e){return e.year+' — '+e.event;}).join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}

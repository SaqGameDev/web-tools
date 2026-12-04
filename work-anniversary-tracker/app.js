
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function yearsOfService(startStr, todayStr){
  var s=new Date(startStr); var t=new Date(todayStr);
  var years=t.getFullYear()-s.getFullYear();
  if(t.getMonth()<s.getMonth()||(t.getMonth()===s.getMonth()&&t.getDate()<s.getDate())) years--;
  return years;
}
function loadAnniversaries(){try{return JSON.parse(localStorage.getItem('wt_anniversaries')||'[]');}catch(e){return [];}}
function countAnniversaries(){return loadAnniversaries().length;}
function addAnniversary(){
  var name=document.getElementById('name').value.trim();
  var start=document.getElementById('start').value;
  if(!name||!start){alert('Fill in person and start date.');return;}
  var list=loadAnniversaries(); list.push({name:name, start:start});
  localStorage.setItem('wt_anniversaries', JSON.stringify(list));
  var today=new Date().toISOString().slice(0,10);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WORK ANNIVERSARIES</h3><p>'+list.length+' person(s) tracked.</p><p>Latest: '+name+' — '+yearsOfService(start, today)+' year(s) of service.</p>';
  document.getElementById('out').style.display='block';
}

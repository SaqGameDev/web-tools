
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var AID=['Plasters (assorted sizes)','Sterile gauze and bandages','Antiseptic wipes','Medical tape','Scissors and tweezers','Disposable gloves','Pain relief tablets','Burn gel or dressing','Emergency contact card','Thermometer'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderAid(){
  var done=JSON.parse(localStorage.getItem('wt_aid')||'[]');
  document.getElementById('checks').innerHTML=AID.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="First aid item: '+c+'" '+(on?'checked':'')+' onchange="toggleAid('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, AID.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">FIRST AID KIT — '+pct+'%</h3><p>'+done.length+' of '+AID.length+' items stocked.'+(pct===100?' Kit complete.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleAid(i){
  var done=JSON.parse(localStorage.getItem('wt_aid')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_aid', JSON.stringify(done));
  renderAid();
}
function resetAid(){localStorage.removeItem('wt_aid'); renderAid();}
renderAid();

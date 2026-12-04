
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SOLO=['Someone knows my full itinerary','Hotel booked for the first night','Emergency numbers saved offline','Copies of documents kept separate','Phone charged and power bank packed','Local customs researched','Arrival transport pre-booked','Trust your gut — leave if it feels wrong'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderSolo(){
  var done=JSON.parse(localStorage.getItem('wt_solo')||'[]');
  document.getElementById('checks').innerHTML=SOLO.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Checklist item: '+c+'" '+(on?'checked':'')+' onchange="toggleSolo('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, SOLO.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">SOLO TRAVEL — '+pct+'%</h3><p>'+done.length+' of '+SOLO.length+' checks done.'+(pct===100?' Ready to travel solo.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleSolo(i){
  var done=JSON.parse(localStorage.getItem('wt_solo')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_solo', JSON.stringify(done));
  renderSolo();
}
function resetSolo(){localStorage.removeItem('wt_solo'); renderSolo();}
renderSolo();


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BEACH=['Sun cream','Towels','Water bottles','Swimwear','Hat and sunglasses','Snacks','Change of clothes','First aid basics'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderBeach(){
  var done=JSON.parse(localStorage.getItem('wt_beach')||'[]');
  document.getElementById('checks').innerHTML=BEACH.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Beach trip item: '+c+'" '+(on?'checked':'')+' onchange="toggleBeach('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, BEACH.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">BEACH TRIP — '+pct+'%</h3><p>'+done.length+' of '+BEACH.length+' items packed.'+(pct===100?' Beach ready.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleBeach(i){
  var done=JSON.parse(localStorage.getItem('wt_beach')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_beach', JSON.stringify(done));
  renderBeach();
}
function resetBeach(){localStorage.removeItem('wt_beach'); renderBeach();}
renderBeach();

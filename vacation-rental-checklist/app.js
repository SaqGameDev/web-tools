
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var RENTAL=['Photos match the listing','Location checked on a map','WiFi speed confirmed','Kitchen equipped','Check-in process clear','Cancellation policy read','Reviews read (last 6 months)','Host replies quickly'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderRental(){
  var done=JSON.parse(localStorage.getItem('wt_rental')||'[]');
  document.getElementById('checks').innerHTML=RENTAL.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Vacation rental item: '+c+'" '+(on?'checked':'')+' onchange="toggleRental('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, RENTAL.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">VACATION RENTAL — '+pct+'%</h3><p>'+done.length+' of '+RENTAL.length+' checks done.'+(pct===100?' Rental checked.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleRental(i){
  var done=JSON.parse(localStorage.getItem('wt_rental')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_rental', JSON.stringify(done));
  renderRental();
}
function resetRental(){localStorage.removeItem('wt_rental'); renderRental();}
renderRental();

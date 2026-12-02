
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var subs=[];
function addSub(){var n=document.getElementById('sname').value.trim(), c=+document.getElementById('scost').value||0;
  if(!n||!c){alert('Enter a name and monthly cost.');return;}
  subs.push({n:n,c:c,u:document.getElementById('sused').value});
  document.getElementById('sname').value=''; document.getElementById('scost').value=''; renderSubs();}
function renderSubs(){
  var total=subs.reduce(function(s,x){return s+x.c;},0);
  var waste=subs.filter(function(x){return x.u==='no';}).reduce(function(s,x){return s+x.c;},0);
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:4px 0">You pay $'+total.toFixed(2)+'/month</p><p>That is $'+(total*12).toFixed(2)+' per year.</p>'
    +subs.map(function(x){return '<p>'+x.n+' — $'+x.c.toFixed(2)+'/mo'+(x.u==='no'?' — <b>NOT USED — cancel to save $'+(x.c*12).toFixed(2)+'/yr</b>':'')+'</p>';}).join('')
    +'<p><b>Cancelling unused ones saves $'+waste.toFixed(2)+'/mo ($'+(waste*12).toFixed(2)+'/yr).</b></p>';
  document.getElementById('out').style.display='block';}

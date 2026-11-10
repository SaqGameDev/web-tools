
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareOffers(){
  var offers=document.getElementById('offers').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {b:p[0]||'Buyer', price:+p[1]||0, earnest:+p[2]||0, days:+p[3]||0, cont:+p[4]||0};});
  if(offers.length===0){alert('Enter at least one offer.');return;}
  var scored=offers.map(function(o){
    var score=o.price/1000 - o.cont*2000 - o.days*100 + o.earnest/1000;
    return {o:o, score:score};}).sort(function(a,b){return b.score-a.score;});
  document.getElementById('out').innerHTML='<h3>Best overall: <b>'+scored[0].o.b+' — $'+scored[0].o.price.toLocaleString()+'</b></h3>'
    +scored.map(function(s,i){return '<p>'+(i+1)+'. <b>'+s.o.b+'</b>: $'+s.o.price.toLocaleString()+' — earnest $'+s.o.earnest.toLocaleString()+', close in '+s.o.days+' days, '+s.o.cont+' contingencies</p>';}).join('')
    +'<p class="muted">Score rewards price and earnest money, and penalises contingencies and slow closings. The highest price does not always win.</p>';
  document.getElementById('out').style.display='block';
}

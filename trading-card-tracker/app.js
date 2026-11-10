
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadCards(){try{return JSON.parse(localStorage.getItem('wt_cards')||'[]');}catch(e){return [];}}
function cardValue(items){
  var total=0;
  items.forEach(function(i){total+=i.value;});
  return total;
}
function addCard(){
  var set=document.getElementById('set').value.trim();
  var card=document.getElementById('card').value.trim();
  var value=parseFloat(document.getElementById('value').value);
  if(!set||!card||isNaN(value)){alert('Fill in set, card and value.');return;}
  var list=loadCards(); list.push({set:set, card:card, value:value});
  localStorage.setItem('wt_cards', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>TRADING CARDS</h3><p>'+list.length+' card(s) — total value <b>'+cardValue(list)+'</b>.</p><p>Latest: '+card+' from '+set+'.</p>';
  document.getElementById('out').style.display='block';
}

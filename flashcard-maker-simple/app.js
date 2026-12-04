
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FC={i:0, showQ:true};
function CD(){try{return JSON.parse(localStorage.getItem('wt_cards')||'[]');}catch(e){return [];}}
function addCard(){var q=document.getElementById('q').value.trim(), a=document.getElementById('a').value.trim();
  if(!q||!a){alert('Enter a question and an answer.');return;}
  var c=CD(); c.push({q:q, a:a}); localStorage.setItem('wt_cards', JSON.stringify(c));
  document.getElementById('q').value=''; document.getElementById('a').value=''; renderCard();}
function clearCards(){if(confirm('Clear the whole deck?')){localStorage.removeItem('wt_cards'); FC.i=0; renderCard();}}
function flipCard(){FC.showQ=!FC.showQ; renderCard();}
function nextCard(){var c=CD(); if(!c.length)return; FC.i=(FC.i+1)%c.length; FC.showQ=true; renderCard();}
function renderCard(){var c=CD();
  if(!c.length){document.getElementById('out').innerHTML='<h3>No cards yet — add one above.</h3>';}
  else {var card=c[FC.i]; document.getElementById('out').innerHTML='<h3 style="font-size:24px">Card '+(FC.i+1)+' of '+c.length+'</h3><p><b>'+(FC.showQ?'Question':'Answer')+':</b> '+(FC.showQ?card.q:card.a)+'</p>';}
  document.getElementById('out').style.display='block';}
renderCard();

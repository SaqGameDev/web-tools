
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FD(){try{return JSON.parse(localStorage.getItem('wt_flashcards')||'[]');}catch(e){return [];}}
function addCard(){var front=document.getElementById('front').value.trim();
  var back=document.getElementById('back').value.trim();
  if(!front||!back){alert('Enter a front and a back.');return;}
  var a=FD(); a.push({front:front, back:back});
  localStorage.setItem('wt_flashcards', JSON.stringify(a));
  document.getElementById('front').value=''; document.getElementById('back').value=''; renderDeck();}
function clearDeck(){if(confirm('Clear the whole deck?')){localStorage.removeItem('wt_flashcards'); renderDeck();}}
function renderDeck(){var a=FD();
  var deck=document.getElementById('deck').value.trim()||'Deck';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLASHCARD DECK — '+deck+' ('+a.length+' card(s))</h3>'
    +a.map(function(c,i){return '<p>'+(i+1)+'. <b>Q:</b> '+c.front+' — <b>A:</b> '+c.back+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDeck();

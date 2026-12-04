
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WORDS={Spanish:{hello:'hola', thanks:'gracias', please:'por favor', toilet:'baño', water:'agua'}, French:{hello:'bonjour', thanks:'merci', please:'s’il vous plaît', toilet:'toilettes', water:'eau'}, Turkish:{hello:'merhaba', thanks:'teşekkür ederim', please:'lütfen', toilet:'tuvalet', water:'su'}, Arabic:{hello:'مرحبا', thanks:'شكرا', please:'من فضلك', toilet:'حمام', water:'ماء'}};
function flashcard(lang, word){return WORDS[lang][word];}
function showFlashcards(){
  var lang=document.getElementById('lang').value;
  var w=WORDS[lang];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLASHCARDS — '+lang+'</h3>'
    +Object.keys(w).map(function(k){return '<p>'+k+' — <b>'+w[k]+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';
}

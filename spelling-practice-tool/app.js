
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SP(){try{return JSON.parse(localStorage.getItem('wt_spelling')||'[]');}catch(e){return [];}}
function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function checkSpelling(attempt, correct){return attempt.trim().toLowerCase()===correct.trim().toLowerCase();}
function addSpellingWord(){var w=document.getElementById('word').value.trim();
  if(!w){alert('Enter a word.');return;}
  var a=SP(); a.push(w);
  localStorage.setItem('wt_spelling', JSON.stringify(a));
  document.getElementById('word').value=''; renderSpelling();}
function checkSpellingUI(){var attempt=document.getElementById('attempt').value.trim();
  var a=SP();
  if(!attempt||!a.length){alert('Add a word and type your spelling first.');return;}
  var correct=a[a.length-1];
  document.getElementById('out').innerHTML=heroH('SPELLING')+'<p>You wrote: '+attempt+'</p><p>'+(checkSpelling(attempt, correct)?'Correct!':'Not yet — the word is <b>'+correct+'</b>.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearSpelling(){if(confirm('Clear the word list?')){localStorage.removeItem('wt_spelling'); renderSpelling();}}
function renderSpelling(){var a=SP();
  document.getElementById('out').innerHTML=heroH('SPELLING LIST — '+a.length+' word(s)')+'<p>'+a.join(', ')+'</p>';
  document.getElementById('out').style.display='block';}
renderSpelling();


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function AB(){try{return JSON.parse(localStorage.getItem('wt_audiobook')||'[]');}catch(e){return [];}}
function bookWords(chapters){return chapters.reduce(function(n,c){return n+c.words;},0);}
function bookMinutes(words){return Math.round(words/150*10)/10;}
function addChapter(){var chapter=document.getElementById('chapter').value.trim();
  var words=parseFloat(document.getElementById('words').value);
  if(!chapter||!words){alert('Enter a chapter and word count.');return;}
  var a=AB(); a.push({chapter:chapter, words:words});
  localStorage.setItem('wt_audiobook', JSON.stringify(a));
  document.getElementById('chapter').value=''; document.getElementById('words').value=''; renderBook();}
function clearBook(){if(confirm('Clear the whole book?')){localStorage.removeItem('wt_audiobook'); renderBook();}}
function renderBook(){var a=AB();
  var book=document.getElementById('book').value.trim()||'Book';
  var words=bookWords(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">AUDIOBOOK — '+book+' ('+m(words,0)+' words, about '+bookMinutes(words)+' min)</h3>'
    +a.map(function(c,i){return '<p>'+(i+1)+'. '+c.chapter+' — '+m(c.words,0)+' words ('+bookMinutes(c.words)+' min)</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderBook();

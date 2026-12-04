
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CONFUSABLES=[
 {w:'there', note:'there = a place (here/there)'},
 {w:'their', note:'their = belonging to them'},
 {w:'theyre', note:'theyre = they are (write they are)'},
 {w:'your', note:'your = belonging to you'},
 {w:'youre', note:'youre = you are (write you are)'},
 {w:'its', note:'its = belonging to it (no apostrophe)'},
 {w:'then', note:'then = time order (first, then)'},
 {w:'than', note:'than = comparison (bigger than)'},
 {w:'affect', note:'affect = usually a verb (it affects you)'},
 {w:'effect', note:'effect = usually a noun (the effect)'},
 {w:'lose', note:'lose = misplace (do not lose it)'},
 {w:'loose', note:'loose = not tight'},
 {w:'seperate', note:'seperate is a misspelling — write separate'},
 {w:'recieve', note:'recieve is a misspelling — write receive'},
 {w:'occured', note:'occured is a misspelling — write occurred'}];
function checkSpelling(){
  var text=document.getElementById('text').value.toLowerCase();
  var found=CONFUSABLES.filter(function(c){return new RegExp('\\b'+c.w+'\\b').test(text);});
  var line=found.length?found.map(function(c){return '<p><b>'+c.w+'</b> — '+c.note+'</p>';}).join(''):'<p>No tricky words from the list found.</p>';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+found.length+' tricky word(s) found</h3>'+line;
  document.getElementById('out').style.display='block';
}

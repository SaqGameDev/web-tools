
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PASS_WORDS=['apple','river','tiger','moon','garden','storm','bridge','candle','desert','forest','harbor','island','jungle','kite','lemon','mountain','night','ocean','pepper','queen','rocket','silver','tiger','umbrella','valley','window','yellow','zebra'];
function passphraseWords(n){
  var words=[];
  for(var i=0;i<n;i++){words.push(PASS_WORDS[Math.floor(Math.random()*PASS_WORDS.length)]);}
  return words;
}
function makePassphrase(){
  var words=passphraseWords(4);
  document.getElementById('out').innerHTML='<h3>PASSPHRASE</h3><p style="font-size:24px"><b>'+words.join('-')+'</b></p>';
  document.getElementById('out').style.display='block';
}

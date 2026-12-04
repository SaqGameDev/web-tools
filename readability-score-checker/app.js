
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function syllables(w){
  w=w.toLowerCase().replace(/[^a-z]/g,'');
  if(!w)return 0;
  var m=w.match(/[aeiouy]+/g);
  var n=m?m.length:0;
  if(w.endsWith('e'))n--;
  return Math.max(1,n);
}
function checkReadability(){
  var text=document.getElementById('text').value;
  var words=text.trim()?text.trim().split(/\s+/):[];
  var sentences=text.trim()?text.split(/[.!?]+/).filter(function(s){return s.trim();}).length:0;
  if(!words.length||!sentences){alert('Paste some text first.');return;}
  var syl=words.reduce(function(s,w){return s+syllables(w);},0);
  var asl=words.length/sentences, asw=syl/words.length;
  var grade=0.39*asl+11.8*asw-15.59;
  var label=grade<=5?'Very easy — anyone can read it.':grade<=8?'Easy — plain language.':grade<=10?'Fairly easy.':grade<=12?'A bit hard — high school level.':'Hard — university level.';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Grade level: '+grade.toFixed(1)+'</h3><p>'+label+'</p><p class="muted">'+words.length+' words, '+sentences+' sentences, about '+asw.toFixed(2)+' syllables per word.</p>';
  document.getElementById('out').style.display='block';
}

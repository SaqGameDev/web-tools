
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var LOREM_WORDS=['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua','enim','ad','minim','veniam','quis','nostrud','exercitation','ullamco','laboris','nisi','aliquip','ex','ea','commodo','consequat'];
function loremWords(n){
  var words=[];
  for(var i=0;i<n;i++){words.push(LOREM_WORDS[i%LOREM_WORDS.length]);}
  return words;
}
function makeLorem(){
  var count=parseInt(document.getElementById('count').value,10);
  if(isNaN(count)||count<1){alert('Fill in the number of paragraphs.');return;}
  var html='';
  for(var p=0;p<count;p++){
    var words=loremWords(40);
    words[0]=words[0].charAt(0).toUpperCase()+words[0].slice(1);
    html+='<p>'+words.join(' ')+'.</p>';
  }
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LOREM IPSUM</h3>'+html;
  document.getElementById('out').style.display='block';
}

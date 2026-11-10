
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function regexMatches(pattern, text){
  var re=new RegExp(pattern, 'g');
  return text.match(re)||[];
}
function testRegex(){
  var pattern=document.getElementById('pattern').value;
  var text=document.getElementById('text').value;
  if(!pattern||!text){alert('Fill in pattern and test text.');return;}
  try{
    var matches=regexMatches(pattern, text);
    document.getElementById('out').innerHTML='<h3>MATCHES</h3><p>'+matches.length+' match(es): '+matches.join(', ')+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}

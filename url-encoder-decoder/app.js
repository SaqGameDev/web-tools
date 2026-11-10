
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function urlEncode(s){return encodeURIComponent(s);}
function urlDecode(s){return decodeURIComponent(s);}
function encodeUrl(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  document.getElementById('out').innerHTML='<h3>ENCODED</h3><p>'+urlEncode(s)+'</p>';
  document.getElementById('out').style.display='block';
}
function decodeUrl(){
  var s=document.getElementById('text').value.trim();
  if(!s){alert('Fill in the text.');return;}
  try{
    document.getElementById('out').innerHTML='<h3>DECODED</h3><p>'+urlDecode(s)+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>Not valid URL encoding.</p>';
  }
  document.getElementById('out').style.display='block';
}

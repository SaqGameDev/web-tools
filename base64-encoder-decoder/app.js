
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function b64encode(s){return btoa(unescape(encodeURIComponent(s)));}
function b64decode(s){return decodeURIComponent(escape(atob(s)));}
function encodeB64(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  document.getElementById('out').innerHTML=heroH('BASE64')+'<p>'+b64encode(s)+'</p>';
  document.getElementById('out').style.display='block';
}
function decodeB64(){
  var s=document.getElementById('text').value.trim();
  if(!s){alert('Fill in the text.');return;}
  try{
    document.getElementById('out').innerHTML=heroH('DECODED')+'<p>'+b64decode(s)+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML=heroH('ERROR')+'<p>Not valid Base64.</p>';
  }
  document.getElementById('out').style.display='block';
}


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
function urlEncode(s){return encodeURIComponent(s);}
function urlDecode(s){return decodeURIComponent(s);}
function encodeUrl(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  document.getElementById('out').innerHTML=heroH('ENCODED')+'<p>'+urlEncode(s)+'</p>';
  document.getElementById('out').style.display='block';
}
function decodeUrl(){
  var s=document.getElementById('text').value.trim();
  if(!s){alert('Fill in the text.');return;}
  try{
    document.getElementById('out').innerHTML=heroH('DECODED')+'<p>'+urlDecode(s)+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML=heroH('ERROR')+'<p>Not valid URL encoding.</p>';
  }
  document.getElementById('out').style.display='block';
}

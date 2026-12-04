
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeShowNotes(){
  var title=document.getElementById('title').value.trim();
  var guest=document.getElementById('guest').value.trim();
  var topics=document.getElementById('topics').value.trim();
  if(!title||!guest||!topics){alert('Fill in title, guest and topics.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHOW NOTES</h3><p><b>'+title+'</b> — with guest '+guest+'.</p><p>In this episode: '+topics+'.</p>';
  document.getElementById('out').style.display='block';
}

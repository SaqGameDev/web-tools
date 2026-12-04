
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCondolence(){
  var name=document.getElementById('name').value.trim()||'your loved one';
  var memory=document.getElementById('memory').value.trim();
  var msgs=[
   'I am so sorry for your loss. '+name+' will be deeply missed, and I am thinking of you.',
   'Please accept my heartfelt condolences. I am here for you, today and in the weeks ahead.',
   'I was so sorry to hear about '+name+'.'+(memory?' I will always remember '+memory+'.':'')+' You are in my thoughts.'];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">3 CONDOLENCE MESSAGES</h3>'
    +msgs.map(function(m,i){return '<p>'+(i+1)+'. '+m+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}

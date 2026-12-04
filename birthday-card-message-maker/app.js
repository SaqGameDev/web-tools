
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeBirthday(){
  var name=document.getElementById('name').value.trim()||'Friend';
  var age=document.getElementById('age').value||'';
  var tone=document.getElementById('tone').value;
  var msgs={
   'Warm':['Happy birthday, '+name+'! May this year bring you health, joy and everything you have worked for.','Dear '+name+', another year of being wonderful. Happy birthday!','Happy birthday, '+name+' — thank you for being you.'],
   'Funny':['Happy birthday, '+name+'! You are not old, you are a classic.','Happy birthday! Cake calories do not count today, '+name+'.','Another year older, '+name+' — and still not acting your age.'],
   'Short and sweet':['Happy birthday, '+name+'!','Have a wonderful birthday, '+name+'!','Happy birthday, '+name+' — enjoy your day!']};
  var list=msgs[tone];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">3 BIRTHDAY MESSAGES for '+name+(age?' ('+age+')':'')+'</h3>'
    +list.map(function(m,i){return '<p>'+(i+1)+'. '+m+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}

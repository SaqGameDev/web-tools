
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PHONICS={A:'ah (as in apple)', B:'buh (as in ball)', C:'kuh (as in cat)', D:'duh (as in dog)', E:'eh (as in egg)', F:'fff (as in fish)', G:'guh (as in goat)', H:'huh (as in hat)', I:'ih (as in ink)', J:'juh (as in jam)', K:'kuh (as in kite)', L:'lll (as in lion)', M:'mmm (as in moon)', N:'nnn (as in nest)', O:'oh (as in octopus)', P:'puh (as in pen)', Q:'kwuh (as in queen)', R:'rrr (as in rabbit)', S:'sss (as in sun)', T:'tuh (as in tap)', U:'uh (as in umbrella)', V:'vvv (as in van)', W:'wuh (as in web)', X:'ks (as in box)', Y:'yuh (as in yo-yo)', Z:'zzz (as in zebra)', CH:'chuh (as in chair)', SH:'shh (as in ship)', TH:'thuh (as in thumb)'};
function phonicsSound(letter){return PHONICS[letter];}
function showPhonic(){
  var letter=document.getElementById('letter').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHONICS — '+letter+'</h3><p>'+phonicsSound(letter)+'</p>';
  document.getElementById('out').style.display='block';
}

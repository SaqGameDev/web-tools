
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genPw(){
  var sets=[]; if(document.getElementById('lower').checked)sets.push('abcdefghijklmnopqrstuvwxyz');
  if(document.getElementById('upper').checked)sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if(document.getElementById('digits').checked)sets.push('0123456789');
  if(document.getElementById('syms').checked)sets.push('!@#$%^&*()-_=+[]{};:,.<>?');
  if(!sets.length){alert('Pick at least one character set.');return;}
  var all=sets.join(''), len=+document.getElementById('plen').value, out='';
  var rnd=new Uint32Array(len); crypto.getRandomValues(rnd);
  for(var i=0;i<len;i++)out+=all[rnd[i]%all.length];
  var bits=(Math.log2(all.length)*len).toFixed(0);
  var rating=bits<50?'Weak — make it longer':bits<80?'Good':bits<110?'Strong':'Very strong';
  document.getElementById('pw').textContent=out;
  document.getElementById('str').textContent='Strength: '+rating+' ('+bits+' bits of entropy). Generated locally — never sent anywhere.';
  document.getElementById('out').style.display='block';
}

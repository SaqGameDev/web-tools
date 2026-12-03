
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planAllow(){
  var allow=+document.getElementById('allow').value||0;
  var save=+document.getElementById('save').value||0, give=+document.getElementById('give').value||0;
  var name=document.getElementById('cname').value.trim()||'Your child';
  if(allow<=0){alert('Enter a weekly allowance.');return;}
  if(save+give>100){document.getElementById('out').innerHTML='Save + give is '+(save+give)+'% — over 100%. Lower one of them.';document.getElementById('out').style.display='block';return;}
  var spend=100-save-give;
  document.getElementById('out').innerHTML='<p style="font-size:20px;margin:0 0 8px"><b>'+name+' — $'+allow+'/week</b></p>Spend: <b>$'+(allow*spend/100).toFixed(2)+'</b> ('+spend+'%)<br>Save: <b>$'+(allow*save/100).toFixed(2)+'</b> ('+save+'%) — $'+(allow*save/100*52).toFixed(0)+' in a year!<br>Give: <b>$'+(allow*give/100).toFixed(2)+'</b> ('+give+'%)';
  document.getElementById('out').style.display='block';
}

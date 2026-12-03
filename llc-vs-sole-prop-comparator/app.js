
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareStruct(){
  var rev=+document.getElementById('rev').value||0;
  var risk=document.getElementById('risk').value, team=document.getElementById('team').value;
  var protect=document.getElementById('protect').value;
  var llc=0, sole=0;
  if(risk==='high')llc+=3; else if(risk==='med')llc+=1; else sole+=1;
  if(team==='yes')llc+=2; else sole+=1;
  if(protect==='yes')llc+=3;
  if(rev>100000)llc+=1; else sole+=1;
  var win=llc>sole?'LLC':'Sole proprietorship';
  document.getElementById('out').innerHTML='<table><tr><th></th><th>Sole proprietor</th><th>LLC</th></tr>'
    +'<tr><td>Setup cost</td><td>Almost nothing</td><td>Registration fee + paperwork</td></tr>'
    +'<tr><td>Personal liability</td><td>You are the business — your assets are at risk</td><td>Business is separate — your assets are shielded</td></tr>'
    +'<tr><td>Tax</td><td>Simple, on your personal return</td><td>Flexible — can stay simple or elect corporate tax</td></tr>'
    +'<tr><td>Credibility</td><td>Fine for small gigs</td><td>Looks more established to clients and banks</td></tr></table>'
    +'<p style="font-size:20px;margin:12px 0 0"><b>For you: '+win+' looks like the better fit</b> (score LLC '+llc+' vs sole prop '+sole+').</p>';
  document.getElementById('out').style.display='block';
}

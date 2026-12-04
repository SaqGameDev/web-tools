
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePersona(){
  var name=document.getElementById('name').value.trim();
  var age=document.getElementById('age').value;
  var job=document.getElementById('job').value.trim();
  var pain=document.getElementById('pain').value.trim();
  if(!name||!age||!job||!pain){alert('Fill in name, age, job and pain.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CUSTOMER PERSONA — '+name+'</h3><p>Age '+age+', '+job+'. Biggest pain: '+pain+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

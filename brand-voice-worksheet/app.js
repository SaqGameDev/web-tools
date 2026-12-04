
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeBrandVoice(){
  var brand=document.getElementById('brand').value.trim();
  var tone=document.getElementById('tone').value;
  var words=document.getElementById('words').value.trim();
  if(!brand||!words){alert('Fill in brand and three words.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BRAND VOICE — '+brand+'</h3><p>Tone: '+tone+'. Voice words: '+words+'.</p><p>Use this voice in every post, email and ad.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

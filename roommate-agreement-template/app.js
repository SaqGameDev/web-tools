
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeRoommate(){
  var name1=document.getElementById('name1').value.trim();
  var name2=document.getElementById('name2').value.trim();
  var split=document.getElementById('split').value.trim();
  if(!name1||!name2||!split){alert('Fill in both names and the rent split.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ROOMMATE AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+name1+'</b> and <b>'+name2+'</b>.</p><p>Rent split: '+split+'. Bills are shared the same way. Chores rotate weekly. Quiet hours are 11pm to 7am.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

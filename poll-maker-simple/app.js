
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var pollVotes=[0,0];
function makePoll(){
  var question=document.getElementById('question').value.trim();
  var optA=document.getElementById('optA').value.trim();
  var optB=document.getElementById('optB').value.trim();
  if(!question||!optA||!optB){alert('Fill in question and both options.');return;}
  pollVotes=[0,0];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">POLL</h3><p>'+question+'</p><p>A: '+optA+' — 0 votes. B: '+optB+' — 0 votes.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('voteA').style.display='inline-block';
  document.getElementById('voteB').style.display='inline-block';
}
function vote(i){
  pollVotes[i]++;
  var question=document.getElementById('question').value.trim();
  var optA=document.getElementById('optA').value.trim();
  var optB=document.getElementById('optB').value.trim();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">POLL</h3><p>'+question+'</p><p>A: '+optA+' — '+pollVotes[0]+' votes. B: '+optB+' — '+pollVotes[1]+' votes.</p>';
}

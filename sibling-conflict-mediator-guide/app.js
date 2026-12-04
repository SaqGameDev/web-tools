
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CONFLICTS={sharing:['Each child says what they want, without interrupting.', 'Take turns with a timer — 10 minutes each.', 'Agree the next turn before the first one ends.'], turns:['List who went first last time.', 'The one who waited longest goes first now.', 'Write it down so nobody forgets.'], space:['Each child names their space.', 'Agree a knock-and-ask rule for rooms.', 'Come back in 10 minutes and check it worked.'], 'name calling':['Each child says how the words felt.', 'Apologise for the words, not just the fight.', 'Agree the words that are off limits.']};
function conflictSteps(conflict){return CONFLICTS[conflict];}
function showConflictSteps(){
  var conflict=document.getElementById('conflict').value;
  var steps=conflictSteps(conflict);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDIATION — '+conflict+'</h3>'
    +steps.map(function(s,i){return '<p>'+(i+1)+'. '+s+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}

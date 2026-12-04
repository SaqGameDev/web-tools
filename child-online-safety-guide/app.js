
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function childRules(age){
  if(age==='under 10'){
    return ['Internet is supervised, always','Only apps approved by a parent','No chatting with strangers','Screen time has a daily limit','Tell a parent about anything scary'];
  }
  if(age==='10-13'){
    return ['Private accounts only','No sharing photos or location','Think before you post','Only accept friend requests from people you know','Tell a parent about bullying'];
  }
  return ['Keep passwords private','Think before you share','Be kind online — no bullying','Know how to report and block','Balance screen time with offline time'];
}
function showChildRules(){
  var age=document.getElementById('age').value;
  var rules=childRules(age);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ONLINE SAFETY — '+age+'</h3><ol><li>'+rules.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}

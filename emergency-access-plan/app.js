
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadContacts(){try{return JSON.parse(localStorage.getItem('wt_emergency')||'[]');}catch(e){return [];}}
function countContacts(){return loadContacts().length;}
function addContact(){
  var person=document.getElementById('person').value.trim();
  var role=document.getElementById('role').value.trim();
  if(!person||!role){alert('Fill in the person and their role.');return;}
  var list=loadContacts(); list.push({person:person, role:role});
  localStorage.setItem('wt_emergency', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>EMERGENCY ACCESS PLAN</h3><p style="font-size:24px">'+list.length+' trusted contact(s) listed.</p><p>Latest: '+person+' — '+role+'.</p>';
  document.getElementById('out').style.display='block';
}

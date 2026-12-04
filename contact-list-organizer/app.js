
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadContacts(){try{return JSON.parse(localStorage.getItem('wt_contacts')||'[]');}catch(e){return [];}}
function countContacts(){return loadContacts().length;}
function addContact(){
  var name=document.getElementById('name').value.trim();
  var phone=document.getElementById('phone').value.trim();
  var email=document.getElementById('email').value.trim();
  if(!name||!phone||!email){alert('Fill in name, phone and email.');return;}
  var list=loadContacts(); list.push({name:name, phone:phone, email:email});
  localStorage.setItem('wt_contacts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>CONTACTS</h3><p style="font-size:24px">'+list.length+' contact(s) in your list.</p><p>Latest: '+name+' — '+phone+'.</p>';
  document.getElementById('out').style.display='block';
}

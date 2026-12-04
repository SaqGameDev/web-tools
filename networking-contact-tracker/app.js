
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
  var where=document.getElementById('where').value.trim();
  var note=document.getElementById('note').value.trim();
  if(!name||!where){alert('Fill in name and where you met.');return;}
  var list=loadContacts(); list.push({name:name, where:where, note:note});
  localStorage.setItem('wt_contacts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>CONTACTS</h3><p style="font-size:24px">'+list.length+' contact(s) tracked.</p><p>Latest: '+name+' — met at '+where+'.</p>';
  document.getElementById('out').style.display='block';
}

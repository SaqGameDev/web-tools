
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EC(){try{return JSON.parse(localStorage.getItem('wt_emergcontacts')||'[]');}catch(e){return [];}}
function addContact(){var name=document.getElementById('name').value.trim();
  var phone=document.getElementById('phone').value.trim();
  if(!name||!phone){alert('Enter a name and a phone number.');return;}
  var a=EC(); a.push({name:name, role:document.getElementById('role').value.trim(), phone:phone});
  localStorage.setItem('wt_emergcontacts', JSON.stringify(a));
  document.getElementById('name').value=''; document.getElementById('role').value=''; document.getElementById('phone').value=''; renderContacts();}
function clearContacts(){if(confirm('Clear the card?')){localStorage.removeItem('wt_emergcontacts'); renderContacts();}}
function renderContacts(){var a=EC();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EMERGENCY CONTACTS — '+a.length+' on the card</h3>'
    +a.map(function(c){return '<p><b>'+c.name+(c.role?' ('+c.role+')':'')+':</b> '+c.phone+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderContacts();

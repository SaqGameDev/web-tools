
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadMediaContacts(){try{return JSON.parse(localStorage.getItem('wt_mediacontacts')||'[]');}catch(e){return [];}}
function countMediaContacts(){return loadMediaContacts().length;}
function addMediaContact(){
  var name=document.getElementById('name').value.trim();
  var outlet=document.getElementById('outlet').value.trim();
  var email=document.getElementById('email').value.trim();
  if(!name||!outlet||!email){alert('Fill in name, outlet and email.');return;}
  var list=loadMediaContacts(); list.push({name:name, outlet:outlet, email:email});
  localStorage.setItem('wt_mediacontacts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDIA CONTACTS</h3><p>'+list.length+' contact(s) on your list.</p><p>Latest: '+name+' at '+outlet+'.</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadGifts(){try{return JSON.parse(localStorage.getItem('wt_gifts')||'[]');}catch(e){return [];}}
function countGifts(){return loadGifts().length;}
function addGift(){
  var person=document.getElementById('person').value.trim();
  var gift=document.getElementById('gift').value.trim();
  if(!person||!gift){alert('Fill in person and gift.');return;}
  var list=loadGifts(); list.push({person:person, gift:gift});
  localStorage.setItem('wt_gifts', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>GIFT LIST</h3><p style="font-size:24px">'+list.length+' gift(s) on the list.</p><p>Latest: '+gift+' for '+person+'.</p>';
  document.getElementById('out').style.display='block';
}

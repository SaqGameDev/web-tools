
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadLinks(){try{return JSON.parse(localStorage.getItem('wt_affiliatelinks')||'[]');}catch(e){return [];}}
function countLinks(){return loadLinks().length;}
function addAffiliateLink(){
  var name=document.getElementById('name').value.trim();
  var url=document.getElementById('url').value.trim();
  if(!name||!url){alert('Fill in link name and URL.');return;}
  var list=loadLinks(); list.push({name:name, url:url});
  localStorage.setItem('wt_affiliatelinks', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">AFFILIATE LINKS</h3><p>'+list.length+' link(s) organized.</p><p>Latest: '+name+' — '+url+'.</p>';
  document.getElementById('out').style.display='block';
}

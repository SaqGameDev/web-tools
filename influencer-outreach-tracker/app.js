
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadInfluencers(){try{return JSON.parse(localStorage.getItem('wt_influencers')||'[]');}catch(e){return [];}}
function countInfluencers(){return loadInfluencers().length;}
function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function addInfluencer(){
  var name=document.getElementById('name').value.trim();
  var platform=document.getElementById('platform').value;
  var rate=parseFloat(document.getElementById('rate').value);
  if(!name||isNaN(rate)){alert('Fill in influencer and rate.');return;}
  var list=loadInfluencers(); list.push({name:name, platform:platform, rate:rate});
  localStorage.setItem('wt_influencers', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INFLUENCER OUTREACH</h3><p>'+list.length+' influencer(s) tracked.</p><p>Latest: '+name+' on '+platform+' ('+m(rate,2)+').</p>';
  document.getElementById('out').style.display='block';
}

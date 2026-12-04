
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function loadVinyl(){try{return JSON.parse(localStorage.getItem('wt_vinyl')||'[]');}catch(e){return [];}}
function vinylValue(items){
  var total=0;
  items.forEach(function(i){total+=i.value;});
  return total;
}
function addVinyl(){
  var artist=document.getElementById('artist').value.trim();
  var title=document.getElementById('title').value.trim();
  var value=parseFloat(document.getElementById('value').value);
  if(!artist||!title||isNaN(value)){alert('Fill in artist, record and value.');return;}
  var list=loadVinyl(); list.push({artist:artist, title:title, value:value});
  localStorage.setItem('wt_vinyl', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>VINYL COLLECTION</h3><p style="font-size:24px">'+list.length+' record(s) — total value <b>'+m(vinylValue(list),2)+'</b>.</p><p>Latest: '+artist+' — '+title+'.</p>';
  document.getElementById('out').style.display='block';
}

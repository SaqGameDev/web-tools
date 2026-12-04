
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
function loadStamps(){try{return JSON.parse(localStorage.getItem('wt_stamps')||'[]');}catch(e){return [];}}
function stampValue(items){
  var total=0;
  items.forEach(function(i){total+=i.value;});
  return total;
}
function addStamp(){
  var country=document.getElementById('country').value.trim();
  var year=document.getElementById('year').value.trim();
  var value=parseFloat(document.getElementById('value').value);
  if(!country||!year||isNaN(value)){alert('Fill in country, year and value.');return;}
  var list=loadStamps(); list.push({country:country, year:year, value:value});
  localStorage.setItem('wt_stamps', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>STAMP COLLECTION</h3><p style="font-size:24px">'+list.length+' stamp(s) — total value <b>'+m(stampValue(list),2)+'</b>.</p><p>Latest: '+country+' '+year+'.</p>';
  document.getElementById('out').style.display='block';
}

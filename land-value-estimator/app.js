
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcLand(){
  var total=+document.getElementById('total').value||0, building=+document.getElementById('building').value||0;
  var sqft=+document.getElementById('sqft').value||0;
  if(total<=0){alert('Enter the total property value.');return;}
  var land=Math.max(0,total-building), per=sqft>0?land/sqft:0;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Land value: $'+Math.round(land).toLocaleString()+'</p><p>('+((land/total*100).toFixed(1))+'% of the property)</p>That is <b>$'+m(per)+' per sq ft</b> of land.<br><span class="muted">Use this to compare lots: a cheaper price per sq ft on similar land is the better buy.</span>';
  document.getElementById('out').style.display='block';
}

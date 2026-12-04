
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function valueHome(){
  var comps=document.getElementById('comps').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Comp', price:+p[1]||0, sqft:+p[2]||0};});
  var sqft=+document.getElementById('sqft').value||0;
  if(comps.length===0||sqft<=0){alert('Enter comps and your home size.');return;}
  var avg=comps.reduce(function(s,c){return s+(c.sqft>0?c.price/c.sqft:0);},0)/comps.length;
  var est=avg*sqft;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Average sold price: $'+avg.toFixed(2)+' per sq ft</h3>'
    +comps.map(function(c){return '<p>'+c.n+': $'+m(c.price)+' / '+c.sqft+' sq ft = $'+(c.sqft>0?(c.price/c.sqft).toFixed(2):'—')+'/sq ft</p>';}).join('')
    +'<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Your home estimate: $'+Math.round(est).toLocaleString()+'</p><p>('+sqft+' sq ft × $'+avg.toFixed(2)+')</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function estARV(){
  var comps=document.getElementById('comps').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Comp', price:+p[1]||0, sqft:+p[2]||0};});
  var sqft=+document.getElementById('sqft').value||0;
  if(comps.length===0||sqft<=0){alert('Enter comps and your home size.');return;}
  var rates=comps.map(function(c){return c.sqft>0?c.price/c.sqft:0;});
  var avg=rates.reduce(function(s,x){return s+x;},0)/rates.length;
  var low=Math.min.apply(null,rates)*sqft, high=Math.max.apply(null,rates)*sqft;
  var est=avg*sqft;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Average renovated price: $'+avg.toFixed(2)+' per sq ft</h3>'
    +comps.map(function(c){return '<p>'+c.n+': $'+m(c.price)+' / '+c.sqft+' sq ft = $'+(c.sqft>0?(c.price/c.sqft).toFixed(2):'—')+'/sq ft</p>';}).join('')
    +'<p style="font-size:24px;font-weight:700;margin:12px 0 4px">ARV estimate: $'+Math.round(est).toLocaleString()+'</p><p>(range $'+Math.round(low).toLocaleString()+' – $'+Math.round(high).toLocaleString()+')</p>';
  document.getElementById('out').style.display='block';
}

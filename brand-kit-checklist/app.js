
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BRAND=['Main logo (PNG + SVG)','Logo in dark and light versions','Brand colours with hex codes','Brand fonts (headings + body)','Tone of voice guide','Social media profile pictures','Social media post templates','Business card design','Email signature','Photo style guide'];
(function(){document.getElementById('items').innerHTML=BRAND.map(function(c){
  return '<label><input type="checkbox" class="bk" style="width:auto" aria-label="Brand kit item: '+c+'"> '+c+'</label>';}).join('');})();
function checkBrand(){
  var boxes=document.querySelectorAll('.bk'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  var msg=pct===100?'Complete brand kit — your brand will look the same everywhere.':pct>=70?'Nearly there — add the missing '+(boxes.length-done)+' item(s).':'Your brand kit is thin — start with the logo, colours and fonts.';
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+done+' of '+boxes.length+' items ('+pct+'%)</b></p>'+msg;
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareHOA(){
  var ma=+document.getElementById('ma').value||0, ha=+document.getElementById('ha').value||0;
  var mb=+document.getElementById('mb').value||0, hb=+document.getElementById('hb').value||0;
  var ta=ma+ha, tb=mb+hb;
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='Home A total: <b>$'+m(ta,2,2)+'/mo</b> (mortgage $'+m(ma,2,2)+' + HOA $'+m(ha,2,2)+')<br>Home B total: <b>$'+m(tb,2,2)+'/mo</b> (mortgage $'+m(mb,2,2)+' + HOA $'+m(hb,2,2)+')<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+(ta<tb?'Home A costs $'+m(tb-ta,2,2)+' less per month.':tb<ta?'Home B costs $'+m(ta-tb,2,2)+' less per month.':'Both cost the same per month.')+'</p><span class="muted">Check what the HOA fee covers — a high fee with pool, gym and insurance can still be good value.</span>';
  document.getElementById('out').style.display='block';
}

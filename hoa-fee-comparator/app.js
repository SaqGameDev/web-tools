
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
  document.getElementById('out').innerHTML='Home A total: <b>$'+ta.toLocaleString()+'/mo</b> (mortgage $'+ma.toLocaleString()+' + HOA $'+ha.toLocaleString()+')<br>Home B total: <b>$'+tb.toLocaleString()+'/mo</b> (mortgage $'+mb.toLocaleString()+' + HOA $'+hb.toLocaleString()+')<br><b>'+(ta<tb?'Home A costs $'+(tb-ta).toLocaleString()+' less per month.':tb<ta?'Home B costs $'+(ta-tb).toLocaleString()+' less per month.':'Both cost the same per month.')+'</b><br><span class="muted">Check what the HOA fee covers — a high fee with pool, gym and insurance can still be good value.</span>';
  document.getElementById('out').style.display='block';
}

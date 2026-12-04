
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function lines(id){return document.getElementById(id).value.split('\n').filter(function(l){return l.trim();});}
function buildSWOT(){
  function cell(title, arr){return '<div style="border:1px solid var(--line);padding:10px"><h3>'+title+'</h3>'+arr.map(function(x){return '<p>• '+x+'</p>';}).join('')+'</div>';}
  document.getElementById('preview').innerHTML='<h3>SWOT ANALYSIS</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
    +cell('Strengths',lines('s'))+cell('Weaknesses',lines('w'))+cell('Opportunities',lines('o'))+cell('Threats',lines('t'))+'</div>'
    +'<p class="muted">Use it before a big decision: play to strengths, fix weaknesses, chase opportunities, guard against threats.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildRobots(paths, sitemap){
  var lines=['User-agent: *'];
  paths.forEach(function(p){if(p){lines.push('Disallow: '+p);}});
  if(sitemap){lines.push('Sitemap: '+sitemap);}
  return lines.join('\n');
}
function buildRobotsUI(){
  var paths=document.getElementById('paths').value.split('\n').map(function(p){return p.trim();}).filter(function(p){return p;});
  var sitemap=document.getElementById('sitemap').value.trim();
  var txt=buildRobots(paths, sitemap);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ROBOTS.TXT</h3><pre>'+txt+'</pre>';
  document.getElementById('out').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}

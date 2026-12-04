
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function sitemapChecks(site){
  return [
   'Open '+site+'/sitemap.xml — it must load and list your pages',
   'Every URL in it must return 200, not 404',
   'Submit the sitemap in Google Search Console',
   'Keep it under 50,000 URLs and 50 MB',
   'Update it whenever you add or remove a page',
  ];
}
function showSitemapChecks(){
  var site=document.getElementById('site').value.trim();
  if(!site){alert('Fill in the site URL.');return;}
  var checks=sitemapChecks(site);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SITEMAP CHECKLIST — '+site+'</h3><ol><li>'+checks.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}

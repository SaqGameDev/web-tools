
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var LOGO={text:{diy:[0,50],freelance:[100,500],agency:[500,2000]},
 icon:{diy:[0,80],freelance:[200,800],agency:[800,3000]},
 combo:{diy:[0,100],freelance:[300,1200],agency:[1000,5000]},
 brand:{diy:[50,200],freelance:[800,3000],agency:[3000,15000]}};
function estimateLogo(){
  var t=document.getElementById('type').value, w=document.getElementById('who').value;
  var rev=+document.getElementById('rev').value||0;
  var r=LOGO[t][w];
  var low=r[0]+rev*20, high=r[1]+rev*50;
  document.getElementById('out').innerHTML='<p style="margin:0 0 8px">A '+document.getElementById('type').selectedOptions[0].text.toLowerCase()+' from a '+document.getElementById('who').selectedOptions[0].text.toLowerCase()+' with '+rev+' revisions should cost about:</p><p style="font-size:24px;margin:0 0 8px"><b>$'+low.toLocaleString(undefined,{maximumFractionDigits:2})+' – $'+high.toLocaleString(undefined,{maximumFractionDigits:2})+'</b></p><span class="muted">Before you pay, check: do you get the source files, a version that works on dark and light backgrounds, and the right to use it commercially?</span>';
  document.getElementById('out').style.display='block';
}

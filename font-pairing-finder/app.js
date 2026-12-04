
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PAIRINGS={
 modern:{heading:'Montserrat', body:'Open Sans'},
 classic:{heading:'Playfair Display', body:'Lora'},
 playful:{heading:'Fredoka', body:'Nunito'},
 elegant:{heading:'Cormorant Garamond', body:'EB Garamond'}};
function findPairing(){
  var style=document.getElementById('style').value;
  var p=PAIRINGS[style];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FONT PAIR — '+style+'</h3>'
    +'<p style="font-family:'+p.heading+',serif;font-size:22px">'+p.heading+' — headings</p>'
    +'<p style="font-family:'+p.body+',sans-serif">'+p.body+' — body text. The quick brown fox jumps over the lazy dog.</p>';
  document.getElementById('out').style.display='block';
}

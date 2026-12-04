
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ICON_SETS={
 arrows:['←','→','↑','↓','↖','↗','↙','↘'],
 social:['♥','★','✉','☎','⌂','⚑','✚','♫'],
 weather:['☀','☁','☂','☃','☾','⚡','☄','❄'],
 shapes:['●','■','▲','◆','⬟','⬢','♥','★']};
function showIcons(){
  var set=document.getElementById('set').value;
  var icons=ICON_SETS[set];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ICON SET — '+set+' ('+icons.length+' icons)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:320px">'
    +icons.map(function(i){return '<div style="border:1px solid #ccc;border-radius:8px;padding:16px;text-align:center;font-size:24px">'+i+'</div>';}).join('')
    +'</div>';
  document.getElementById('out').style.display='block';
}

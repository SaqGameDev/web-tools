
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PRE={modern:['Nova','Zen','Flux','Apex','Vivid','Prime','Echo','Lumen'],classic:['Royal','Crown','Heritage','Sterling','Premier','Golden','Regal','Noble'],playful:['Sunny','Jolly','Zippy','Happy','Buzzy','Cheery','Peppy','Witty']};
var SUF={modern:['Labs','Hub','Works','ly','IQ','Stack','Flow','Base'],classic:['& Co','Brothers','Group','House','& Sons','Trading','Enterprises','Company'],playful:['Bee','Bug','Pop','Joy','Burst','Pals','Wiz','Fun']};
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function genNames(){
  var kw=(document.getElementById('kw').value.trim()||'business').toLowerCase();
  var style=document.getElementById('style').value;
  var seed=0; for(var i=0;i<kw.length;i++){seed=(seed*31+kw.charCodeAt(i))>>>0;}
  var names=[], used={};
  function next(){seed=(seed+0x6D2B79F5)>>>0; var t=seed; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0);}
  var attempts=0;
  while(names.length<12 && attempts<300){attempts++;
    var p=PRE[style][next()%PRE[style].length];
    var s=SUF[style][next()%SUF[style].length];
    var kind=next()%4;
    var nm=kind===0?cap(kw)+' '+p:kind===1?p+' '+cap(kw):kind===2?cap(kw)+s:p+' '+cap(kw)+' '+s;
    if(!used[nm]){used[nm]=1; names.push(nm);}}
  document.getElementById('out').innerHTML='<h3>Names for “'+kw+'”</h3>'+names.map(function(x,i){return '<p>'+(i+1)+'. <b>'+x+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function luminance(hex){var n=parseInt(hex.slice(1),16);
  var f=function(v){v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
  return 0.2126*f((n>>16)&255)+0.7152*f((n>>8)&255)+0.0722*f(n&255);
}
function contrastRatio(fg, bg){var l1=luminance(fg), l2=luminance(bg); var hi=Math.max(l1,l2), lo=Math.min(l1,l2); return (hi+0.05)/(lo+0.05);}
function checkContrast(){
  var fg=document.getElementById('fg').value, bg=document.getElementById('bg').value;
  var r=contrastRatio(fg, bg);
  var verdict=r>=7?'AAA — excellent':r>=4.5?'AA — passes for normal text':r>=3?'AA large text only — fails normal text':'Fails — too low to read';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CONTRAST '+r.toFixed(2)+':1</h3><p>'+verdict+'</p>'
    +'<p style="background:'+bg+';color:'+fg+';padding:12px;border-radius:8px">Sample text in your colours</p>';
  document.getElementById('out').style.display='block';
}

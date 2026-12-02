
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var U={length:{m:1,km:1000,cm:0.01,mm:0.001,mi:1609.34,yd:0.9144,ft:0.3048,'in':0.0254},
weight:{kg:1,g:0.001,lb:0.453592,oz:0.0283495,st:6.35029},
volume:{L:1,mL:0.001,gal:3.78541,qt:0.946353,cup:0.236588,tbsp:0.0147868,tsp:0.00492892},
data:{B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776}};
function fillUnits(){var c=document.getElementById('cat').value || 'length';
  var opts=c==='temp'?['C','F','K']:Object.keys(U[c]);
  ['from','to'].forEach(function(id,i){var s=document.getElementById(id);s.innerHTML=opts.map(function(o){return '<option'+(i===1&&o===opts[1]?' selected':'')+'>'+o+'</option>';}).join('');});}
fillUnits();
function convert(){var c=document.getElementById('cat').value, v=+document.getElementById('val').value;
  var f=document.getElementById('from').value, t=document.getElementById('to').value, res;
  if(c==='temp'){var cel=f==='C'?v:f==='F'?(v-32)*5/9:v-273.15;
    res=t==='C'?cel:t==='F'?cel*9/5+32:cel+273.15;}
  else res=v*U[c][f]/U[c][t];
  document.getElementById('out').innerHTML='<p style="font-size:22px;margin:0"><b>'+v+' '+f+' = '+res.toFixed(4).replace(/0+$/,'').replace(/\.$/,'')+' '+t+'</b></p>';
  document.getElementById('out').style.display='block';
}

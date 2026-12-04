
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GEAR=[
 {n:'Adjustable dumbbells', p:200, e:true},
 {n:'Resistance bands set', p:30, e:true},
 {n:'Exercise mat', p:25, e:true},
 {n:'Pull-up bar', p:40, e:true},
 {n:'Adjustable bench', p:150, e:false},
 {n:'Kettlebell 16kg', p:60, e:false},
 {n:'Squat rack', p:300, e:false},
 {n:'Barbell + plates', p:350, e:false}];
function m(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function planGym(){
  var budget=+document.getElementById('budget').value||0;
  if(budget<=0){alert('Enter a budget.');return;}
  var rows='', total=0, remaining=budget;
  GEAR.forEach(function(g){
    if(g.p<=remaining){rows+='<p>BUY: '+g.n+' — $'+m(g.p)+'</p>'; total+=g.p; remaining-=g.p;}
    else {rows+='<p class="muted">Later: '+g.n+' — $'+m(g.p)+'</p>';}
  });
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Budget $'+m(budget)+' — spend $'+m(total)+', keep $'+m(remaining)+' in pocket</h3>'+rows+'<p class="muted">Essentials first: dumbbells, bands, mat and pull-up bar cover most workouts.</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var exps=[];
function showTargets(){
  var inc=+document.getElementById('income').value||0;
  if(!inc){alert('Enter your monthly income.');return;}
  document.getElementById('targets').innerHTML='Needs (50%): <b>$'+(inc*0.5).toFixed(0)+'</b><br>Wants (30%): <b>$'+(inc*0.3).toFixed(0)+'</b><br>Savings (20%): <b>$'+(inc*0.2).toFixed(0)+'</b>';
  document.getElementById('targets').style.display='block';
  document.getElementById('track').style.display='block'; renderList();
}
function addExp(){
  var n=document.getElementById('ename').value.trim(), a=+document.getElementById('eamt').value||0;
  if(!n||!a){alert('Enter a name and amount.');return;}
  exps.push({n:n,a:a,c:document.getElementById('ecat').value});
  document.getElementById('ename').value=''; document.getElementById('eamt').value=''; renderList();
}
function renderList(){
  var inc=+document.getElementById('income').value||0;
  var tot={Needs:0,Wants:0,Savings:0}; exps.forEach(function(e){tot[e.c]+=e.a;});
  var tgt={Needs:inc*0.5,Wants:inc*0.3,Savings:inc*0.2};
  document.getElementById('list').innerHTML=(exps.length?'<h3>Your spending</h3>':'')+exps.map(function(e){return '<p>'+e.n+' — $'+e.a+' ('+e.c+')</p>';}).join('')
    +'<hr><p>Needs: $'+tot.Needs+' / $'+tgt.Needs.toFixed(0)+(tot.Needs>tgt.Needs?' — <b>over target</b>':' — on track')+'</p>'
    +'<p>Wants: $'+tot.Wants+' / $'+tgt.Wants.toFixed(0)+(tot.Wants>tgt.Wants?' — <b>over target</b>':' — on track')+'</p>'
    +'<p>Savings: $'+tot.Savings+' / $'+tgt.Savings.toFixed(0)+'</p>'
    +'<p><b>Total spent: $'+exps.reduce(function(s,e){return s+e.a;},0)+' / $'+inc+'</b></p>';
}

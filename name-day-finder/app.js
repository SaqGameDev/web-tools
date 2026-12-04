
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function nameDay(name){
  var days={'mary':'15 August','john':'24 June','peter':'29 June','paul':'29 June','anna':'26 July','george':'23 April','michael':'29 September','elizabeth':'17 November','joseph':'19 March','andrew':'30 November','thomas':'3 July','james':'25 July'};
  var key=name.toLowerCase().trim();
  return days[key] || 'Not in our list — try another name.';
}
function showNameDay(){
  var name=document.getElementById('name').value.trim();
  if(!name){alert('Type a name.');return;}
  document.getElementById('out').innerHTML='<h3>NAME DAY</h3><p style="font-size:24px"><b>'+nameDay(name)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}

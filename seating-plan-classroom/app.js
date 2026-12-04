
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function seatRows(names, perRow){var rows=[]; for(var i=0;i<names.length;i+=perRow)rows.push(names.slice(i,i+perRow)); return rows;}
function buildSeating(){
  var names=document.getElementById('names').value.split(/\n/).map(function(s){return s.trim();}).filter(Boolean);
  var perRow=parseInt(document.getElementById('perRow').value,10)||4;
  if(!names.length){alert('Enter at least one student name.');return;}
  var rows=seatRows(names, perRow);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SEATING PLAN — '+names.length+' students, '+rows.length+' rows</h3>'
    +rows.map(function(r,i){return '<p>Row '+(i+1)+': '+r.join(' | ')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}

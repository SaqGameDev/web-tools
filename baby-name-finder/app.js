
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var NAMES={girl:{A:['Aisha','Amara','Ayesha'], B:['Bella','Bushra'], M:['Maryam','Maya'], S:['Sara','Sana']}, boy:{A:['Ali','Ahmed','Adam'], B:['Bilal','Babar'], M:['Muhammad','Musa'], S:['Saad','Sami']}};
function findNames(gender, letter){var list=(NAMES[gender]||{})[letter.toUpperCase()]||[]; return list;}
function findNamesUI(){
  var gender=document.getElementById('gender').value;
  var letter=document.getElementById('letter').value.trim()||'A';
  var found=findNames(gender, letter);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BABY NAMES — '+gender+', starting with '+letter.toUpperCase()+'</h3>'
    +(found.length?found.map(function(n){return '<p>'+n+'</p>';}).join(''):'<p>No names in the starter list for that letter — try another.</p>');
  document.getElementById('out').style.display='block';
}

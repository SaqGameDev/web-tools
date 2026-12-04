
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PLANT_MONTH={January:'Plan and order seeds; start onions indoors.', February:'Start tomatoes and peppers indoors.', March:'Sow lettuce, peas and radish outdoors.', April:'Sow carrots, beans and herbs.', May:'Plant out tomatoes and peppers after frost.', June:'Sow beans and squash; water well.', July:'Sow autumn carrots and beetroot.', August:'Sow winter lettuce and spinach.', September:'Plant garlic and spring bulbs.', October:'Tidy beds; plant winter cover crops.', November:'Mulch beds; protect tender plants.', December:'Plan next year; order seed catalogues.'};
function plantInMonth(month){return PLANT_MONTH[month];}
function showMonth(){
  var month=document.getElementById('month').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GARDEN — '+month+'</h3><p>'+plantInMonth(month)+'</p>';
  document.getElementById('out').style.display='block';
}


// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function IB(){try{return JSON.parse(localStorage.getItem('wt_ideabank')||'[]');}catch(e){return [];}}
function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function pickIdea(bank, cat){var list=bank.filter(function(i){return i.cat===cat;}); return list.length?list[0].idea:null;}
function addIdea(){var idea=document.getElementById('idea').value.trim();
  if(!idea){alert('Enter an idea.');return;}
  var a=IB(); a.push({idea:idea, cat:document.getElementById('cat').value});
  localStorage.setItem('wt_ideabank', JSON.stringify(a));
  document.getElementById('idea').value=''; renderBank();}
function pickIdeaUI(){var a=IB();
  var cat=document.getElementById('pickCat').value;
  var idea=pickIdea(a, cat);
  document.getElementById('out').innerHTML=heroH('IDEA — '+cat)+'<p>'+(idea||'No ideas in this category yet — add one above.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearIdeas(){if(confirm('Clear the whole bank?')){localStorage.removeItem('wt_ideabank'); renderBank();}}
function renderBank(){var a=IB();
  document.getElementById('out').innerHTML=heroH('VIDEO IDEA BANK — '+a.length+' idea(s)')
    +a.map(function(i){return '<p>['+i.cat+'] '+i.idea+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBank();

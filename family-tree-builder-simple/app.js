
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FT(){try{return JSON.parse(localStorage.getItem('wt_familytree')||'[]');}catch(e){return [];}}
function addMember(){var name=document.getElementById('name').value.trim();
  if(!name){alert('Enter a name.');return;}
  var a=FT(); a.push({name:name, relation:document.getElementById('relation').value});
  localStorage.setItem('wt_familytree', JSON.stringify(a));
  document.getElementById('name').value=''; renderTree();}
function clearTree(){if(confirm('Clear the tree?')){localStorage.removeItem('wt_familytree'); renderTree();}}
function renderTree(){var a=FT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY TREE — '+a.length+' member(s)</h3>'
    +a.map(function(m){return '<p>['+m.relation+'] '+m.name+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderTree();

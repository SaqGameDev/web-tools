
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RL(){try{return JSON.parse(localStorage.getItem('wt_layout')||'[]');}catch(e){return [];}}
function itemArea(w, l){return Math.round(w*l*100)/100;}
function addFurniture(){var name=document.getElementById('item').value.trim();
  var w=parseFloat(document.getElementById('w').value), l=parseFloat(document.getElementById('l').value);
  if(!name||!w||!l){alert('Enter furniture name, width and length.');return;}
  var a=RL(); a.push({name:name, w:w, l:l, color:document.getElementById('color').value});
  localStorage.setItem('wt_layout', JSON.stringify(a));
  document.getElementById('item').value=''; renderLayout();}
function clearLayout(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_layout'); renderLayout();}}
function renderLayout(){var a=RL();
  var roomW=parseFloat(document.getElementById('roomW').value)||0, roomL=parseFloat(document.getElementById('roomL').value)||0;
  var roomArea=Math.round(roomW*roomL*100)/100;
  var used=a.reduce(function(n,r){return n+itemArea(r.w, r.l);},0);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ROOM LAYOUT — '+roomW+'m x '+roomL+'m = '+roomArea+' sq m</h3>'
    +'<p>Furniture uses '+used+' sq m of '+roomArea+' sq m.</p>'
    +a.map(function(r){var fits=(r.w<=roomW&&r.l<=roomL)?'Fits':'TOO BIG for this room';
      return '<p><span style="display:inline-block;width:16px;height:16px;background:'+r.color+';border:1px solid #999"></span> <b>'+r.name+':</b> '+r.w+'m x '+r.l+'m = '+itemArea(r.w, r.l)+' sq m — '+fits+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLayout();

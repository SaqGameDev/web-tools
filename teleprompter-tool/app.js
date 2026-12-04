
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TP={timer:null};
function readTimeMinutes(words, wpm){return Math.round(words/wpm*10)/10;}
function wordCount(text){return text.trim().split(/\s+/).filter(Boolean).length;}
function startPrompter(){
  var text=document.getElementById('script').value.trim();
  if(!text){alert('Paste a script first.');return;}
  var wpm=parseInt(document.getElementById('wpm').value,10)||150;
  var size=document.getElementById('size').value;
  var words=wordCount(text);
  var out=document.getElementById('out');
  out.innerHTML='<h3 style="font-size:24px">TELEPROMPTER — '+words+' words, about '+readTimeMinutes(words, wpm)+' min at '+wpm+' wpm</h3>'
    +'<div id="tpScroll" style="height:200px;overflow:hidden;background:#111;color:#fff;border-radius:8px;padding:16px;font-size:'+size+'px;line-height:1.6"><p>'+text+'</p></div>';
  out.style.display='block';
  var box=document.getElementById('tpScroll');
  TP.timer=setInterval(function(){box.scrollTop+=1;}, 1000/(wpm/60*0.5));
}
function stopPrompter(){if(TP.timer){clearInterval(TP.timer); TP.timer=null;}}

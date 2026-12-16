// Theme toggle: defaults to system preference (prototype behaviour), persisted
var btn = document.getElementById('themeBtn');
if (btn) btn.addEventListener('click', function(){
  var root = document.documentElement;
  var current = root.getAttribute('data-theme');
  if(!current){
    current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch(e) {}
});

// Case-study tabs (prototype behaviour + keyboard support)
var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
function selectTab(tab, focus){
  tabs.forEach(function(t){ t.setAttribute('aria-selected','false'); t.tabIndex = -1; });
  tab.setAttribute('aria-selected','true'); tab.tabIndex = 0;
  document.querySelectorAll('.panel').forEach(function(p){ p.classList.remove('on'); });
  var panel = document.getElementById(tab.getAttribute('data-panel'));
  if (panel) panel.classList.add('on');
  if (focus) tab.focus();
}
tabs.forEach(function(tab, i){
  tab.addEventListener('click', function(){ selectTab(tab, false); });
  tab.addEventListener('keydown', function(e){
    var j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = tabs.length - 1;
    if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
  });
});

// Scrollspy for nav (prototype)
var links = document.querySelectorAll('nav.links a');
var sections = ['writing','work','leadership','about','contact'].map(function(id){
  return document.getElementById(id);
}).filter(Boolean);
if('IntersectionObserver' in window && sections.length){
  var spy = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){
          var href = a.getAttribute('href') || '';
          a.classList.toggle('active', href.slice(href.indexOf('#')) === '#' + e.target.id);
        });
      }
    });
  }, {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(function(s){ spy.observe(s); });
}

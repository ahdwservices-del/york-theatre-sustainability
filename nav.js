// Shared main navigation behaviour: dropdown groups on wide screens, one Menu button on phones.
(function(){
  document.documentElement.classList.add("js");
  var nav = document.querySelector(".gnav");
  if(!nav) return;
  var toggle = nav.querySelector(".nav-toggle");
  var groups = [].slice.call(nav.querySelectorAll(".grp-btn"));
  var phone = window.matchMedia("(max-width:760px)");

  function closeGroups(except){
    groups.forEach(function(b){ if(b!==except) b.setAttribute("aria-expanded","false"); });
  }
  function setMenu(open){
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.lastChild.textContent = open ? " Close" : " Menu";
  }

  groups.forEach(function(b){
    b.addEventListener("click", function(){
      if(phone.matches) return;
      var open = b.getAttribute("aria-expanded")!=="true";
      closeGroups(b);
      b.setAttribute("aria-expanded", open);
    });
  });
  toggle.addEventListener("click", function(){ setMenu(!nav.classList.contains("open")); });

  // Close on outside click, on Escape, and after choosing a link (in-page links don't reload).
  document.addEventListener("click", function(e){
    if(!nav.contains(e.target)){ closeGroups(); setMenu(false); }
  });
  document.addEventListener("keydown", function(e){
    if(e.key==="Escape"){ closeGroups(); setMenu(false); }
  });
  nav.addEventListener("click", function(e){
    if(e.target.closest("a")){ closeGroups(); setMenu(false); }
  });
  phone.addEventListener && phone.addEventListener("change", function(){ closeGroups(); setMenu(false); });
})();

// script.js - comportamento simples
document.addEventListener('DOMContentLoaded', function(){
  // smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if(target){
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Inscrever-se button - open vestibulinho site (empty for now)
  document.getElementById('inscreverBtn').addEventListener('click', function(){
    // Replace the URL below with the real vestibulinho site when available
    var url = 'https://example.com/vestibulinho-2025';
    window.open(url, '_blank');
  });

  // Current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
});

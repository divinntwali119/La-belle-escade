// Navigation mobile : Bootstrap gère l'ouverture et la fermeture du menu.
// Bandeau cookies : le choix est conservé dans le navigateur.
document.addEventListener('DOMContentLoaded', function () {
  const banner = document.getElementById('cookieBanner');
  if (banner && !localStorage.getItem('belleEscadeCookieChoice')) banner.classList.add('show');
  document.querySelectorAll('[data-cookie-choice]').forEach(function(button){
    button.addEventListener('click', function(){
      localStorage.setItem('belleEscadeCookieChoice', button.dataset.cookieChoice);
      if (banner) banner.classList.remove('show');
    });
  });
  // Le formulaire de réservation est une maquette front-end : aucun envoi n'est effectué sans serveur.
  const form = document.getElementById('reservationForm');
  if(form) form.addEventListener('submit', function(event){
    event.preventDefault();
    const message = document.getElementById('formMessage');
    if(message) message.textContent = "Merci. Cette démonstration n’envoie pas encore les demandes : connectez le formulaire à une adresse e-mail ou à un serveur avant la mise en ligne.";
  });
}); 

// Filtres de la section « Nos services ».
document.addEventListener('DOMContentLoaded', function () {
  const filters = document.querySelectorAll('[data-service-filter]');
  const cards = document.querySelectorAll('.service-item-card');
  const empty = document.getElementById('serviceEmpty');
  if (!filters.length || !cards.length) return;
  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      const category = filter.dataset.serviceFilter;
      let visibleCount = 0;
      filters.forEach(function (item) {
        const active = item === filter;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (card) {
        const visible = category === 'all' || card.dataset.serviceCategory === category;
        card.hidden = !visible;
        if (visible) visibleCount++;
      });
      if (empty) empty.hidden = visibleCount > 0;
    });
  });
});


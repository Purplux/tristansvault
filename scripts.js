document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  const genreCards = document.querySelectorAll('.genre-card');
  const backBtns = document.querySelectorAll('.back-btn');
  const gameFrame = document.getElementById('game-frame');
  const currentGameTitle = document.getElementById('current-game-title');
  const backToGenreBtn = document.getElementById('back-to-genre');
  const fullscreenBtn = document.getElementById('fullscreen-btn');

  const gamesData = {
    horror: [
      { title: 'FNAF 1', url: 'games/FNAF1.html' },
      { title: 'FNAF 2', url: 'games/FNAF2.html' },
      { title: 'FNAF 4', url: 'games/FNAF4.html' },
      { title: 'FNAF Sister Location', url: 'games/FNAFSL.html' },
      { title: 'Hungry Lamu', url: 'games/HUNGRYLAMU.html' },
    ],
    io: [
      { title: 'Konkr.io', url: 'games/KONKR.IO.html' },
      { title: 'Kour.io', url: 'games/KOUR.IO.html' },
      { title: 'Slither.io', url: 'games/SLITHER.html' },
      { title: 'Snowball.io', url: 'games/SNOWBALL.IO.html' },
      { title: 'Stackball.io', url: 'games/STACKBALL.IO.html' },
      { title: 'Agar.io', url: 'games/AGAR.html' },
    ],
  popular: [
      { title: 'Steal A Brainrot', url: 'games/BRAINROT.html' },
      { title: 'Undertale Yellow', url: 'games/UNDERTALEY.html' },
      { title: 'Pokemon Sword & Shield', url: 'games/SWORDANDSHIELD.html' },
      { title: 'BitLife', url: 'games/BIT.html' }
    ],
  };

  function showPage(pageId) {
    pages.forEach(page => {
      page.classList.toggle('active', page.id === pageId);
    });
  }

  function loadGames(genre) {
    const grid = document.getElementById(`${genre}-games`);
    if (!grid) return;
    grid.innerHTML = '';
    const genreGames = gamesData[genre] || [];
    genreGames.forEach(game => {
      const btn = document.createElement('button');
      btn.className = 'game-card';
      btn.textContent = game.title;
      btn.addEventListener('click', () => {
        currentGameTitle.textContent = game.title;
        gameFrame.src = game.url;
        showPage('game-player');
      });
      grid.appendChild(btn);
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.dataset.page;
      if (page === 'home' || page === 'about' || page === 'contact') {
        showPage(`${page}-page`);
        navLinks.forEach(lnk => lnk.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  genreCards.forEach(card => {
    card.addEventListener('click', () => {
      const genre = card.dataset.genre;
      loadGames(genre);
      showPage(`${genre}-page`);
      navLinks.forEach(lnk => lnk.classList.remove('active'));
    });
  });

  backBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showPage('home-page');
      gameFrame.src = '';
      currentGameTitle.textContent = '';
      navLinks.forEach(lnk => lnk.classList.remove('active'));
      document.querySelector('.nav-link[data-page="home"]').classList.add('active');
    });
  });

  backToGenreBtn.addEventListener('click', () => {
    const visibleGenrePage = Array.from(pages).find(page =>
      page.classList.contains('active') && page.classList.contains('genre-page')
    );
    if (!visibleGenrePage) {
      showPage('home-page');
      navLinks.forEach(lnk => lnk.classList.remove('active'));
      document.querySelector('.nav-link[data-page="home"]').classList.add('active');
      return;
    }
    showPage(visibleGenrePage.id);
  });

  fullscreenBtn.addEventListener('click', () => {
    if (gameFrame.requestFullscreen) {
      gameFrame.requestFullscreen();
    } else if (gameFrame.webkitRequestFullscreen) {
      gameFrame.webkitRequestFullscreen();
    } else if (gameFrame.msRequestFullscreen) {
      gameFrame.msRequestFullscreen();
    } else {
      alert('Fullscreen not supported by this browser.');
    }
  });

  // Initialize homepage and navigation
  showPage('home-page');
  navLinks.forEach(lnk => lnk.classList.remove('active'));
  document.querySelector('.nav-link[data-page="home"]').classList.add('active');
});
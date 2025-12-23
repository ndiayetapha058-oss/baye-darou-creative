// ============================================
// SYSTÈME D'AUTHENTIFICATION
// ============================================

// Fonction pour sauvegarder la session
function saveSession(userEmail) {
  const sessionData = {
    email: userEmail,
    loginTime: new Date().toISOString(),
    isLoggedIn: true
  };
  localStorage.setItem('userSession', JSON.stringify(sessionData));
}

// Fonction pour récupérer la session
function getSession() {
  const sessionData = localStorage.getItem('userSession');
  if (sessionData) {
    return JSON.parse(sessionData);
  }
  return null;
}

// Fonction pour vérifier si l'utilisateur est connecté
function isLoggedIn() {
  const session = getSession();
  return session && session.isLoggedIn === true;
}

// Fonction pour déconnecter l'utilisateur
function logout() {
  localStorage.removeItem('userSession');
  window.location.href = 'index.html';
}

// Exposer les fonctions globalement
window.logout = logout;
window.getSession = getSession;
window.isLoggedIn = isLoggedIn;
window.saveSession = saveSession;
window.updateMenu = updateMenu;

// Fonction pour mettre à jour le menu selon l'état de connexion
function updateMenu() {
  const navButtons = document.querySelector('.nav-buttons');
  
  if (!navButtons) return; // Si le conteneur n'existe pas, sortir
  
  // Vider complètement le conteneur pour éviter les doublons
  navButtons.innerHTML = '';
  
  if (isLoggedIn()) {
    const session = getSession();
    
    // Créer le bouton "Mon compte"
    const accountBtn = document.createElement('a');
    accountBtn.href = 'dashboard.html';
    accountBtn.className = 'btn-nav btn-account-nav';
    accountBtn.textContent = 'Mon compte';
    navButtons.appendChild(accountBtn);
    
    // Créer le bouton "Déconnexion"
    const logoutBtn = document.createElement('a');
    logoutBtn.href = '#';
    logoutBtn.className = 'btn-nav btn-logout-nav';
    logoutBtn.textContent = 'Déconnexion';
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        logout();
      }
    });
    navButtons.appendChild(logoutBtn);
  } else {
    // Créer le bouton "Connexion"
    const loginBtn = document.createElement('a');
    loginBtn.href = 'login.html';
    loginBtn.className = 'btn-nav btn-login-nav';
    loginBtn.textContent = 'Connexion';
    navButtons.appendChild(loginBtn);
  }
}

// Initialiser le menu au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
  updateMenu();
});


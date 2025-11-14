
document.addEventListener('DOMContentLoaded', (event) => {
    
 
    const menuButton = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
      
        menuButton.addEventListener('click', () => {
            
            mobileMenu.classList.toggle('hidden');
        });
    } else {
        console.error("Could not find mobile menu button or mobile menu element.");
    }
  
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

});
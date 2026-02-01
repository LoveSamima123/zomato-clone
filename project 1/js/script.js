// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // Adding animation to the main text
    const mainText = document.querySelector('main p');
    mainText.classList.add('fade-in');

    // Adding hover effect to the logo
    const logo = document.querySelector('.logo img');
    logo.addEventListener('mouseenter', () => {
        logo.style.transform = 'scale(1.1)';
        logo.style.transition = 'transform 0.3s ease-in-out';
    });

    logo.addEventListener('mouseleave', () => {
        logo.style.transform = 'scale(1)';
    });

    // Search input animation
    const searchInput = document.querySelector('main input');
    searchInput.addEventListener('focus', () => {
        searchInput.style.boxShadow = '0 0 10px 2px rgba(255, 255, 255, 0.6)';
    });

    searchInput.addEventListener('blur', () => {
        searchInput.style.boxShadow = 'none';
    });
});


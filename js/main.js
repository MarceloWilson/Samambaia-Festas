document.addEventListener('DOMContentLoaded', () => {
    
    // Efeito de Compactação e Sombra no Header ao Scrolar
    const header = document.getElementById('header');
    const headerContent = header.querySelector('.header-content');
    const logoImg = header.querySelector('.logo-img');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.style.boxShadow = 'var(--shadow-md)';
            headerContent.style.padding = '0.5rem 2rem';
            headerContent.style.gap = '0.5rem';
            if(logoImg) logoImg.style.height = '45px'; // Diminui a logo no scroll para não ocupar muita tela
        } else {
            header.style.boxShadow = 'none';
            headerContent.style.padding = '1rem 2rem';
            headerContent.style.gap = '1rem';
            if(logoImg) logoImg.style.height = '60px'; // Logo volta ao tamanho normal
        }
    });

    // Inicia os scripts complementares
    if(typeof InitCalculators === 'function') InitCalculators();
    if(typeof InitGallery === 'function') InitGallery();
    if(typeof InitAnimations === 'function') InitAnimations();
});
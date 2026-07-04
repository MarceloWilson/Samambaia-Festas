document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efeito de Sombra no Header ao Scrolar
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.04)';
            header.style.padding = '0';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 2. Setup Inicial do site (pode interagir com outros arquivos)
    if(typeof InitCalculators === 'function') InitCalculators();
    if(typeof InitGallery === 'function') InitGallery();
    if(typeof InitAnimations === 'function') InitAnimations();

});
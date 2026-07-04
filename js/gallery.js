function InitGallery() {
    const galleryContainer = document.getElementById('mainGallery');
    
    // Layout Grid injetado via JS apenas se o container existir
    if (!galleryContainer) return;

    // Ajuste de layout dinâmico no container
    galleryContainer.style.display = 'grid';
    galleryContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
    galleryContainer.style.gap = '1.5rem';
    galleryContainer.style.marginTop = '3rem';

    // Array representando as imagens de inspiração (Balões, Velas, etc)
    const items = [
        { id: 1, title: 'Arranjos Orgânicos' },
        { id: 2, title: 'Velas Personalizadas' },
        { id: 3, title: 'Mesas Temáticas' },
        { id: 4, title: 'Bouquet de Balões' }
    ];

    items.forEach((item, index) => {
        const div = document.createElement('div');
        
        // Estilos e atributos para animação
        div.className = 'gallery-item hover-lift';
        div.setAttribute('data-aos', 'fade-up');
        div.setAttribute('data-aos-delay', (index * 100).toString());
        
        div.style.background = 'var(--color-bg-light)';
        div.style.borderRadius = 'var(--radius-md)';
        div.style.overflow = 'hidden';
        div.style.aspectRatio = '4/5';

        // O conteúdo de cada card é um Link para o WhatsApp
        div.innerHTML = `
            <a href="https://wa.me/5561900000000?text=Olá, amei a inspiração de ${item.title} no site e quero um orçamento." 
               target="_blank" 
               style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; text-decoration: none; color: var(--color-text-muted);">
               <!-- Substituir por <img src="..."> futuramente -->
               <span>${item.title}</span>
            </a>
        `;
        
        galleryContainer.appendChild(div);
    });
}
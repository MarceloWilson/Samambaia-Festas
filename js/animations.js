function InitAnimations() {
    
    // Inicialização da biblioteca de Scroll
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,             // Anima apenas uma vez ao descer
            offset: 60,             // Inicia a animação um pouco antes
            duration: 800,          // Animação suave e não tão rápida
            easing: 'ease-out-cubic'
        });
    }

    // Animação GSAP de flutuação para o Mascote (Sofisticação)
    if (typeof gsap !== 'undefined') {
        const floatTargets = document.querySelectorAll('.gsap-float');
        
        if(floatTargets.length > 0) {
            gsap.to(floatTargets, {
                y: -15,             // Sobe 15px
                duration: 2.5,      // Duração de 2.5s
                repeat: -1,         // Loop infinito
                yoyo: true,         // Vai e volta
                ease: "sine.inOut"  // Curva de transição elegante
            });
        }
    }
}
function InitAnimations() {
    
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,             
            offset: 60,             
            duration: 800,          
            easing: 'ease-out-cubic'
        });
    }

    if (typeof gsap !== 'undefined') {
        const floatTargets = document.querySelectorAll('.gsap-float');
        
        if(floatTargets.length > 0) {
            gsap.to(floatTargets, {
                y: -15,             
                duration: 2.5,      
                repeat: -1,         
                yoyo: true,         
                ease: "sine.inOut"  
            });
        }
    }
}
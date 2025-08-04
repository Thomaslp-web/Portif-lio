// Função para gerar estrelas aleatórias no fundo
function generateStars() {
    const starCount = 90;
    const stars = document.getElementById('stars');
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.left = Math.random() * 100 + 'vw';
        
        const size = Math.random() * 1.8 + 1.2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.opacity = (Math.random() * 0.1 + 0.12).toFixed(2);
        star.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        
        stars.appendChild(star);
    }
}

// Função para controlar o carrossel de projetos
function setupCarousel() {
    const projects = document.getElementById('projects');
    const arrowLeft = document.getElementById('arrowLeft');
    const arrowRight = document.getElementById('arrowRight');
    
    if (arrowLeft && arrowRight && projects) {
        arrowLeft.onclick = () => {
            projects.scrollBy({ 
                left: -projects.offsetWidth * 0.8, 
                behavior: 'smooth' 
            });
        };
        
        arrowRight.onclick = () => {
            projects.scrollBy({ 
                left: projects.offsetWidth * 0.8, 
                behavior: 'smooth' 
            });
        };
    }
}

// Função para animação de entrada ao rolar
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(function(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight - 60) {
            el.classList.add('visible');
        } else {
            el.classList.remove('visible');
        }
    });
}

// Função para inicializar o portfólio
function initPortfolio() {
    generateStars();
    setupCarousel();
    revealOnScroll();
    
    // Adicionar event listeners
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('resize', revealOnScroll);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', initPortfolio);

// Adicionar suporte para navegação por teclado no carrossel
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        document.getElementById('arrowLeft')?.click();
    } else if (e.key === 'ArrowRight') {
        document.getElementById('arrowRight')?.click();
    }
});

// Adicionar funcionalidade de swipe para dispositivos móveis
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const projects = document.getElementById('projects');
    
    if (!projects) return;
    
    const swipeDistance = touchStartX - touchEndX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe para esquerda - próximo
            projects.scrollBy({ 
                left: projects.offsetWidth * 0.8, 
                behavior: 'smooth' 
            });
        } else {
            // Swipe para direita - anterior
            projects.scrollBy({ 
                left: -projects.offsetWidth * 0.8, 
                behavior: 'smooth' 
            });
        }
    }
}

// Adicionar observador de mutação para elementos dinâmicos
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'childList') {
            revealOnScroll();
        }
    });
});

// Observar mudanças no DOM
observer.observe(document.body, {
    childList: true,
    subtree: true
});

// Função para otimizar performance em dispositivos móveis
function optimizeForMobile() {
    const isMobile = window.innerWidth <= 700;
    
    if (isMobile) {
        // Reduzir o número de estrelas em dispositivos móveis
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index % 2 === 0) {
                star.style.display = 'none';
            }
        });
    }
}

// Executar otimização quando a página carregar e quando redimensionar
window.addEventListener('load', optimizeForMobile);
window.addEventListener('resize', optimizeForMobile);

// Função para preload de imagens
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Inicializar preload de imagens
preloadImages();

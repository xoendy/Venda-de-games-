/* =============================================
   GAMEZONE - JAVASCRIPT INTERATIVO
   ============================================= */

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    // VARIÁVEIS GLOBAIS
    // =============================================
    let cartCount = 3; // Quantidade inicial no carrinho
    const cartBadge = document.querySelector('.cart-badge');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    const gameCards = document.querySelectorAll('.game-card');
    const categoryCards = document.querySelectorAll('.category-card');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // =============================================
    // 1. CARRINHO DE COMPRAS
    // =============================================

    /**
     * Atualiza o contador do badge do carrinho
     * com animação de pulso
     */
    function updateCartBadge() {
        cartBadge.textContent = cartCount;

        // Animação de pulso ao adicionar item
        cartBadge.style.transform = 'scale(1.5)';
        cartBadge.style.transition = 'transform 0.2s ease';

        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    }

    /**
     * Adiciona um jogo ao carrinho
     */
    function addToCart(event) {
        const button = event.currentTarget;
        const card = button.closest('.game-card');
        const gameTitle = card.querySelector('.game-card-title').textContent;

        // Incrementa contador
        cartCount++;
        updateCartBadge();

        // Feedback visual no botão
        const originalText = button.innerHTML;
        button.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
            Adicionado!
        `;
        button.style.background = 'var(--gradient-green)';
        button.style.boxShadow = '0 0 20px var(--neon-green-glow)';

        // Toast notification
        showToast(`"${gameTitle}" adicionado ao carrinho!`, 'success');

        // Restaura o botão após 2 segundos
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            button.style.boxShadow = '';
        }, 2000);
    }

    // Adiciona evento de clique em todos os botões "Add"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });

    // =============================================
    // 2. SISTEMA DE BUSCA
    // =============================================

    /**
     * Filtra jogos com base no texto digitado
     */
    function searchGames(query) {
        const searchTerm = query.toLowerCase().trim();
        let visibleCount = 0;

        gameCards.forEach(card => {
            const title = card.querySelector('.game-card-title').textContent.toLowerCase();
            const platforms = card.querySelector('.game-card-platforms').textContent.toLowerCase();

            if (title.includes(searchTerm) || platforms.includes(searchTerm)) {
                card.style.display = '';
                card.style.animation = 'fadeIn 0.4s ease';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Mostra mensagem se nenhum resultado for encontrado
        const gamesSection = document.querySelector('.games-section');
        let noResultsMsg = gamesSection.querySelector('.no-results');

        if (visibleCount === 0 && searchTerm !== '') {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results';
                noResultsMsg.style.cssText = `
                    text-align: center;
                    padding: 3rem;
                    color: var(--text-muted);
                    font-size: 1.1rem;
                `;
                noResultsMsg.innerHTML = `
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                    <p>Nenhum jogo encontrado para "<strong style="color: var(--neon-purple);">${query}</strong>"</p>
                    <p style="margin-top: 0.5rem; font-size: 0.9rem;">Tente buscar por outro termo ou plataforma</p>
                `;
                gamesSection.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }

    // Evento de input na barra de pesquisa (busca em tempo real)
    searchInput.addEventListener('input', function(e) {
        searchGames(e.target.value);
    });

    // Evento de clique no botão de busca
    searchButton.addEventListener('click', function() {
        searchGames(searchInput.value);
        searchInput.focus();
    });

    // Busca ao pressionar Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchGames(searchInput.value);
        }
    });

    // =============================================
    // 3. ANIMAÇÕES DE SCROLL (REVEAL)
    // =============================================

    /**
     * Anima elementos ao entrarem na viewport
     */
    function setupScrollReveal() {
        const revealElements = document.querySelectorAll('.game-card, .category-card, .section-header');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }

    setupScrollReveal();

    // =============================================
    // 4. CATEGORIAS - FILTRO POR CLIQUE
    // =============================================

    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;

            // Destaca a categoria selecionada
            categoryCards.forEach(c => {
                c.style.borderColor = 'var(--border-color)';
                c.style.boxShadow = 'none';
            });
            this.style.borderColor = 'var(--neon-purple)';
            this.style.boxShadow = '0 10px 30px rgba(176, 38, 255, 0.2)';

            // Simula filtro (em produção, filtraria jogos reais)
            showToast(`Filtrando jogos da categoria: ${categoryName}`, 'info');

            // Rola suavemente para a seção de jogos
            document.querySelector('.games-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // =============================================
    // 5. NAVEGAÇÃO SUAVE (SMOOTH SCROLL)
    // =============================================

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const text = this.textContent.trim();

            // Mapeia links para seções
            const sectionMap = {
                'Início': 'header',
                'Lançamentos': '.games-section',
                'Mais Vendidos': '.games-section',
                'Promoções': '.games-section',
                'Pré-Venda': '.games-section',
                'Consoles': '.categories-section',
                'Acessórios': '.categories-section'
            };

            const targetSelector = sectionMap[text];
            if (targetSelector) {
                const target = document.querySelector(targetSelector);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // =============================================
    // 6. TOAST NOTIFICATIONS
    // =============================================

    /**
     * Exibe uma notificação toast na tela
     */
    function showToast(message, type = 'info') {
        // Remove toast anterior se existir
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) existingToast.remove();

        // Cria elemento toast
        const toast = document.createElement('div');
        toast.className = 'toast-notification';

        // Cores baseadas no tipo
        const colors = {
            success: 'var(--neon-green)',
            info: 'var(--neon-purple)',
            error: '#ff4444'
        };

        toast.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--bg-card);
            border: 1px solid ${colors[type]};
            border-radius: 12px;
            padding: 1rem 1.5rem;
            color: var(--text-primary);
            font-family: var(--font-body);
            font-size: 0.9rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 20px ${colors[type]}40;
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 0.8rem;
            transform: translateX(400px);
            transition: transform 0.4s ease;
            max-width: 350px;
        `;

        // Ícone baseado no tipo
        const icons = {
            success: '✅',
            info: 'ℹ️',
            error: '❌'
        };

        toast.innerHTML = `
            <span style="font-size: 1.2rem;">${icons[type]}</span>
            <span>${message}</span>
        `;

        document.body.appendChild(toast);

        // Anima entrada
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(0)';
        });

        // Remove após 3 segundos
        setTimeout(() => {
            toast.style.transform = 'translateX(400px)';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // =============================================
    // 7. HEADER COM EFEITO DE TRANSPARÊNCIA NO SCROLL
    // =============================================

    let lastScrollY = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            header.style.backgroundColor = 'rgba(13, 13, 20, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--bg-header)';
            header.style.backdropFilter = 'none';
        }

        lastScrollY = currentScrollY;
    });

    // =============================================
    // 8. PARALLAX NO BANNER HERO
    // =============================================

    const heroBanner = document.querySelector('.hero-banner');
    const heroImage = document.querySelector('.hero-image img');

    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3;

        if (heroImage && scrolled < 600) {
            heroImage.style.transform = `translateY(${rate * 0.1}px)`;
        }
    });

    // =============================================
    // 9. CONTADOR DE ITENS NO CARRINHO (SIMULAÇÃO)
    // =============================================

    // Clique no ícone do carrinho mostra resumo
    document.querySelector('.cart-icon').addEventListener('click', function() {
        if (cartCount > 0) {
            showToast(`Você tem ${cartCount} item(s) no carrinho`, 'info');
        } else {
            showToast('Seu carrinho está vazio', 'info');
        }
    });

    // =============================================
    // 10. EFEITO DE DIGITAÇÃO NO BANNER
    // =============================================

    function typeWriterEffect() {
        const heroTitle = document.querySelector('.hero-text h2');
        if (!heroTitle) return;

        const originalHTML = heroTitle.innerHTML;
        const text = 'CYBERODYSSEY';
        let index = 0;

        // Salva o HTML original para restaurar depois
        heroTitle.dataset.original = originalHTML;

        // Limpa temporariamente para o efeito
        const purpleSpan = document.createElement('span');
        purpleSpan.className = 'highlight-purple';
        const greenSpan = document.createElement('span');
        greenSpan.className = 'highlight-green';

        heroTitle.innerHTML = '';
        heroTitle.appendChild(purpleSpan);
        heroTitle.appendChild(greenSpan);

        const interval = setInterval(() => {
            if (index < 5) {
                purpleSpan.textContent += text[index];
            } else if (index < text.length) {
                greenSpan.textContent += text[index];
            }

            index++;

            if (index >= text.length) {
                clearInterval(interval);
                // Restaura após o efeito
                setTimeout(() => {
                    heroTitle.innerHTML = heroTitle.dataset.original;
                }, 500);
            }
        }, 100);
    }

    // Inicia efeito de digitação após 1 segundo
    setTimeout(typeWriterEffect, 1000);

    // =============================================
    // 11. EFEITO DE BRILHO NOS CARDS (MOUSE MOVE)
    // =============================================

    gameCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // =============================================
    // 12. BOTÃO "VOLTAR AO TOPO"
    // =============================================

    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--gradient-purple);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 0 20px var(--neon-purple-glow);
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.transform = 'translateY(100px)';
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // =============================================
    // 13. PRELOADER (TELA DE CARREGAMENTO)
    // =============================================

    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--bg-dark);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease, visibility 0.5s ease;
    `;

    preloader.innerHTML = `
        <div style="
            width: 60px;
            height: 60px;
            border: 3px solid var(--border-color);
            border-top-color: var(--neon-purple);
            border-right-color: var(--neon-green);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        "></div>
        <p style="
            margin-top: 1.5rem;
            font-family: var(--font-display);
            color: var(--neon-purple);
            text-shadow: 0 0 10px var(--neon-purple-glow);
            font-size: 1.2rem;
        ">Carregando GameZone...</p>
    `;

    // Adiciona keyframe de spin dinamicamente
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(styleSheet);

    document.body.appendChild(preloader);

    // Remove preloader após carregamento
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => preloader.remove(), 500);
        }, 800);
    });

    // =============================================
    // 14. CONTADOR DE VISITAS (LOCALSTORAGE)
    // =============================================

    function updateVisitCounter() {
        let visits = localStorage.getItem('gamezone_visits') || 0;
        visits = parseInt(visits) + 1;
        localStorage.setItem('gamezone_visits', visits);

        // Mostra toast de boas-vindas na primeira visita
        if (visits === 1) {
            setTimeout(() => {
                showToast('Bem-vindo à GameZone! 🎮', 'success');
            }, 2000);
        }
    }

    updateVisitCounter();

    // =============================================
    // 15. EFEITO DE PARTÍCULAS NO MOUSE
    // =============================================

    let particles = [];
    const maxParticles = 20;

    document.addEventListener('mousemove', function(e) {
        if (particles.length < maxParticles && Math.random() > 0.9) {
            createParticle(e.clientX, e.clientY);
        }
    });

    function createParticle(x, y) {
        const particle = document.createElement('div');
        const isPurple = Math.random() > 0.5;

        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${isPurple ? 'var(--neon-purple)' : 'var(--neon-green)'};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            box-shadow: 0 0 10px ${isPurple ? 'var(--neon-purple-glow)' : 'var(--neon-green-glow)'};
        `;

        document.body.appendChild(particle);
        particles.push(particle);

        // Anima e remove
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 3 + 1;
        let opacity = 1;
        let posX = x;
        let posY = y;

        const animate = () => {
            posX += Math.cos(angle) * velocity;
            posY += Math.sin(angle) * velocity;
            opacity -= 0.02;

            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
                particles = particles.filter(p => p !== particle);
            }
        };

        requestAnimationFrame(animate);
    }

    // =============================================
    // 16. TECLAS DE ATALHO
    // =============================================

    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K = focar na busca
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        // ESC = limpar busca
        if (e.key === 'Escape') {
            searchInput.value = '';
            searchGames('');
            searchInput.blur();
        }
    });

    // =============================================
    // 17. HORA ATUAL NO FOOTER
    // =============================================

    function updateFooterTime() {
        const footer = document.querySelector('.footer-bottom p');
        if (footer) {
            const year = new Date().getFullYear();
            footer.innerHTML = `© ${year} GameZone. Todos os direitos reservados. Desenvolvido com 💜 e 💚.`;
        }
    }

    updateFooterTime();

    // =============================================
    // 18. EFEITO DE ONDA NOS BOTÕES
    // =============================================

    document.querySelectorAll('.btn, .btn-add-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 0;
                height: 0;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Adiciona keyframe de ripple
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // =============================================
    // 19. SIMULAÇÃO DE PROMOÇÃO COM CONTAGEM REGRESSIVA
    // =============================================

    function addCountdownToBanner() {
        const heroText = document.querySelector('.hero-text');
        if (!heroText) return;

        const countdownDiv = document.createElement('div');
        countdownDiv.className = 'countdown-timer';
        countdownDiv.style.cssText = `
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
            font-family: var(--font-display);
        `;

        // Data alvo: 3 dias a partir de agora
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 3);

        function updateCountdown() {
            const now = new Date();
            const diff = targetDate - now;

            if (diff <= 0) {
                countdownDiv.innerHTML = '<span style="color: var(--neon-green); text-shadow: 0 0 10px var(--neon-green-glow);">PROMOÇÃO ATIVA!</span>';
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            countdownDiv.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 900; color: var(--neon-purple); text-shadow: 0 0 10px var(--neon-purple-glow);">${String(days).padStart(2, '0')}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">DIAS</div>
                </div>
                <div style="font-size: 1.5rem; color: var(--neon-purple);">:</div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 900; color: var(--neon-purple); text-shadow: 0 0 10px var(--neon-purple-glow);">${String(hours).padStart(2, '0')}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">HRS</div>
                </div>
                <div style="font-size: 1.5rem; color: var(--neon-purple);">:</div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 900; color: var(--neon-green); text-shadow: 0 0 10px var(--neon-green-glow);">${String(minutes).padStart(2, '0')}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">MIN</div>
                </div>
                <div style="font-size: 1.5rem; color: var(--neon-green);">:</div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 900; color: var(--neon-green); text-shadow: 0 0 10px var(--neon-green-glow);">${String(seconds).padStart(2, '0')}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">SEG</div>
                </div>
            `;
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);

        // Insere antes dos botões
        const buttonsDiv = heroText.querySelector('.hero-buttons');
        heroText.insertBefore(countdownDiv, buttonsDiv);
    }

    addCountdownToBanner();

    // =============================================
    // 20. CONSOLE EASTER EGG
    // =============================================

    console.log('%c🎮 GAMEZONE', 'font-size: 30px; font-weight: bold; color: #b026ff; text-shadow: 0 0 10px #b026ff;');
    console.log('%cBem-vindo ao console do desenvolvedor!', 'font-size: 14px; color: #39ff14;');
    console.log('%cDica: Use Ctrl+K para buscar jogos rapidamente.', 'font-size: 12px; color: #a0a0b0;');

});
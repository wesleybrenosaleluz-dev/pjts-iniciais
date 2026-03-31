// JS semântico para gerar o site spotiwes inspirado em spotify
// Cada bloco de criação usa comentário explicativo por linha/etapa.

// Função auxiliar para criar elementos com propriedades simples
function create(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
        if (key === 'className') el.className = value;
        else if (key === 'textContent') el.textContent = value;
        else if (key === 'innerHTML') el.innerHTML = value;
        else if (key === 'onerror') el.onerror = value; // permite fallback para imagens
        else el.setAttribute(key, value);
    });
    children.forEach(child => {
        if (child) el.append(child);
    });
    return el;
}

// Alvo principal
const app = document.getElementById('app');

// Header semântico com logo + busca
const header = create('header', { className: 'container' });
const headerInner = create('div', { className: 'header-inner' });

// Criar h1 com microfone personalizado
const h1 = create('h1', { });
h1.innerHTML = `<svg class="mic-icon" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: inline-block; margin-right: 8px; vertical-align: middle; filter: drop-shadow(0 0 8px rgba(255, 107, 107, 0.6));"><circle cx="20" cy="15" r="6" fill="#ff6b6b"/><path d="M20 21 Q14 21 14 26 Q14 29 17 30 L23 30 Q26 29 26 26 Q26 21 20 21" fill="#ff6b6b"/><path d="M12 26 L12 32 M28 26 L28 32 M10 32 L30 32" stroke="#ff6b6b" stroke-width="1.5" stroke-linecap="round"/></svg><span>spotiwes</span>`;

headerInner.append(
    h1,
    create('form', { className: 'search-form', action: '#', 'aria-label': 'Pesquisar música' },
        create('input', { type: 'search', placeholder: 'Pesquisar artistas, álbuns, faixas...' }),
        create('button', { type: 'submit', textContent: 'Buscar' })
    )
);
header.append(headerInner);

// Navegação semântica
const nav = create('nav', { className: 'container', 'aria-label': 'Menu principal' });
const navList = create('ul', { className: 'main-menu' });
['Home', 'Explorar', 'Biblioteca', 'Favoritos', 'Premium'].forEach((item, index) => {
    navList.append(create('li', {}, create('a', { href: ['#home', '#explore', '#library', '#favorites', '#premium'][index], textContent: item })));
});
nav.append(navList);

// Hero
const hero = create('section', { id: 'home', className: 'hero', 'aria-labelledby': 'home-title' });
hero.append(
    create('div', {},
        create('h2', { id: 'home-title', textContent: 'Descubra músicas e podcasts em spotiwes' }),
        create('p', { textContent: 'Inspirado no visual do Spotify, este site apresenta seções de playlists, lançamentos e recomendações personalizadas em HTML semântico.' })
    ),
    create('img', {
        src: 'https://images.unsplash.com/photo-1689111529117-86e6d52bb77e?auto=format&fit=crop&w=400&q=80',
        alt: 'Logo spotiwes alternativa',
        className: 'hero-img',
        onerror: function () {
            this.src = 'https://via.placeholder.com/220x160/990000/ffffff?text=spotiwes+logo';
        }
    })
);

// Seção de playlists (cards) com capas e tema 'anime'
const explore = create('section', { id: 'explore', className: 'content-section', 'aria-labelledby': 'explore-title' });
explore.append(create('h3', { id: 'explore-title', textContent: 'Para você' }));
const grid = create('div', { className: 'playlist-grid' });
[
    { name: 'Top Hits Anime', desc: 'Músicas animadas estilo stay alive, anime vibe.', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80' },
    { name: 'Relax Otaku', desc: 'Trilhas calmantes de animes shojo.', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80' },
    { name: 'J-Pop Fantasy', desc: 'Novas faixas de J-pop inspiradas em trilhas animês.', img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80' }
].forEach(item => {
    grid.append(create('article', { className: 'card' },
        create('img', {
            src: item.img,
            alt: item.name + ' capa',
            style: 'border-radius: 8px; width: 100%; height: auto; margin-bottom: 10px;',
            onerror: function () {
                this.src = 'https://via.placeholder.com/400x250/550000/ffffff?text=' + encodeURIComponent(item.name);
            }
        }),
        create('h4', { textContent: item.name }),
        create('p', { textContent: item.desc })
    ));
});
explore.append(grid);

// Seção favoritos com visual de playlist de anime
const favorites = create('section', { id: 'favorites', className: 'content-section', 'aria-labelledby': 'favorites-title' });
favorites.append(create('h3', { id: 'favorites-title', textContent: 'Músicas Favoritas' }));
const favoriteList = create('ul', { className: 'favorite-list' });
[
    { title: 'Tô na Vibe', artist: 'Badman Sicko', img: 'https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=300&q=80' },
    { title: 'Noite Vermelha', artist: 'Vibe Intensa', img: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=300&q=80' },
    { title: 'Ritmo Noturno', artist: 'Shadows', img: 'https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=300&q=80' },
    { title: 'Coração de Marte', artist: 'Neon Samba', img: 'https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee?auto=format&fit=crop&w=300&q=80' },
    { title: 'Eclipse', artist: 'Scarlat Sunset', img: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=300&q=80' }
].forEach(song => {
    favoriteList.append(create('li', {},
        create('img', { src: song.img, alt: song.title + ' capa', style: 'width: 45px; height:45px; border-radius:6px; margin-right:10px; vertical-align:middle;' }),
        create('span', { textContent: `${song.title} - ${song.artist}` })
    ));
});
favorites.append(favoriteList);

// Seção biblioteca
const library = create('section', { id: 'library', className: 'content-section', 'aria-labelledby': 'library-title' });
library.append(create('h3', { id: 'library-title', textContent: 'Sua Biblioteca' }));
const aside = create('aside');
const libraryList = create('ul', { className: 'library-list' });
[
    { name: 'Ouvidas recentemente', img: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=300&q=80' },
    { name: 'Artistas que você segue', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80' },
    { name: 'Álbuns salvos', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80' }
].forEach(item => libraryList.append(create('li', {},
    create('img', { src: item.img, alt: item.name + ' ícone', style: 'width: 45px; height:45px; border-radius:6px; margin-right:10px; vertical-align:middle;' }),
    create('span', { textContent: item.name })
)));
aside.append(libraryList);
library.append(aside);

// Footer
const footer = create('footer', { className: 'container footer' }, create('p', { textContent: '© 2026 spotiwes. Site de demonstração inspirado no Spotify.' }));

// Montagem final no DOM
app.append(header, nav, hero, explore, favorites, library, footer);

// Animação leve
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 150);
    });
});

// Efeito de zoom ao clicar em "Explorar" / "Para você"
document.addEventListener('click', (e) => {
    // Verifica se o clique foi em um link que leva a #explore
    if (e.target.getAttribute('href') === '#explore') {
        // Aguarda um pouco e depois remove qualquer classe zoom anterior
        const exploreSection = document.getElementById('explore');
        if (exploreSection) {
            // Remove classe se existir
            exploreSection.classList.remove('zoom-active');
            // Dispara reflow para resetar animação
            void exploreSection.offsetWidth;
            // Adiciona classe novamente para reativar animação
            exploreSection.classList.add('zoom-active');
            // Scroll suave até a seção
            setTimeout(() => {
                exploreSection.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    }
    
    // Efeito de zoom ao clicar nos cards de playlists
    const card = e.target.closest('.card');
    if (card) {
        // Remove classe zoom se existir para resetar
        card.classList.remove('zoom-active');
        // Força reflow para reativar animação
        void card.offsetWidth;
        // Adiciona classe zoom-active para disparar animação
        card.classList.add('zoom-active');
        // Remove classe após animação terminar (0.6s)
        setTimeout(() => {
            card.classList.remove('zoom-active');
        }, 600);
    }
});


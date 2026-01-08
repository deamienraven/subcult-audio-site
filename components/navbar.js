
class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                nav {
                    background: rgba(5, 5, 5, 0.85);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255, 0, 0, 0.1);
                }
                .nav-link {
                    position: relative;
                    padding: 0.5rem 0;
                    font-weight: 500;
                    letter-spacing: 0.05em;
                }
                .nav-link::before {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(90deg, #ff0000, #00ff9d);
                    transition: width 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .nav-link:hover::before {
                    width: 100%;
                }
                .cart-indicator {
                    position: relative;
                }
                .cart-indicator::after {
                    content: '3';
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    width: 18px;
                    height: 18px;
                    background: #ff0000;
                    color: white;
                    font-size: 10px;
                    font-weight: bold;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .mobile-menu {
                    background: rgba(10, 10, 10, 0.98);
                    backdrop-filter: blur(30px);
                    border-top: 1px solid rgba(255, 0, 0, 0.2);
                }
                .logo-glow {
                    text-shadow: 0 0 30px rgba(255, 0, 0, 0.5);
                }
            </style>
            <nav class="fixed w-full z-50 top-0 left-0">
                <div class="max-w-7xl mx-auto px-6 py-5">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center">
                            <a href="/" class="flex items-center gap-3">
                                <div class="w-3 h-3 bg-blood rounded-full animate-pulse"></div>
                                <span class="text-white font-bold text-2xl tracking-tighter logo-glow">SUBCULT</span>
                            </a>
                        </div>
                        <div class="hidden md:flex items-center space-x-12">
                            <a href="/" class="nav-link text-white/80 hover:text-white text-sm font-bold tracking-widest">HOME</a>
                            <a href="#products" class="nav-link text-white/80 hover:text-white text-sm font-bold tracking-widest">COLLECTIONS</a>
                            <a href="#about" class="nav-link text-white/80 hover:text-white text-sm font-bold tracking-widest">ABOUT</a>
                            <a href="#" class="nav-link text-white/80 hover:text-white text-sm font-bold tracking-widest">ARTISTS</a>
                            <a href="#" class="nav-link text-white/80 hover:text-white text-sm font-bold tracking-widest">BLOG</a>
                            <a href="#" class="text-white/80 hover:text-white transition-colors duration-300 cart-indicator">
                                <i data-feather="shopping-bag" class="w-5 h-5"></i>
                            </a>
                        </div>
                        <div class="md:hidden flex items-center gap-6">
                            <a href="#" class="text-white">
                                <i data-feather="shopping-bag" class="w-5 h-5"></i>
                            </a>
                            <button id="mobile-menu-button" class="text-white focus:outline-none">
                                <i data-feather="menu" class="w-6 h-6"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div id="mobile-menu" class="mobile-menu hidden md:hidden">
                    <div class="px-6 py-8 space-y-6">
                        <a href="/" class="block text-white/90 hover:text-white text-xl font-bold tracking-widest transition-all duration-300 hover:pl-4">HOME</a>
                        <a href="#products" class="block text-white/90 hover:text-white text-xl font-bold tracking-widest transition-all duration-300 hover:pl-4">COLLECTIONS</a>
                        <a href="#about" class="block text-white/90 hover:text-white text-xl font-bold tracking-widest transition-all duration-300 hover:pl-4">ABOUT</a>
                        <a href="#" class="block text-white/90 hover:text-white text-xl font-bold tracking-widest transition-all duration-300 hover:pl-4">ARTISTS</a>
                        <a href="#" class="block text-white/90 hover:text-white text-xl font-bold tracking-widest transition-all duration-300 hover:pl-4">BLOG</a>
                        <div class="pt-8 border-t border-white/10">
                            <a href="#" class="inline-flex items-center gap-3 text-blood hover:text-neon">
                                <i data-feather="log-in" class="w-5 h-5"></i>
                                <span class="font-bold tracking-widest text-sm">LOGIN</span>
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        // Mobile menu toggle
        const mobileMenuButton = this.shadowRoot.getElementById('mobile-menu-button');
        const mobileMenu = this.shadowRoot.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                feather.replace();
            } else {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);
>
class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    color: #ff0000;
                    transform: translateY(-3px);
                }
            </style>
            <footer class="bg-black border-t border-silver border-opacity-10 py-12 px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 class="text-blood text-lg font-bold mb-4">SUB CULT AUDIO</h3>
                            <p class="text-silver text-opacity-70 text-sm">
                                Premium urban soundscapes for the next generation.
                            </p>
                        </div>
<div>
                            <h3 class="text-blood text-lg font-bold mb-4">QUICK LINKS</h3>
                            <ul class="space-y-2">
                                <li><a href="/" class="text-silver text-opacity-70 hover:text-blood text-sm">Home</a></li>
                                <li><a href="#products" class="text-silver text-opacity-70 hover:text-blood text-sm">Products</a></li>
                                <li><a href="#about" class="text-silver text-opacity-70 hover:text-blood text-sm">About</a></li>
                                <li><a href="#" class="text-silver text-opacity-70 hover:text-blood text-sm">Artists</a></li>
                                <li><a href="#" class="text-silver text-opacity-70 hover:text-blood text-sm">Blog</a></li>
                                <li><a href="#" class="text-silver text-opacity-70 hover:text-blood text-sm">Contact</a></li>
</ul>
                        </div>
                        <div>
                            <h3 class="text-blood text-lg font-bold mb-4">CONNECT</h3>
                            <div class="flex space-x-4">
                                <a href="#" class="social-icon text-silver hover:text-blood">
                                    <i data-feather="instagram"></i>
                                </a>
                                <a href="#" class="social-icon text-silver hover:text-blood">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="#" class="social-icon text-silver hover:text-blood">
                                    <i data-feather="youtube"></i>
                                </a>
                                <a href="#" class="social-icon text-silver hover:text-blood">
                                    <i data-feather="mail"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-silver border-opacity-10 mt-12 pt-8 text-center">
                        <p class="text-silver text-opacity-50 text-xs">
                            &copy; ${new Date().getFullYear()} Sonic Noir Studios. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);
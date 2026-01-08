class CustomPlayer extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .player-container {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    z-index: 1000;
                    background: rgba(10, 10, 10, 0.9);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 0, 0, 0.2);
                    border-radius: 16px;
                    padding: 20px;
                    width: 320px;
                    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.5);
                    transform: translateY(0);
                    transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .player-container.minimized {
                    transform: translateY(calc(100% + 30px));
                }
                .player-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }
                .player-title {
                    color: #fff;
                    font-size: 14px;
                    font-weight: bold;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }
                .close-btn {
                    background: transparent;
                    border: none;
                    color: #999;
                    cursor: pointer;
                    transition: color 0.3s;
                }
                .close-btn:hover {
                    color: #ff0000;
                }
                .track-info {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 20px;
                }
                .track-cover {
                    width: 60px;
                    height: 60px;
                    border-radius: 8px;
                    background: linear-gradient(45deg, #ff0000, #00ff9d);
                    flex-shrink: 0;
                }
                .track-details {
                    flex-grow: 1;
                }
                .track-name {
                    color: #fff;
                    font-size: 16px;
                    font-weight: bold;
                    margin-bottom: 4px;
                }
                .track-artist {
                    color: #aaa;
                    font-size: 12px;
                    letter-spacing: 0.05em;
                }
                .controls {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 15px;
                }
                .control-btn {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: #fff;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                .control-btn:hover {
                    background: rgba(255, 0, 0, 0.2);
                    border-color: rgba(255, 0, 0, 0.5);
                    transform: scale(1.05);
                }
                .play-btn {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #ff0000, #dc2626);
                }
                .play-btn:hover {
                    background: linear-gradient(135deg, #dc2626, #ff0000);
                }
                .progress-container {
                    margin-bottom: 10px;
                }
                .progress-bar {
                    width: 100%;
                    height: 4px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 2px;
                    overflow: hidden;
                }
                .progress {
                    height: 100%;
                    background: linear-gradient(90deg, #ff0000, #00ff9d);
                    width: 35%;
                    transition: width 0.1s;
                }
                .time {
                    display: flex;
                    justify-content: space-between;
                    font-size: 11px;
                    color: #888;
                    letter-spacing: 0.05em;
                }
                .player-toggle {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    z-index: 999;
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #ff0000, #dc2626);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    cursor: pointer;
                    box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .player-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 15px 40px rgba(255, 0, 0, 0.4);
                }
                .hidden {
                    display: none;
                }
            </style>
            
            <div class="player-toggle" id="togglePlayer">
                <i data-feather="play"></i>
            </div>
            
            <div class="player-container hidden" id="player">
                <div class="player-header">
                    <div class="player-title">DEMO PLAYER</div>
                    <button class="close-btn" id="closePlayer">
                        <i data-feather="x"></i>
                    </button>
                </div>
                <div class="track-info">
                    <div class="track-cover"></div>
                    <div class="track-details">
                        <div class="track-name">Neon Dystopia</div>
                        <div class="track-artist">SUB CULT AUDIO</div>
                    </div>
                </div>
                <div class="controls">
                    <button class="control-btn" id="prevBtn">
                        <i data-feather="skip-back"></i>
                    </button>
                    <button class="control-btn play-btn" id="playBtn">
                        <i data-feather="play" id="playIcon"></i>
                    </button>
                    <button class="control-btn" id="nextBtn">
                        <i data-feather="skip-forward"></i>
                    </button>
                </div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress" id="progress"></div>
                    </div>
                    <div class="time">
                        <span id="currentTime">1:24</span>
                        <span id="totalTime">3:45</span>
                    </div>
                </div>
            </div>
        `;

        // Initialize player state
        let isPlaying = false;
        let isPlayerVisible = false;
        const player = this.shadowRoot.getElementById('player');
        const toggleButton = this.shadowRoot.getElementById('togglePlayer');
        const closeButton = this.shadowRoot.getElementById('closePlayer');
        const playBtn = this.shadowRoot.getElementById('playBtn');
        const playIcon = this.shadowRoot.getElementById('playIcon');
        const progress = this.shadowRoot.getElementById('progress');

        toggleButton.addEventListener('click', () => {
            isPlayerVisible = !isPlayerVisible;
            if (isPlayerVisible) {
                player.classList.remove('hidden');
                toggleButton.classList.add('hidden');
            }
        });

        closeButton.addEventListener('click', () => {
            player.classList.add('hidden');
            toggleButton.classList.remove('hidden');
            isPlayerVisible = false;
        });

        playBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            if (isPlaying) {
                playIcon.setAttribute('data-feather', 'pause');
                progress.style.width = '65%';
            } else {
                playIcon.setAttribute('data-feather', 'play');
                progress.style.width = '35%';
            }
            feather.replace();
        });

        // Replace icons
        feather.replace();
    }
}

customElements.define('custom-player', CustomPlayer);
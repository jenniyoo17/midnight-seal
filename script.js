let currentStage = 1;
let spirit_bond = false;
const _0xhidden = "RkxBR3tDSEVSUllfQkxPU1NPTV9DT05WRVJHRU5DRX0=";

function initStarfield() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = [];
    const starCount = 200;
    
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            opacity: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.005
        });
    }
    
    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            star.opacity += star.twinkleSpeed;
            if (star.opacity >= 1 || star.opacity <= 0.2) {
                star.twinkleSpeed *= -1;
            }
            
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212, 175, 55, ${star.opacity * 0.8})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateStars);
    }
    
    animateStars();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function startGame() {
    const overlay = document.getElementById('story-overlay');
    const parchment = document.querySelector('.parchment');
    
    overlay.classList.add('hidden-story');
    
    setTimeout(() => {
        overlay.style.display = 'none';
        parchment.style.opacity = "1";
        parchment.style.transform = "scale(1) rotateX(0deg) rotateY(0deg)";
        
        animateStageChange();
    }, 1500);
}

function checkStage() {
    const input = document.getElementById('userInput').value;
    const out = document.getElementById('output');
    const btn = document.getElementById('mainBtn');

    btn.classList.add('stamping');
    setTimeout(() => {
        btn.classList.remove('stamping');
    }, 200);
    
    createStampImpression(btn);

    if (currentStage === 1) {
        if (input === "XI_XIAO_777") {
            currentStage = 2;
            updateStageDisplay(2);
            out.innerHTML = `
                <span class="output-prefix">✒</span>
                The ink begins to flow. Now, forge the spirit bond in the <br><span style="color: var(--silk-gold-light);">Ethereal Realm</span>.
            `;
            triggerSuccessEffect(out);
        } else {
            out.innerHTML = `
                <span class="output-prefix">✒</span>
                The ink is dry. Look closer at the scroll's secrets.
            `;
            triggerErrorShake();
        }
    } 
    else if (currentStage === 2) {
        if (spirit_bond === true) {
            currentStage = 3;
            updateStageDisplay(3);
            out.innerHTML = `
                <span class="output-prefix">✒</span>
                The bond is mended. One final seal remains hidden. <br><span style="color: var(--silk-gold-light);">Manifest the final seal.</span>
            `;
            triggerSuccessEffect(out);
            
            document.getElementById('mainBtn').style.display = "none";
            const finalBtn = document.getElementById('finalBtn');
            finalBtn.style.display = "inline-flex";
            finalBtn.style.opacity = "0";
            
            setTimeout(() => {
                finalBtn.style.transition = "opacity 3s ease-in-out";
            }, 100);
        } else {
            out.innerHTML = `
                <span class="output-prefix">✒</span>
                The spirit waits... but the <span style="color: var(--blood-red-glow); padding: 2px 8px; border-radius: 4px;">spirit_bond</span> variable remains un-forged.
            `;
            triggerErrorShake();
        }
    }

    document.getElementById('userInput').value = '';
}

function claimFlag() {
    const btn = document.getElementById('finalBtn');
    const out = document.getElementById('output');
    const currentOpacity = window.getComputedStyle(btn).opacity;

    if (parseFloat(currentOpacity) >= 0.9) {
        const flag = atob(_0xhidden);
        
        btn.classList.add('stamping');
        setTimeout(() => {
            btn.classList.remove('stamping');
        }, 200);
        createStampImpression(btn);
        
        out.innerHTML = `
           <div style="
                margin: 15px auto 0 auto; 
                border: 2px double #8b1a1a; 
                padding: 8px 12px; 
                display: inline-block; 
                color: #8b1a1a; 
                transform: rotate(-1deg); 
                font-weight: 700; 
                text-transform: uppercase; 
                font-family: 'Ma Shan Zheng';
                font-size: 0.9rem;
                letter-spacing: 1.5px;
                animation: flagReveal 1s ease-out forwards;
                border-radius: 4px;
                text-align: center;
            ">
                ${flag}
            </div>
            <p style="
                font-size: 1.1rem; 
                margin-top: 12px;
                color: var(--silk-gold-light);
                font-style: italic;
                text-shadow: 0 0 10px rgba(244, 208, 63, 0.4);
            ">
                ✦ The lines have converged at midnight ✦
            </p>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes flagReveal {
                from { 
                    opacity: 0; 
                    transform: scale(0.5) rotate(-5deg);
                    filter: blur(8px);
                }
                to { 
                    opacity: 1; 
                    transform: scale(1) rotate(-1deg);
                    filter: blur(0);
                }
            }
        `;
        document.head.appendChild(style);
        
        triggerCelebration();
    } else {
        out.innerHTML = `
            <span class="output-prefix">✒</span>
            You have found the seal, but it is too faint. <br><span style="color: var(--silk-gold-light);">Manifest its presence.</span>
        `;
        triggerErrorShake();
    }
}


function createStampImpression(button) {
    const parchment = document.querySelector('.parchment');
    const stamp = document.createElement('div');
    
    const randomX = Math.random() * 60 + 20;
    const randomY = Math.random() * 30 + 35;
    const randomRotation = Math.random() * 30 - 15;
    
    stamp.style.cssText = `
        position: absolute;
        left: ${randomX}%;
        top: ${randomY}%;
        width: 60px;
        height: 60px;
        background: radial-gradient(circle, rgba(122, 19, 19, 0.3) 0%, rgba(122, 19, 19, 0.1) 50%, transparent 70%);
        border: 2px solid rgba(122, 19, 19, 0.15);
        border-radius: 6px;
        transform: rotate(${randomRotation}deg);
        pointer-events: none;
        opacity: 0;
        animation: stampAppear 0.6s ease-out forwards;
        z-index: 1;
    `;
    
    const innerRing = document.createElement('div');
    innerRing.style.cssText = `
        position: absolute;
        top: 4px;
        left: 4px;
        right: 4px;
        bottom: 4px;
        border: 1px solid rgba(122, 19, 19, 0.2);
        border-radius: 3px;
    `;
    stamp.appendChild(innerRing);
    
    parchment.appendChild(stamp);
    
    if (!document.getElementById('stamp-appear-style')) {
        const style = document.createElement('style');
        style.id = 'stamp-appear-style';
        style.textContent = `
            @keyframes stampAppear {
                0% { 
                    opacity: 0;
                    transform: rotate(${randomRotation}deg) scale(1.3);
                }
                50% { 
                    opacity: 0.8;
                    transform: rotate(${randomRotation}deg) scale(0.95);
                }
                100% { 
                    opacity: 0.6;
                    transform: rotate(${randomRotation}deg) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function updateStageDisplay(newStage) {
    const stageNum = document.getElementById('stage-num');
    stageNum.style.transition = "all 0.5s ease";
    stageNum.style.transform = "scale(1.5) rotate(10deg)";
    stageNum.style.color = "var(--silk-gold-light)";
    
    setTimeout(() => {
        stageNum.innerText = newStage;
        stageNum.style.transform = "scale(1) rotate(0deg)";
    }, 250);
}

function animateStageChange() {
    const stageDisplay = document.getElementById('stage-display');
    stageDisplay.style.animation = "fadeInText 1s ease-out";
}

function triggerSuccessEffect(element) {
    element.style.transition = "all 0.5s ease";
    element.style.background = "rgba(45, 138, 45, 0.2)";
    element.style.transform = "scale(1.02)";
    element.style.boxShadow = "0 0 20px rgba(45, 138, 45, 0.3)";
    
    setTimeout(() => {
        element.style.background = "rgba(10, 4, 20, 0.2)";
        element.style.transform = "scale(1)";
        element.style.boxShadow = "none";
    }, 1000);
}

function triggerErrorShake() {
    const parchment = document.querySelector('.parchment');
    parchment.style.animation = "shake 0.5s ease";
    
    setTimeout(() => {
        parchment.style.animation = "";
    }, 500);
    
    if (!document.getElementById('shake-style')) {
        const style = document.createElement('style');
        style.id = 'shake-style';
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: scale(1) translateX(0) rotateX(0deg) rotateY(0deg); }
                25% { transform: scale(1) translateX(-5px) rotateX(1deg) rotateY(-1deg); }
                75% { transform: scale(1) translateX(5px) rotateX(-1deg) rotateY(1deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

function triggerCelebration() {
    const container = document.getElementById('petals-container');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.className = 'petal';
            const size = Math.random() * 10 + 8 + 'px';
            petal.style.width = size;
            petal.style.height = size;
            petal.style.left = Math.random() * 100 + 'vw';
            petal.style.animationDuration = Math.random() * 2 + 3 + 's';
            petal.style.animationDelay = '0s';
            container.appendChild(petal);
            
            setTimeout(() => petal.remove(), 5000);
        }, i * 50);
    }
}

function initPetals() {
    const container = document.getElementById('petals-container');
    
    for (let i = 0; i < 50; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = Math.random() * 8 + 4 + 'px';
        petal.style.width = size;
        petal.style.height = size;
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = Math.random() * 4 + 6 + 's';
        petal.style.animationDelay = Math.random() * 8 + 's';
        container.appendChild(petal);
    }
}

window.onload = function() {
    initStarfield();
    
    initPetals();
    
    const parchment = document.querySelector('.parchment');
    if (parchment) {
        parchment.style.opacity = "0";
        parchment.style.transform = "scale(0.85) rotateX(5deg) rotateY(-5deg)";
        parchment.style.transition = "all 2s cubic-bezier(0.34, 1.56, 0.64, 1)";
    }

    const input = document.getElementById('userInput');
    input.addEventListener('focus', function() {
        this.style.transform = "scale(1.02)";
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = "scale(1)";
    });
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const visibleBtn = document.getElementById('mainBtn').style.display !== 'none' 
                ? document.getElementById('mainBtn') 
                : document.getElementById('finalBtn');
            if (visibleBtn && visibleBtn.style.display !== 'none') {
                visibleBtn.click();
            }
        }
    });
};
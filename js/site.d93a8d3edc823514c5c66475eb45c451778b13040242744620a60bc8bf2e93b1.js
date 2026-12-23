(()=>{var n=t=>document.querySelector(t),d=t=>[...document.querySelectorAll(t)],i=n("[data-powitanie]");if(i){let t=[new Date().getHours()<16?"Dzie\u0144 dobry":"Dobry wiecz\xF3r","Siema!","Witam","Cze\u015B\u0107!","Elo","Ooga Booga","Zm\u0119czony szko\u0142\u0105, co nie?"];i.textContent=t[Math.floor(Math.random()*t.length)]}var s=n("[data-postac]");if(s){let t=n("[data-postac-opis]"),a=s.querySelector(".sr"),e={1:["Kliknij, a posta\u0107 trafi na g\xF3r\u0119.","Postaw posta\u0107 na g\xF3rze"],2:["Jest na g\xF3rze. Masz ciasteczko!","We\u017A ciasteczko"],3:["Ups, ciasteczko spad\u0142o. Kliknij jeszcze raz.","Zacznij od nowa"]};s.querySelectorAll("img").forEach(o=>{o.loading="eager"}),n("[data-postac-btn]").addEventListener("click",()=>{let o=Number(s.dataset.stan)%3+1;s.dataset.stan=o,[t.textContent,a.textContent]=e[o]})}var r=n("[data-losuj]");if(r){r.hidden=!1;let t=d("[data-gra]"),a=-1;r.addEventListener("click",()=>{let e;do e=Math.floor(Math.random()*t.length);while(e===a);a=e;let o=document.createElement("a");o.href=t[e].href,o.textContent=t[e].textContent,n("[data-wynik]").replaceChildren("Wypad\u0142o: ",o)})}var l=d("[data-tryb]").filter(t=>t.tagName==="BUTTON"),m=t=>{t?document.documentElement.dataset.tryb="1996":delete document.documentElement.dataset.tryb;for(let a of l){let e=a.classList.contains("tryb");a.textContent=t?"Wr\xF3\u0107 do 2026":e?"Tryb 1996":"W\u0142\u0105cz tryb 1996"}try{sessionStorage.setItem("tryb",t?"1996":"")}catch{}};for(let t of l)t.hidden=!1,t.addEventListener("click",()=>m(document.documentElement.dataset.tryb!=="1996"));try{sessionStorage.getItem("tryb")==="1996"&&m(!0)}catch{}var c=n("[data-kot]");c&&c.addEventListener("toggle",()=>c.classList.toggle("leci",c.open));})();
(() => {
    'use strict';

    const cursor = document.querySelector('.custom-cursor.site-wide');
    const sprite = cursor?.querySelector('.custom-cursor__sprite');
    if (!cursor || !sprite) return;

    if (window.matchMedia('(pointer: coarse)').matches) return;

    const clickSound = new Audio('/click.mp3');
    clickSound.volume = 0.25;

    const OFFSET = 30; // połowa z 60px
    let rafId = null;
    let targetX = -120;
    let targetY = -120;
    let isVisible = false;

    const interactiveSelector = [
        'a[href]',
        'button',
        '[role="button"]',
        'summary',
        '.dropdown-btn',
        '#language-button',
        '[data-gra]',
        '[data-tryb]'
    ].join(',');

    const disabledSelector = 'button[disabled], [aria-disabled="true"], .is-disabled';

    function render() {
        rafId = null;
        cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    }

    function updateState(target) {
        if (!target || !(target instanceof Element)) {
            cursor.classList.remove('type-link', 'type-disabled');
            return;
        }
        const isDisabled = Boolean(target.closest(disabledSelector));
        const isLink = !isDisabled && Boolean(target.closest(interactiveSelector));

        cursor.classList.toggle('type-disabled', isDisabled);
        cursor.classList.toggle('type-link', isLink);
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') {
            cursor.classList.remove('visible');
            return;
        }
        targetX = e.clientX - OFFSET;
        targetY = e.clientY - OFFSET;

        if (!isVisible) {
            isVisible = true;
            cursor.classList.add('visible');
        }

        updateState(e.target);

        if (!rafId) {
            rafId = window.requestAnimationFrame(render);
        }
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
        if (e.pointerType === 'mouse') updateState(e.target);
    }, { passive: true });

        document.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse') return;

            updateState(e.target);
            cursor.classList.remove('active');
            void sprite.offsetWidth;
            cursor.classList.add('active');

            clickSound.currentTime = 0;
            clickSound.play().catch(() => {});
        }, { passive: true });

        sprite.addEventListener('animationend', () => {
            cursor.classList.remove('active');
        });

        document.addEventListener('mouseleave', () => {
            isVisible = false;
            cursor.classList.remove('visible');
        });

        window.addEventListener('blur', () => {
            isVisible = false;
            cursor.classList.remove('visible', 'active');
        });
})();

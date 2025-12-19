(() => {
  const orderBtn = document.getElementById('orderBtn');
  const logo = document.querySelector('.logo-svg');
  const confettiRoot = document.getElementById('confetti-root');

  function spawnConfetti(x = window.innerWidth/2, y = window.innerHeight/2, amount = 24) {
    const emojis = ['🍕','₿','🎉','✨'];
    for (let i = 0; i < amount; i++) {
      const el = document.createElement('div');
      el.className = 'emoji-confetti';
      el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
      const size = 18 + Math.random()*28;
      el.style.position = 'fixed';
      el.style.left = `${x - size/2 + (Math.random()-0.5)*80}px`;
      el.style.top = `${y - size/2 + (Math.random()-0.5)*40}px`;
      el.style.fontSize = `${size}px`;
      el.style.opacity = '1';
      el.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
      el.style.transition = `transform 1200ms cubic-bezier(.2,.8,.2,1), opacity 1200ms ease-out`;
      confettiRoot.appendChild(el);

      // animate
      requestAnimationFrame(()=>{
        const dx = (Math.random()-0.5)*400;
        const dy = -200 - Math.random()*400;
        const rot = (Math.random()-0.5)*720;
        el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
        el.style.opacity = '0';
      });

      setTimeout(()=>el.remove(), 1500);
    }
  }

  function showToast(text='Order placed!'){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = text;
    t.style.position = 'fixed';
    t.style.right = '20px';
    t.style.bottom = '20px';
    t.style.padding = '12px 18px';
    t.style.background = 'linear-gradient(90deg,#444,#222)';
    t.style.color = 'white';
    t.style.borderRadius = '12px';
    t.style.boxShadow = '0 8px 30px rgba(0,0,0,.25)';
    t.style.zIndex = 10000;
    document.body.appendChild(t);
    setTimeout(()=>{t.style.opacity='0';t.style.transform='translateY(12px)';},1400);
    setTimeout(()=>t.remove(),2200);
  }

  orderBtn.addEventListener('click', (e) => {
    const rect = orderBtn.getBoundingClientRect();
    const x = rect.left + rect.width/2;
    const y = rect.top + rect.height/2;
    spawnConfetti(x,y,26);
    showToast('Thanks! Your slice is on the way 🍕');
  });

  logo.addEventListener('click', (e) => {
    logo.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.12)' },
      { transform: 'scale(1)' }
    ],{ duration: 420, easing: 'ease-out' });
    const rect = logo.getBoundingClientRect();
    spawnConfetti(rect.left + rect.width/2, rect.top + rect.height/2, 14);
  });

})();

function showFinal() {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
  document.getElementById('finalScreen').classList.remove('hidden');
}

function goToScreen2() {
  document.getElementById('screen1').classList.add('hidden');
  document.getElementById('screen2').classList.remove('hidden');
}

function goToScreen3() {
  document.getElementById('screen2').classList.add('hidden');
  document.getElementById('screen3').classList.remove('hidden');
}



function teleportNo() {
  const btn = document.getElementById('btnNo');
  const container = document.getElementById('btnsContainer');
  
  const rect = btn.getBoundingClientRect();
  const oldX = rect.left + window.scrollX;
  const oldY = rect.top + window.scrollY;

  btn.style.transition = 'none';
  
  const btnWidth = btn.offsetWidth;
  const btnHeight = btn.offsetHeight;
  const containerWidth = container.offsetWidth;
  const containerHeight = container.offsetHeight;
  
  const maxX = containerWidth - btnWidth;
  const maxY = containerHeight - btnHeight;
  
  if (maxX <= 0 || maxY <= 0) return;
  
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);
  
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  
  const sound = document.getElementById('missSound');
  sound.currentTime = 0;
  sound.play().catch(e => console.log("Звук заблокирован:", e));
  
  const missText = document.getElementById('missText');
  missText.classList.remove('hidden');
  missText.style.left = `${oldX}px`;
  missText.style.top = `${oldY}px`;
  missText.style.opacity = '1';
  
  setTimeout(() => {
    missText.style.transition = 'opacity 0.5s ease';
    missText.style.opacity = '0';
    setTimeout(() => missText.classList.add('hidden'), 500);
  }, 300);

  btn.style.pointerEvents = 'none';
  setTimeout(() => {
    btn.style.pointerEvents = 'auto';
  }, 50);
}
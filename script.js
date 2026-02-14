const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

if (yesBtn) {
  let scale = 1;
  yesBtn.onclick = () => {
    scale += 0.2;
    yesBtn.style.transform = `scale(${scale})`;
    setTimeout(() => {
      window.location.href = "gifts.html";
    }, 800);
  };
}

if (noBtn) {
  noBtn.onmouseover = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  };
}

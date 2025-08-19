// Confetti animation (simple JS canvas)
window.addEventListener('DOMContentLoaded', () => {
  // Confetti
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;
    window.addEventListener('resize', () => { W = window.innerWidth; H = window.innerHeight; canvas.width = W; canvas.height = H; });
    const confettiColors = ['#da2128', '#d4af37', '#fff', '#1c1c1c'];
    const confetti = Array.from({length: 180}, () => ({
      x: Math.random() * W,
      y: Math.random() * H - H,
      r: Math.random() * 6 + 4,
      d: Math.random() * 90 + 20,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltAngleIncremental: (Math.random() * 0.07) + 0.05
    }));
    function drawConfetti() {
      ctx.clearRect(0, 0, W, H);
      confetti.forEach(c => {
        ctx.beginPath();
        ctx.lineWidth = c.r;
        ctx.strokeStyle = c.color;
        ctx.moveTo(c.x + c.tilt + (c.r/3), c.y);
        ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.d/8);
        ctx.stroke();
      });
      updateConfetti();
    }
    function updateConfetti() {
      confetti.forEach(c => {
        c.y += (Math.cos(c.d) + 3 + c.r/2)/2;
        c.x += Math.sin(0.01 * c.d);
        c.tiltAngle += c.tiltAngleIncremental;
        c.tilt = Math.sin(c.tiltAngle) * 15;
        if (c.y > H) {
          c.x = Math.random() * W;
          c.y = -10;
        }
      });
    }
    let confettiFrame = 0;
    function animateConfetti() {
      if (confettiFrame < 300) { // ~5 seconds
        drawConfetti();
        confettiFrame++;
        requestAnimationFrame(animateConfetti);
      } else {
        ctx.clearRect(0, 0, W, H);
      }
    }
    animateConfetti();
  }

  // Victory Highlights Data and Logic
const highlightData = [
  {
    img: 'assets/virat.jpg',
    title: "Kohli’s Knock",
    desc: "Virat Kohli's inspirational innings set the tone for RCB's title win."
  },
  {
    img: 'assets/rajat.jpg',
    title: "Rajat’s Captaincy",
    desc: "Rajat Patidar's bold captaincy and tactics led RCB to glory."
  },
  {
    img: 'assets/josh.jpg',
    title: "Hazlewood’s Spell",
    desc: "Josh Hazlewood’s fiery spell dismantled the opposition’s batting."
  },
  {
    img: 'assets/special.jpg',
    title: "Special Moment",
    desc: "Chris Gayle, Virat Kohli and AB de Villiers the holy trinity lifts up the cup."
  }
];
let highlightIdx = 0;
const highlightCard = document.querySelector('.highlight-card');
const highlightInner = highlightCard.querySelector('.card-inner');
const highlightFront = highlightInner.querySelector('.card-front');
const highlightBack = highlightInner.querySelector('.card-back');

function renderHighlightCard(idx) {
  const h = highlightData[idx];
  highlightFront.innerHTML = `<img src="${h.img}" alt="${h.title}" class="player-img" />
    <div class="player-info">
      <span class="player-name">${h.title}</span>
    </div>`;
  highlightBack.innerHTML = `<div class="player-contribution">${h.desc}</div>`;
}

renderHighlightCard(highlightIdx);

// Flip on hover/tap for Victory Highlights card
highlightCard.addEventListener('mouseenter', () => highlightCard.classList.add('flipping'));
highlightCard.addEventListener('mouseleave', () => highlightCard.classList.remove('flipping'));
highlightCard.addEventListener('touchstart', () => highlightCard.classList.add('flipping'));
highlightCard.addEventListener('touchend', () => highlightCard.classList.remove('flipping'));

document.querySelector('.highlight-slider .prev').onclick = () => {
  highlightIdx = (highlightIdx - 1 + highlightData.length) % highlightData.length;
  renderHighlightCard(highlightIdx);
};
document.querySelector('.highlight-slider .next').onclick = () => {
  highlightIdx = (highlightIdx + 1) % highlightData.length;
  renderHighlightCard(highlightIdx);
};
  // Squad Card Data and Logic
  const squad = [
    { name: 'Virat Kohli', role: 'Batsman', img: 'squad/Virat Kohli.avif', stats: 'Runs: 657, Avg: 54.75, 50s: 8' },
    { name: 'Josh Hazlewood', role: 'Bowler', img: 'squad/Josh Hazlewood.avif', stats: 'Wkts: 22, Econ: 8.77, BBM: 4/33' },
    { name: 'Phil Salt', role: 'Wicketkeeper', img: 'squad/Phil Salt.avif', stats: 'Runs: 403, SR: 175.98, Catches: 9' },
    { name: 'Rajat Patidar (c)', role: 'Captain, Batsman', img: 'squad/Rajat Patidar.avif', stats: 'Runs: 312, 50s: 2, SR: 143.78' },
    { name: 'Krunal Pandya', role: 'All-rounder', img: 'squad/Krunal Pandya.avif', stats: 'Runs: 109, Wkts: 17, Econ: 8.24' },
    { name: 'Jitesh Sharma', role: 'Wicketkeeper', img: 'squad/Jitesh Sharma.avif', stats: 'Runs: 261, SR: 176.35, Dismissals: 20' },
    { name: 'Bhuvneshwar Kumar', role: 'Bowler', img: 'squad/Bhuvneshwar Kumar.avif', stats: 'Wkts: 17, Econ: 9.29, Catches: 5' },
    { name: 'Yash Dayal', role: 'Bowler', img: 'squad/Yash Dayal.avif', stats: 'Wkts: 13, Econ: 9.59, Catches: 3' },
    { name: 'Tim David', role: 'All-rounder', img: 'squad/Tim David.avif', stats: 'Runs: 187, SR: 185.15, Catches: 7' },
    { name: 'Devdutt Padikkal', role: 'Batsman', img: 'squad/Devdutt Padikkal.avif', stats: 'Runs: 247, 50s: 2, SR: 150.61' },
    { name: 'Suyash Sharma', role: 'Bowler', img: 'squad/Suyash Sharma.avif', stats: 'Wkts: 8, Econ: 8.84, BBM: 3/17' },
    { name: 'Romario Shepherd', role: 'All-rounder', img: 'squad/Romario Shepherd.avif', stats: 'Runs: 70,SR: 291.67, Wkts: 6' },
    { name: 'Jacob Bethell', role: 'All-rounder', img: 'squad/Jacob Bethell.avif', stats: 'Runs: 67, 50s: 1, SR: 171.79' },
    { name: 'Liam Livingstone', role: 'All-rounder', img: 'squad/Liam Livingstone.avif', stats: 'Runs: 112, Wkts: 2, Catches: 4' },
    { name: 'Mayank Agarwal', role: 'Batsman', img: 'squad/Mayank Agarwal.avif', stats: 'Runs: 95, SR: 148.44' },
    { name: 'Nuwan Thushara', role: 'Bowler', img: 'squad/Nuwan Thushara.avif', stats: 'Wkts: 1, Econ: 6.5' },
    { name: 'Rasikh Salam Dar', role: 'Bowler', img: 'squad/Rasikh Salam Dar.avif', stats: 'Wkts: 1, Econ: 11.67' },
    { name: 'Lungi Ngidi', role: 'Bowler', img: 'squad/Lungi Ngidi.avif', stats: 'Wkts: 4, Econ: 10.13' },
    { name: 'Swapnil Singh', role: 'All-rounder', img: 'squad/Swapnil Singh.avif', stats: 'Did not played' },
    { name: 'Manoj Bhandage', role: 'All-rounder', img: 'squad/Manoj Bhandage.avif', stats: 'Catches: 2' },
    { name: 'Swastik Chikkara', role: 'Batsman', img: 'squad/Swastik Chikkara.avif', stats: 'Did not played' },
    { name: 'Abhinandan Singh', role: 'Bowler', img: 'squad/Abhinandan Singh.avif', stats: 'Did not played' },
    { name: 'Mohit Rathee', role: 'Bowler', img: 'squad/Mohit Rathee.avif', stats: 'Did not played' },
    { name: 'Tim Seifert', role: 'Wicketkeeper', img: 'squad/Tim Seifert.avif', stats: 'Did not played' },
    { name: 'Blessing Muzarabani', role: 'Bowler', img: 'squad/Blessing Muzarabani.avif', stats: 'Did not played' }
  ];
  let squadIdx = 0;
  const squadCard = document.querySelector('.squad-card');
  const cardInner = squadCard.querySelector('.card-inner');
  const cardFront = cardInner.querySelector('.card-front');
  const cardBack = cardInner.querySelector('.card-back');
  function renderSquadCard(idx) {
    // Animate out
    const p = squad[idx];
    cardFront.innerHTML = `<img src="${p.img}" alt="${p.name}" class="player-img" />
      <div class="player-info">
        <span class="player-name">${p.name}</span>
        <span class="player-role">${p.role}</span>
      </div>`;
    cardBack.innerHTML = `<ul class="player-stats-list">${p.stats.split(',').map(s => `<li><strong>${s.trim()}</strong></li>`).join('')}</ul>`;
  }
  document.querySelector('.squad-arrow.left').onclick = () => {
    const prevIdx = squadIdx;
    squadIdx = (squadIdx - 1 + squad.length) % squad.length;
    renderSquadCard(squadIdx);
  };
  document.querySelector('.squad-arrow.right').onclick = () => {
    const prevIdx = squadIdx;
    squadIdx = (squadIdx + 1) % squad.length;
    renderSquadCard(squadIdx);
  };
  // Flip on hover/tap
  squadCard.addEventListener('mouseenter', () => squadCard.classList.add('flipping'));
  squadCard.addEventListener('mouseleave', () => squadCard.classList.remove('flipping'));
  squadCard.addEventListener('touchstart', () => squadCard.classList.add('flipping'));
  squadCard.addEventListener('touchend', () => squadCard.classList.remove('flipping'));
  // Keyboard navigation
  squadCard.tabIndex = 0;
  squadCard.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') document.querySelector('.squad-arrow.right').click();
    if (e.key === 'ArrowLeft') document.querySelector('.squad-arrow.left').click();
    if (e.key === ' ' || e.key === 'Enter') squadCard.classList.toggle('flipping');
  });
  // Initial render
  renderSquadCard(squadIdx);

  // Fan Wall slider (no flip)
  const fanData = [
    {
      text: 'Finally! Years of waiting worth it. RCB Champions!',
      author: '— Amit, Bengaluru',
      emojis: '👏 🔥 ❤️ 🙌 🏆'
    },
    {
      text: 'Tears of joy. Kohli, Rajat, Krunal – Legends! #EeSalaCupNamde',
      author: '— Priya, Mysuru',
      emojis: '👏 🔥 ❤️ 🙌 🏆'
    },
    {
      text: 'Best final ever. Bangalore will never forget this night.',
      author: '— Rahul, Dubai',
      emojis: '👏 🔥 ❤️ 🙌 🏆'
    },
    {
      text: 'From Chinnaswamy to the world – we did it!',
      author: '— Sneha, London',
      emojis: '👏 🔥 ❤️ 🙌 🏆'
    },
  ];
  let fanIdx = 0;
  const fanCard = document.querySelector('.fan-card');
  const fanFront = fanCard.querySelector('.card-front');
  function renderFanCard(idx) {
    const fan = fanData[idx];
    fanFront.innerHTML = `<div class="fan-msg-text">${fan.text}</div><div class="fan-msg-author">${fan.author}</div><div class="fan-msg-emojis">${fan.emojis}</div>`;
  }
  document.querySelector('.fan-slider .squad-arrow.left').onclick = () => {
    fanIdx = (fanIdx - 1 + fanData.length) % fanData.length;
    renderFanCard(fanIdx);
  };
  document.querySelector('.fan-slider .squad-arrow.right').onclick = () => {
    fanIdx = (fanIdx + 1) % fanData.length;
    renderFanCard(fanIdx);
  };

  // Merchandise slider (no flip)
  const merchData = [
    {
      img: 'assets/jersey.jpg',
      name: 'RCB 2025 Jersey',
      desc: 'Official Champions Edition Jersey.',
      link: 'https://share.google/muPPhAFgVkQ59t8pB'
    },
    {
      img: 'assets/cap.jpeg',
      name: 'RCB Cap',
      desc: 'Wear the pride! Limited edition cap.',
      link: 'https://share.google/FGJPG2hEOE2dJ6Zb8'
    },
    {
      img: 'assets/trophy.webp',
      name: 'Trophy Replica',
      desc: 'Display the glory at home!',
      link: 'https://amzn.in/d/1MWSg5I'
    },
  ];
  let merchIdx = 0;
  const merchCard = document.querySelector('.merch-card');
  const merchFront = merchCard.querySelector('.card-front');
  function renderMerchCard(idx) {
    const merch = merchData[idx];
    merchFront.innerHTML = `
      <img src="${merch.img}" alt="${merch.name}" class="merch-img" />
      <div class="merch-info">
        <span class="merch-name">${merch.name}</span>
        <span class="merch-desc">${merch.desc}</span>
        <a href="${merch.link}" target="_blank" class="merch-btn">Shop the Champion Collection</a>
      </div>`;
  }
  document.querySelector('.merch-slider .squad-arrow.left').onclick = () => {
    merchIdx = (merchIdx - 1 + merchData.length) % merchData.length;
    renderMerchCard(merchIdx);
  };
  document.querySelector('.merch-slider .squad-arrow.right').onclick = () => {
    merchIdx = (merchIdx + 1) % merchData.length;
    renderMerchCard(merchIdx);
  };
  merchCard.tabIndex = 0;
  merchCard.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') document.querySelector('.merch-slider .squad-arrow.right').click();
    if (e.key === 'ArrowLeft') document.querySelector('.merch-slider .squad-arrow.left').click();
  });
  renderMerchCard(merchIdx);
});

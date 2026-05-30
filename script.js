// Daftar kata-kata semangat romantis
const comfortingMessages = [
    "Kamu perempuan terkuat yang aku kenal 💪💖",
    "Perutmu sakit, tapi hatiku selalu hangat untukmu 🤍",
    "Aku sayang kamu, hari ini dan selamanya 🌸",
    "Lelah gapapa, istirahat dulu. Aku di sini temenin kamu 🥰",
    "Kamu cantik, kamu kuat, dan kamu sangat berarti buat aku 💗",
    "Sakit perutmu pasti cepet reda, doaku selalu buat kamu 🌷",
    "Aku kagum sama perjuangan kamu setiap bulan 🤗",
    "Kamu nggak sendirian, aku selalu ada buat kamu 💕",
    "Terima kasih sudah jadi perempuan hebat di hidupku ✨",
    "Cuddle virtual buat kamu, semoga cepet pulih 🫂",
    "Kamu inspirasiku, kamu segalanya untukku 💖",
    "Nanti kita makan es krim bareng ya kalau kamu udah enakan 🍦"
];

// Daftar quote untuk tombol ganti kata-kata
const alternativeQuotes = [
    { text: "🌙 " + "Kamu kaya bintang, tetap bersinar walau lagi lelah" },
    { text: "🎀 " + "Aku bangga banget punya kamu yang sekuat ini" },
    { text: "💝 " + "Setiap tetes air mata dan rasa sakitmu, aku hargain" },
    { text: "🌸 " + "Kamu hebat, jangan lupa itu ya" },
    { text: "✨ " + "Senyummu adalah obat terbaik buat hariku" },
    { text: "🍀 " + "Semoga cepet pulih, aku sayang banget sama kamu" },
    { text: "🫶 " + "Pelukan jarak jauh, tapi hangatnya sampai ke kamu" },
    { text: "💐 " + "Kamu perempuan yang luar biasa, jangan pernah ragu" }
];

let currentQuoteIndex = 0;

// Elemen DOM
const comfortBtn = document.getElementById('comfortBtn');
const changeQuoteBtn = document.getElementById('changeQuoteBtn');
const mainMessage = document.getElementById('mainMessage');
const toast = document.getElementById('toast');
const quoteCards = document.querySelectorAll('.quote-card');

// Fungsi menampilkan toast
function showToast(message) {
    toast.textContent = message || '💖 Kamu hebat! Aku di sini selalu 💖';
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Fungsi mengubah pesan utama
function changeMainMessage() {
    const randomIndex = Math.floor(Math.random() * comfortingMessages.length);
    const newMessage = comfortingMessages[randomIndex];
    
    // Animasi fade
    mainMessage.style.transition = 'opacity 0.3s ease';
    mainMessage.style.opacity = '0';
    
    setTimeout(() => {
        mainMessage.textContent = newMessage;
        mainMessage.style.opacity = '1';
    }, 200);
}

// Fungsi mengubah semua quote cards
function changeAllQuotes() {
    const quotes = [...alternativeQuotes];
    // Acak urutan quotes
    for (let i = quotes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [quotes[i], quotes[j]] = [quotes[j], quotes[i]];
    }
    
    // Update setiap quote card dengan animasi
    quoteCards.forEach((card, index) => {
        if (index < quotes.length) {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '0';
            card.style.transform = 'translateX(-10px)';
            
            setTimeout(() => {
                const p = card.querySelector('p');
                p.textContent = quotes[index].text;
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            }, 100 * index);
        }
    });
    
    showToast('✨ Kata-kata baru buat kamu ✨');
}

// Fungsi pelukan hangat
function sendHug() {
    const hugMessages = [
        "🫂 *pelukan hangat dikirim* 🫂",
        "🤗 Udah aku peluk erat-erat ya sayang 🤗",
        "💕 Hangatnya pelukanku sampai ke kamu 💕",
        "🌸 Peluk dari aku buat kamu yang paling kuat 🌸",
        "🥰 Kamu nggak sendirian, aku selalu di sini 🥰"
    ];
    
    const randomHug = hugMessages[Math.floor(Math.random() * hugMessages.length)];
    showToast(randomHug);
    
    // Efek tambahan: animasi pada icon
    const bearIcon = document.querySelector('.bear-icon');
    const hotpackIcon = document.querySelector('.hotpack-icon');
    
    bearIcon.style.transform = 'scale(1.2)';
    hotpackIcon.style.transform = 'scale(1.2)';
    
    setTimeout(() => {
        bearIcon.style.transform = 'scale(1)';
        hotpackIcon.style.transform = 'scale(1)';
    }, 300);
}

// Event listeners
comfortBtn.addEventListener('click', () => {
    sendHug();
    
    // Tambahan: ubah pesan utama kadang-kadang
    if (Math.random() > 0.5) {
        setTimeout(() => {
            changeMainMessage();
        }, 500);
    }
});

changeQuoteBtn.addEventListener('click', () => {
    changeAllQuotes();
    changeMainMessage();
});

// Klik pada quote card juga memberikan efek
quoteCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
        const message = card.querySelector('p').textContent;
        showToast(`💬 "${message.substring(0, 50)}..." 💬`);
        
        // Efek visual
        card.style.backgroundColor = '#fff5f8';
        setTimeout(() => {
            card.style.backgroundColor = 'white';
        }, 300);
    });
});

// Efek partikel kecil saat halaman dimuat
function createParticle() {
    const particle = document.createElement('div');
    particle.innerHTML = '💗';
    particle.style.position = 'fixed';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '-20px';
    particle.style.fontSize = '16px';
    particle.style.opacity = '0.8';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '999';
    particle.style.animation = 'float 4s linear forwards';
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 4000);
}

// Tambahkan animasi float untuk partikel
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Munculkan partikel setiap beberapa detik
let particleInterval;
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        particleInterval = setInterval(() => {
            if (Math.random() > 0.7) createParticle();
        }, 3000);
    } else {
        clearInterval(particleInterval);
    }
});

// Mulai interval partikel
particleInterval = setInterval(() => {
    if (Math.random() > 0.7) createParticle();
}, 3000);

// Efek hover manis pada tombol
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-3px)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
    });
});

// Pesan sambutan yang hangat
setTimeout(() => {
    showToast('🌸 Halo sayang, aku di sini buat kamu 🌸');
}, 1000);

// Simpan pesan favorit di localStorage (opsional)
function saveFavoriteMessage(message) {
    let favorites = JSON.parse(localStorage.getItem('favoriteMessages') || '[]');
    if (!favorites.includes(message) && favorites.length < 5) {
        favorites.push(message);
        localStorage.setItem('favoriteMessages', JSON.stringify(favorites));
    }
}

// Tampilkan pesan berdasarkan waktu
const hour = new Date().getHours();
if (hour < 12) {
    mainMessage.textContent = "☀️ Selamat pagi sayang, semoga hari ini lebih baik ya ☀️";
} else if (hour < 18) {
    mainMessage.textContent = "🌤️ Siang ini istirahat yang cukup ya, aku sayang kamu 🌤️";
} else {
    mainMessage.textContent = "🌙 Malam-malam begini enaknya cuddle, tapi kamu istirahat dulu ya 🌙";
}
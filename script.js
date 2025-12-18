// ÜRÜNLER (20 ADET)
const products = [
    { id: 1, title: "BALLISTICA PRO - M4", price: 12500, img: "img/silah1.jpg", desc: "Taktik Profesyonel Seri." },
    { id: 2, title: "BALLISTICA PRO - SNIPER", price: 9800, img: "img/silah2.jpg", desc: "Uzun Menzil Serisi." },
    { id: 3, title: "BALLISTICA PRO - GLOCK", price: 4200, img: "img/silah3.jpg", desc: "Yan Silah Serisi." },
    { id: 4, title: "BALLISTICA PRO - AK47", price: 11200, img: "img/silah4.jpg", desc: "Klasik Seri." },
    { id: 5, title: "BALLISTICA PRO - HK416", price: 14500, img: "img/silah5.jpg", desc: "Özel Kuvvetler." },
    { id: 6, title: "BALLISTICA PRO - DESERT", price: 5500, img: "img/silah6.jpg", desc: "Ağır Kalibre." },
    { id: 7, title: "BALLISTICA PRO - MP5", price: 8900, img: "img/silah7.jpg", desc: "CQB Serisi." },
    { id: 8, title: "BALLISTICA PRO - SCAR", price: 13200, img: "img/silah8.jpg", desc: "Modern Taktik." },
    { id: 9, title: "TACTICAL VEST", price: 2500, img: "img/silah9.jpg", desc: "Hücum Yeleği." },
    { id: 10, title: "BALLISTIC HELMET", price: 1200, img: "img/silah10.jpg", desc: "Koruyucu Kask." },
    { id: 11, title: "TACTICAL GLASSES", price: 450, img: "img/silah11.jpg", desc: "Koruyucu Gözlük." },
    { id: 12, title: "M870 BREACHER", price: 6500, img: "img/silah12.jpg", desc: "Pompalı Taktik Seri." },
    { id: 13, title: "M249 SAW LMG", price: 18500, img: "img/silah13.jpg", desc: "Ağır Makineli Destek." },
    { id: 14, title: "SIG SAUER P226", price: 4800, img: "img/silah14.jpg", desc: "Donanma Özel Seri." },
    { id: 15, title: "KNIGHT'S SR-25", price: 15500, img: "img/silah15.jpg", desc: "DMR Keskin Nişancı." },
    { id: 16, title: "KRISS VECTOR", price: 10500, img: "img/silah16.jpg", desc: "Hızlı Atış SMG." },
    { id: 17, title: "FN P90 PDW", price: 9200, img: "img/silah17.jpg", desc: "Kişisel Savunma Silahı." },
    { id: 18, title: "MK18 MOD 1", price: 13800, img: "img/silah18.jpg", desc: "Kısa Namlu Saldırı." },
    { id: 19, title: "STEYR AUG A3", price: 11500, img: "img/silah19.jpg", desc: "Bullpup Tasarım." },
    { id: 20, title: "HK G36C", price: 9900, img: "img/silah20.jpg", desc: "Kompakt Saldırı Tüfeği." }
];

let cart = [];
let currentUser = null;

const companyInfo = {
    about: { title: "HAKKIMIZDA", content: `<p>BALLISTICA ARMORY: SAHANIN GERÇEK YÜZÜ

Ballistica Armory, 2025 yılında İstanbul'un kalbinde, sadece bir ticaret noktası olarak değil, Türkiye'deki taktik spor kültürünü yeniden tanımlamak amacıyla kurulmuş bir operasyon merkezidir. Hikayemiz, sahadaki ekipman eksikliğini ve profesyonel hizmet açığını fark eden, askeri disiplinden gelen ve airsoft tutkusuyla yaşayan bir ekip tarafından yazılmaya başlandı.

Bizim için Airsoft, hafta sonu oynanan basit bir oyundan çok daha fazlasıdır; stratejinin, takım ruhunun, fiziksel dayanıklılığın ve dürüstlüğün (honor code) birleştiği bir yaşam tarzıdır. Bu yüzden Ballistica raflarında gördüğünüz hiçbir ürün, sadece "satılmak" için orada değildir. Her bir replika, her bir hücum yeleği ve her bir optik nişangah, ekibimiz tarafından sahada bizzat test edilmiş, zorlu koşullara dayanıklılığı kanıtlanmış ve onaylanmıştır.

İstanbul Maslak'ta bulunan 500m²'lik deneyim merkezimizde, ziyaretçilerimize sadece ürünleri göstermiyoruz; onları hissettiriyoruz. Bünyemizde bulunan kapalı atış poligonu, teknik servis laboratuvarı ve ekipman deneme alanları ile oyuncuların kendilerine en uygun donanımı ("loadout") oluşturmalarına rehberlik ediyoruz.

Ballistica Armory olarak sözümüz şudur: Bizden aldığınız her ekipman, sahadaki gücünüzü ve güvenliğinizi artırmak için oradadır. Amatör bir heyecanla başlayıp profesyonel bir tutkuya dönüşen bu yolda, her zaman arkanızdayız.</p><p>İstanbul Maslak'taki mağazamızda ürünleri deneyebilir, teknik servis hizmeti alabilirsiniz.</p>` },
    mission: { title: "VİZYON & MİSYON", content: `<h4>VİZYON</h4><p>VİZYONUMUZ Türkiye'yi global airsoft ve taktik simülasyon dünyasında saygın bir merkez haline getirmek. Teknolojiyi, sporu ve askeri disiplini birleştirerek; Airsoft'un sadece bir hobi değil, prestijli bir takım sporu olarak algılanmasını sağlamak ve sektördeki kalite standartlarını belirleyen öncü marka olmak.</p><h4>MİSYON</h4><p>MİSYONUMUZ

Erişilebilirlik: Her seviyeden oyuncuya (yeni başlayandan profesyonel operatöre) en kaliteli ekipmanları, ulaşılabilir fiyatlarla ve yedek parça garantisiyle sunmak.

Eğitim ve Bilinç: Sadece ürün satmak değil; oyuncuları güvenlik kuralları, ekipman bakımı ve oyun etiği konularında eğiterek bilinçli bir topluluk oluşturmak.

Teknik Mükemmellik: Türkiye'nin en kapsamlı teknik servisi ile oyuncuların ekipmanlarını yıllarca ilk günkü performansıyla kullanmalarını sağlamak.

Güven: Şeffaf ticaret ve %100 müşteri memnuniyeti ilkesiyle, satış öncesi ve sonrası kesintisiz destek sağlamak.</p>` },
    career: { title: "KARİYER", content: `<p>EKİBE KATIL: SADECE EN İYİLER İÇİN

Ballistica Armory'de çalışmak, sabah 9 akşam 6 mesaisinden çok daha fazlasıdır. Biz burada bir mağaza işletmiyoruz; bir tutkuyu yönetiyoruz. Eğer taktik ekipmanlara ilgi duyuyorsan, teknik detaylar seni heyecanlandırıyorsa ve dinamik bir takımın parçası olmak istiyorsan, doğru yerdesin.

Şu an aramızda görmek istediğimiz takım arkadaşları:

Airsoft Teknisyeni (Silah Doktoru): AEG ve GBB sistemlerinin çalışma prensibine hakim, eli tornavida tutan, modifiye ve tamir konusunda "bu düzelmez" denileni düzeltebilecek çözüm odaklı teknisyenler.

Satış ve Operasyon Uzmanı: Müşteriye "mal satmak" değil, "doğru ekipmanı önermek" vizyonuna sahip, iletişim becerileri yüksek ve airsoft kültürüne hakim danışmanlar.

Dijital İçerik Üreticisi: Sahadaki aksiyonu ekrana taşıyabilecek, video kurgu ve sosyal medya trendlerine hakim yaratıcı zihinler.

Bizimle çalışmak istiyorsan, standart bir CV'den fazlasını bekliyoruz. Bize bu spora olan tutkunu anlat. Başvurunu kariyer@ballistica.com adresine gönder.</p>` },
    kvkk: { title: "KVKK", content: `<p>KİŞİSEL VERİLERİN KORUNMASI VE GİZLİLİK POLİTİKASI

Ballistica Armory ("Şirket") olarak, müşterilerimizin kişisel verilerinin güvenliği en önemli önceliğimizdir. 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında, verileriniz aşağıda belirtilen şartlar doğrultusunda işlenmektedir.

1. Veri İşleme Amacı: Tarafınızca paylaşılan ad, soyad, adres, telefon ve e-posta bilgileri; siparişlerinizin hazırlanması, faturalandırılması, kargo operasyonlarının yürütülmesi ve tarafınıza satış sonrası destek sağlanması amacıyla işlenmektedir.

2. Veri Güvenliği: Web sitemiz üzerinden gerçekleştirdiğiniz tüm işlemler 256-Bit SSL Sertifikası ile şifrelenmektedir. Kredi kartı bilgileriniz sistemlerimizde kesinlikle saklanmamakta, doğrudan banka ve ödeme kuruluşlarının güvenli sunucularına iletilmektedir.

3. Üçüncü Kişilerle Paylaşım: Kişisel verileriniz, yasal zorunluluklar (resmi makamlarca talep edilmesi) ve hizmetin ifası için zorunlu olan iş ortaklarımız (Kargo firmaları, Ödeme altyapı sağlayıcıları) haricinde kesinlikle üçüncü şahıslarla veya firmalarla paylaşılmaz, satılmaz ve kiralanmaz.

4. Haklarınız: KVKK'nın 11. maddesi uyarınca; verilerinizin işlenip işlenmediğini öğrenme, yanlış işlenmişse düzeltilmesini isteme ve verilerinizin silinmesini talep etme hakkına sahipsiniz. Bu taleplerinizi info@ballistica.com adresine iletebilirsiniz.</p>` }
};

document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('ballisticaUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateNavForUser();
    }
    displayProducts();
});

function updateNavForUser() {
    if (currentUser) {
        document.getElementById('auth-buttons').style.display = 'none';
        document.getElementById('user-display').style.display = 'flex';
        document.getElementById('user-name-span').innerText = currentUser.name.toUpperCase();
    } else {
        document.getElementById('auth-buttons').style.display = 'block';
        document.getElementById('user-display').style.display = 'none';
    }
}

function displayProducts() {
    const container = document.getElementById('product-container');
    container.innerHTML = "";
    products.forEach((p, index) => {
        container.innerHTML += `
            <div class="product-card">
                <div class="image-box"><img src="${p.img}" onerror="this.src='https://via.placeholder.com/300x250?text=Resim+Yok'"></div>
                <div class="content-box">
                    <h3>${p.title}</h3>
                    <p class="price">${p.price.toLocaleString()} ₺</p>
                    <button class="buy-btn" onclick="openProductDetail(${index})">İNCELE</button>
                </div>
            </div>`;
    });
}

function openProductDetail(index) {
    const p = products[index];
    document.getElementById('modal-title').innerText = p.title;
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-price').innerText = p.price.toLocaleString() + " ₺";
    document.getElementById('modal-img').src = p.img;
    document.getElementById('add-to-cart-action').onclick = () => addToCart(p);
    document.getElementById('product-modal').style.display = 'flex';
}

function addToCart(product) {
    cart.push(product);
    document.getElementById('cart-count').innerText = cart.length;
    alert("Sepete Eklendi!");
    document.getElementById('product-modal').style.display = 'none';
}

function openCartModal() {
    const container = document.getElementById('cart-items');
    container.innerHTML = "";
    let total = 0;
    if (cart.length === 0) container.innerHTML = "<p>Sepet boş.</p>";
    else {
        cart.forEach((item, index) => {
            total += item.price;
            container.innerHTML += `
                <div style="display:flex; justify-content:space-between; border-bottom:1px solid #333; padding:10px 0;">
                    <div style="display:flex; gap:10px;">
                        <img src="${item.img}" style="width:50px; height:50px; object-fit:cover;">
                        <div><div style="font-weight:bold; font-size:0.9rem;">${item.title}</div><div style="color:#9D00FF;">${item.price} ₺</div></div>
                    </div>
                    <i class="fas fa-trash" style="color:red; cursor:pointer;" onclick="removeFromCart(${index})"></i>
                </div>`;
        });
    }
    document.getElementById('cart-total').innerText = total.toLocaleString() + " ₺";
    document.getElementById('cart-modal').style.display = 'flex';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById('cart-count').innerText = cart.length;
    openCartModal();
}

function checkAuthAndCheckout() {
    if (cart.length === 0) { alert("Sepet boş!"); return; }
    if (currentUser) openCheckoutModal();
    else {
        document.getElementById('cart-modal').style.display = 'none';
        document.getElementById('auth-modal').style.display = 'flex';
    }
}

function openCheckoutModal() {
    document.getElementById('cart-modal').style.display = 'none';
    document.getElementById('pay-name').value = currentUser.name;
    document.getElementById('pay-surname').value = currentUser.surname;
    document.getElementById('pay-phone').value = currentUser.phone;
    document.getElementById('pay-address').value = currentUser.address;
    
    const summary = document.getElementById('checkout-summary-items');
    summary.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        summary.innerHTML += `<div class="summary-item"><span>${item.title}</span> <span>${item.price} ₺</span></div>`;
    });
    document.getElementById('summary-subtotal').innerText = total.toLocaleString() + " ₺";
    document.getElementById('payment-total').innerText = total.toLocaleString() + " ₺";
    document.getElementById('checkout-modal').style.display = 'flex';
}

function processPayment(e) {
    e.preventDefault();
    const btn = document.querySelector('.pay-now-btn');
    btn.innerText = "İŞLENİYOR...";
    setTimeout(() => {
        alert("SİPARİŞ ALINDI!");
        cart = [];
        document.getElementById('cart-count').innerText = 0;
        document.getElementById('checkout-modal').style.display = 'none';
        btn.innerText = "SİPARİŞİ ONAYLA";
    }, 2000);
}

function openInfoModal(type) {
    const info = companyInfo[type];
    if(info) {
        document.getElementById('info-title').innerText = info.title;
        document.getElementById('info-body').innerHTML = info.content;
        document.getElementById('info-modal').style.display = 'flex';
    }
}

function switchAuth(type) {
    const l = document.getElementById('login-form'), r = document.getElementById('register-form');
    const t = document.querySelectorAll('.auth-tab');
    if (type === 'login') { l.classList.add('active-form'); r.classList.remove('active-form'); t[0].classList.add('active'); t[1].classList.remove('active'); }
    else { l.classList.remove('active-form'); r.classList.add('active-form'); t[0].classList.remove('active'); t[1].classList.add('active'); }
}

function handleRegister(e) {
    e.preventDefault();
    const user = {
        name: document.getElementById('reg-name').value,
        surname: document.getElementById('reg-surname').value,
        phone: document.getElementById('reg-phone').value,
        address: document.getElementById('reg-address').value
    };
    localStorage.setItem('ballisticaUser', JSON.stringify(user));
    currentUser = user;
    document.getElementById('auth-modal').style.display = 'none';
    updateNavForUser();
    openCheckoutModal();
}

function handleLogin(e) {
    e.preventDefault();
    const dummy = { name: "Operatör", surname: "Wolf", phone: "555", address: "Gizli Üs" };
    const saved = localStorage.getItem('ballisticaUser');
    currentUser = saved ? JSON.parse(saved) : dummy;
    document.getElementById('auth-modal').style.display = 'none';
    updateNavForUser();
    openCheckoutModal();
}

function logout() {
    localStorage.removeItem('ballisticaUser');
    currentUser = null;
    updateNavForUser();
}

function openAuthModal(type) { switchAuth(type); document.getElementById('auth-modal').style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }
window.onclick = (e) => { if (e.target.classList.contains('modal')) e.target.style.display = 'none'; }
/* PATİBESİN - KULLANICI ETKİLEŞİMLERİ
   Bu dosya tüm HTML sayfalarında ortak kullanılır.
   Aşağıdaki yorumlar, her kod bloğunun ve önemli satırın görevini açıklar.
*/

document.addEventListener('DOMContentLoaded', function () {
  // Sayfanın HTML elemanları yüklenmeden JavaScript çalışmasın diye bekler.

  // ==================== 1. KARANLIK / AYDINLIK TEMA ====================
  const menu = document.querySelector('.menu-ic'); // Üst menü alanını bulur.
  if (menu) { // Menü varsa tema düğmesini ekler; yoksa hata oluşmasını önler.
    const themeButton = document.createElement('button'); // Yeni buton üretir.
    themeButton.type = 'button'; // Form varsa yanlışlıkla form gönderilmesini engeller.
    themeButton.className = 'tema-dugmesi'; // CSS ile biçimlendirmek için sınıf verir.
    themeButton.setAttribute('aria-label', 'Renk temasını değiştir'); // Ekran okuyucular için açıklama ekler.
    menu.insertBefore(themeButton, menu.querySelector('.buton')); // Butonu menüdeki mevcut butonun önüne koyar.

    function applyTheme(theme) { // Seçilen temayı sayfaya uygulayan fonksiyon.
      const dark = theme === 'dark'; // Tema dark ise true, değilse false olur.
      document.body.classList.toggle('karanlik-tema', dark); // CSS sınıfını ekler veya kaldırır.
      themeButton.textContent = dark ? '☀️ Aydınlık' : '🌙 Karanlık'; // Buton yazısını mevcut temaya göre değiştirir.
      themeButton.setAttribute('aria-pressed', String(dark)); // Erişilebilirlik için butonun durumunu bildirir.
    }

    let savedTheme = 'light'; // İlk açılışta varsayılan tema aydınlıktır.
    try { savedTheme = localStorage.getItem('patibesin-tema') || 'light'; } catch (e) { /* Tarayıcı depolamayı engellerse varsayılan tema kullanılır. */ }
    applyTheme(savedTheme); // Daha önce kaydedilmiş tema varsa sayfaya uygular.

    themeButton.addEventListener('click', function () { // Kullanıcı tema butonuna bastığında çalışır.
      const next = document.body.classList.contains('karanlik-tema') ? 'light' : 'dark'; // Mevcut temanın tersini seçer.
      try { localStorage.setItem('patibesin-tema', next); } catch (e) { /* Kayıt başarısız olsa da tema o an değişir. */ }
      applyTheme(next); // Yeni temayı anında ekrana uygular.
    });
  }

  // ==================== 2. İLETİŞİM FORMU ====================
  const form = document.getElementById('iletisimForm'); // İletişim formunu bulur.
  if (!form) return; // İletişim formu olmayan sayfalarda aşağıdaki form kodlarını çalıştırmaz.

  const nameInput = document.getElementById('adSoyad'); // Ad soyad giriş alanını seçer.
  const emailInput = document.getElementById('eposta'); // E-posta giriş alanını seçer.
  const messageInput = document.getElementById('mesaj'); // Mesaj metin alanını seçer.
  const counter = document.getElementById('karakterSayisi'); // Karakter sayısının gösterileceği alanı seçer.
  const generalError = document.getElementById('formGenelHata'); // Formun genel hata mesajı alanını seçer.

  // ==================== 3. CANLI KARAKTER SAYACI ====================
  window.addEventListener('pageshow', function () { counter.textContent = messageInput.value.length; });
  messageInput.addEventListener('input', function () { // Kullanıcı mesaj yazdıkça veya sildikçe tetiklenir.
    counter.textContent = messageInput.value.length; // Mesajın anlık karakter sayısını ekrana yazar.
  });

  // ==================== 4. HATA MESAJI GÖSTERME FONKSİYONU ====================
  function showError(input, errorId, message) { // Hangi alanda hata olduğunu ekranda gösterir.
    document.getElementById(errorId).textContent = message; // Hata yazısını ilgili small etiketine koyar.
    input.classList.toggle('hatali', Boolean(message)); // Hata varsa alana kırmızı kenarlık sınıfı ekler.
    input.setAttribute('aria-invalid', String(Boolean(message))); // Ekran okuyucuya alanın hatalı olup olmadığını bildirir.
  }

  // Kullanıcı hatalı alanı düzeltmeye başladığında eski hata mesajını temizler.
  [nameInput, emailInput, messageInput].forEach(function (input) { // Üç giriş alanının her biri için işlem yapar.
    input.addEventListener('input', function () { // Alanın içeriği değiştiğinde çalışır.
      input.classList.remove('hatali'); // Kırmızı hata görünümünü kaldırır.
      input.setAttribute('aria-invalid', 'false'); // Alanı şimdilik hatasız olarak işaretler.
      const id = input === nameInput ? 'adHata' : input === emailInput ? 'epostaHata' : 'mesajHata'; // Alanın kendi hata kutusunu belirler.
      document.getElementById(id).textContent = ''; // O alandaki eski hata yazısını siler.
      generalError.textContent = ''; // Genel hata mesajını da temizler.
    });
  });

  // ==================== 5. FORM GÖNDERİLMEDEN ÖNCE DOĞRULAMA ====================
  form.addEventListener('submit', function (event) { // Kullanıcı gönder butonuna bastığında çalışır.
    let valid = true; // Başlangıçta formun doğru olduğunu varsayar.
    const name = nameInput.value.trim(); // Ad alanındaki baştaki/sondaki boşlukları kaldırarak kontrol eder.
    const email = emailInput.value.trim(); // E-posta alanındaki gereksiz boşlukları kaldırır.
    const message = messageInput.value.trim(); // Mesajın yalnızca boşluklardan oluşmasını engeller.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // Basit ve geçerli e-posta biçimini kontrol eden düzenli ifade.

    showError(nameInput, 'adHata', ''); // Önce eski ad hatasını temizler.
    showError(emailInput, 'epostaHata', ''); // Önce eski e-posta hatasını temizler.
    showError(messageInput, 'mesajHata', ''); // Önce eski mesaj hatasını temizler.
    generalError.textContent = ''; // Önce eski genel hata mesajını temizler.

    if (!name) { showError(nameInput, 'adHata', 'Lütfen adınızı ve soyadınızı girin.'); valid = false; } // Ad boşsa hata gösterir ve formu geçersiz sayar.
    if (!email) { showError(emailInput, 'epostaHata', 'Lütfen e-posta adresinizi girin.'); valid = false; } // E-posta boşsa uyarı verir.
    else if (!emailPattern.test(email)) { showError(emailInput, 'epostaHata', 'Lütfen geçerli bir e-posta adresi girin.'); valid = false; } // E-posta biçimi yanlışsa uyarı verir.
    if (!message) { showError(messageInput, 'mesajHata', 'Lütfen mesajınızı yazın.'); valid = false; } // Mesaj boşsa uyarı verir.

    if (!valid) { // En az bir alan hatalıysa aşağıdaki işlemleri yapar.
      event.preventDefault(); // Formun sunucuya gitmesini ve sayfanın yenilenmesini engeller.
      generalError.textContent = 'Lütfen hatalı alanları kontrol edip tekrar deneyin.'; // Formun üstünde genel uyarı gösterir.
      const firstInvalid = form.querySelector('.hatali'); // İlk hatalı giriş alanını bulur.
      if (firstInvalid) firstInvalid.focus(); // Kullanıcıyı ilk hatalı alana yönlendirir.
    }
    // Tüm alanlar geçerliyse preventDefault çağrılmaz; tarayıcı formu POST ile islem.php dosyasına gönderir.
  });
});
// GitHub Pages statik önizlemedir; PHP form gönderimi yalnızca PHP sunucusunda çalışır.
if (location.hostname.endsWith('.github.io')) document.addEventListener('DOMContentLoaded', () => { const form = document.getElementById('iletisimForm'); if (!form) return; const note = document.createElement('p'); note.textContent = 'Bu statik önizlemede form gönderilmez. PHP ile çalıştırma için README dosyasına bakın.'; form.prepend(note); form.addEventListener('submit', (event) => { if (!event.defaultPrevented) { event.preventDefault(); document.getElementById('formGenelHata').textContent = 'Bu önizlemede gönderim kapalıdır; PHP sunucusu gerekir.'; } }); });

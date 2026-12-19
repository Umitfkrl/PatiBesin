<?php
// ==================== 1. GÜVENLİ VERİ TEMİZLEME ====================
function temizle($deger) {
    // trim(): metnin başındaki ve sonundaki boşlukları kaldırır.
    // htmlspecialchars(): HTML kodlarının çalıştırılmasını önleyerek XSS riskini azaltır.
    // ENT_QUOTES: tek ve çift tırnakları da güvenli karakterlere dönüştürür.
    // UTF-8: Türkçe karakterlerin doğru işlenmesini sağlar.
    return htmlspecialchars(trim((string)$deger), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// ==================== 2. SADECE POST İSTEĞİNİ KABUL ET ====================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { // Sayfa doğrudan açılırsa form sayfasına geri yollar.
    header('Location: iletisim.html'); // Tarayıcıya iletişim sayfasına yönlendirme gönderir.
    exit; // Yönlendirmeden sonra PHP kodunun devam etmesini engeller.
}

// ==================== 3. FORM VERİLERİNİ AL VE TEMİZLE ====================
$adSoyad = temizle($_POST['ad_soyad'] ?? ''); // POST içindeki ad soyadı güvenli biçimde alır.
$eposta = temizle($_POST['eposta'] ?? ''); // POST içindeki e-postayı güvenli biçimde alır.
$konu = temizle($_POST['konu'] ?? 'Genel soru'); // Konu seçilmemişse varsayılan konu atar.
$mesaj = temizle($_POST['mesaj'] ?? ''); // Mesajı güvenli biçimde alır.

// ==================== 4. SUNUCU TARAFINDA İKİNCİ DOĞRULAMA ====================
// JavaScript kapatılabileceği için kontroller PHP tarafında da tekrar yapılır.
$hatalar = []; // Bulunan hataları saklayacak boş dizi oluşturur.
if ($adSoyad === '') $hatalar[] = 'Ad soyad alanı boş bırakılamaz.'; // Ad soyad boş mu kontrol eder.
if ($eposta === '' || !filter_var($eposta, FILTER_VALIDATE_EMAIL)) $hatalar[] = 'Geçerli bir e-posta adresi girilmelidir.'; // E-posta biçimini PHP filtresiyle doğrular.
if ($mesaj === '') $hatalar[] = 'Mesaj alanı boş bırakılamaz.'; // Mesaj boş mu kontrol eder.
if ((function_exists('mb_strlen') ? mb_strlen($mesaj, 'UTF-8') : strlen($mesaj)) > 4000) $hatalar[] = 'Mesaj çok uzun. Lütfen kısaltıp tekrar deneyin.'; // Çok uzun mesajları reddeder.

// ==================== 5. SONUÇ SAYFASI İÇİN ORTAK HTML BAŞLIĞI ====================
function sayfaBaslik($baslik) {
    // Tek bir fonksiyonla hem hata hem başarı sayfasının HTML başlangıcını üretir.
    // style.css bağlanarak sitenin renkleri ve tasarım dili korunur.
    echo '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' . $baslik . ' - Patibesin</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="style.css"><style>body{min-height:100vh;display:grid;place-items:center;padding:24px}.sonuc-karti{max-width:680px;width:100%;background:var(--beyaz);padding:38px;border-radius:24px;box-shadow:0 18px 55px rgba(36,53,42,.10)}.sonuc-karti h1{margin:12px 0;color:var(--yesil-koyu)}.sonuc-karti p{margin:10px 0;color:var(--yazi-gri)}.ozet{background:var(--krem);border-radius:14px;padding:18px;margin:22px 0}.ozet p{color:var(--yazi-koyu);overflow-wrap:anywhere}.geri{display:inline-flex;margin-top:12px}.hata{color:#b83227}</style></head><body><main class="sonuc-karti">';
}

// ==================== 6. HATALI VERİ VARSA HATA SAYFASI GÖSTER ====================
if ($hatalar) { // PHP doğrulamasında hata bulunursa bu bölüme girer.
    http_response_code(422); // İsteğin doğrulama hatası içerdiğini HTTP durum koduyla bildirir.
    sayfaBaslik('Form Hatası'); // Hata sayfasının HTML başlangıcını ekrana basar.
    echo '<div style="font-size:42px">⚠️</div><h1 class="hata">Form gönderilemedi</h1><p>Lütfen aşağıdaki bilgileri kontrol edip tekrar deneyin:</p><ul>';
    foreach ($hatalar as $hata) echo '<li>' . htmlspecialchars($hata, ENT_QUOTES, 'UTF-8') . '</li>'; // Her hatayı güvenli şekilde listeler.
    echo '</ul><a class="buton yesil-buton geri" href="iletisim.html">Forma Geri Dön</a></main></body></html>'; // Forma dönüş bağlantısını ekler.
    exit; // Hatalı formun kayıt edilmesini engeller.
}

// ==================== 7. FORM BİLGİLERİNİ KAYIT DOSYASINA EKLE ====================
$kayit = [ // Tek bir form gönderiminin alanlarını dizi halinde toplar.
    'tarih' => date('Y-m-d H:i:s'), // Kaydın tarih ve saatini ekler.
    'ad_soyad' => $adSoyad, // Temizlenmiş ad soyadı ekler.
    'eposta' => $eposta, // Temizlenmiş e-posta adresini ekler.
    'konu' => $konu, // Seçilen konuyu ekler.
    'mesaj' => $mesaj // Temizlenmiş mesajı ekler.
];
$dosya = __DIR__ . '/kayitlar.txt'; // Kayıt dosyasının PHP dosyasıyla aynı klasördeki yolunu belirler.
// json_encode(): Türkçe karakterleri koruyarak veriyi JSON metnine çevirir.
// FILE_APPEND: eski kayıtları silmeden dosyanın sonuna ekler.
// LOCK_EX: aynı anda iki kayıt yazılırken dosyanın çakışmasını önlemeye yardımcı olur.
$yazildi = file_put_contents($dosya, json_encode($kayit, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . PHP_EOL, FILE_APPEND | LOCK_EX);

// ==================== 8. KULLANICIYA ŞIK ONAY SAYFASI GÖSTER ====================
sayfaBaslik('Mesajınız Alındı'); // Başarı sayfasının HTML başlangıcını oluşturur.
echo '<div style="font-size:48px">🐾</div><h1>Mesajın bize ulaştı!</h1><p>Teşekkür ederiz. Gönderdiğin bilgilerin özeti aşağıda yer alıyor.</p>'; // Başarı mesajını gösterir.
if ($yazildi === false) echo '<p class="hata">Bilgi: Mesaj alındı ancak kayıt dosyasına yazılamadı. Sunucu klasör izinlerini kontrol edin.</p>'; // Dosyaya yazma başarısızsa kullanıcıyı bilgilendirir.
// Aşağıdaki alanlar daha önce temizlendiği için kullanıcı girdisi HTML olarak çalıştırılmaz.
echo '<section class="ozet"><p><strong>Ad Soyad:</strong> ' . $adSoyad . '</p><p><strong>E-posta:</strong> ' . $eposta . '</p><p><strong>Konu:</strong> ' . $konu . '</p><p><strong>Mesaj:</strong><br>' . nl2br($mesaj) . '</p></section>';
echo '<a class="buton yesil-buton geri" href="index.html">Ana Sayfaya Dön →</a></main></body></html>'; // Ana sayfaya dönüş bağlantısını gösterir.
?>

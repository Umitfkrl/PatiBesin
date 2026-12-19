# PatiBesin

PatiBesin, evcil hayvanların beslenmesi, sağlığı ve bakımı hakkında bilgiler sunan bir web tasarımı projesidir.

## Özellikler

Ana sayfa, beslenme, sağlık, bakım, dostunu tanıt ve iletişim sayfaları masaüstü ve mobile uyumludur.

JavaScript tema geçişi, karakter sayacı ve form doğrulaması sağlar. Form POST ile islem.php üzerinden işlenir.

## Yerel çalıştırma

Ön yüz için index.html tarayıcıda açılabilir. Form işlemi için PHP destekli bir sunucu gerekir.

PHP kuruluysa proje klasöründe `php -S localhost:8000` çalıştırıp http://localhost:8000/ adresini açın.

PHP 8.6.1 ile yerel testte geçerli POST özeti ve kayıt, geçersiz POST için 422 yanıtı ve POST dışı istek yönlendirmesi doğrulandı. Test verileri proje kopyasında kullanıldı.

## Ekran görüntüleri

![Masaüstü görünümü](ekran-masaustu.png)

![Mobil görünüm](ekran-mobil.png)

## Bağlantılar

Canlı ön yüz (GitHub Pages): https://umitfkrl.github.io/PatiBesin/ — Bu statik yayında PHP form işlemi çalışmaz.

Önceden yayınlanmış sürüm: https://patibesin.page.gd/
Bu klasördeki son değişiklikler henüz bu eski yayına aktarılmadı.

Figma wireframe: https://www.figma.com/design/WQbVlEQhopTHyQTLHRhBau/PatiBesin---Wireframe?node-id=9-2&t=8BzoQcYiKegfNRLq-1

GitHub deposu: https://github.com/Umitfkrl/PatiBesin

## Kaynaklar

Google Fonts: DM Sans ve Manrope — https://fonts.google.com/

Tasarım için Figma, site oluşturma sürecinde Gemini kullanıldı.

Görseller img klasöründedir; görsel kaynak bilgileri tamamlanmalıdır.

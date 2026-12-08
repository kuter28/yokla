# Yokla

React Native ve Expo Router ile JavaScript kullanılarak hazırlanmış bir mekân günlüğü.

Hazırlayan: Erkut Saner Kara - 230202034

## Canlı Test için:

https://yokla.devosuit.com/

## Çalıştırma

Node.js 22.13+ veya 24.3+ kullanabilirsiniz. Proje Node.js 24.13 ile hazırlanmıştır.

```sh
npm install
npx expo start --web
```

Telefon için `npx expo start` komutunu kullanıp uygun Expo Go sürümüyle QR kodu okutabilirsiniz. Kullanılan Expo SDK sürümü 58'dir.

## Özellikler

- Mekân adı, konum, kategori ve isteğe bağlı not ile check-in ekleme.
- Check-in silme, mekân veya konum arama, kategoriye göre filtreleme.
- Seçilen kaydın detaylarını ve ziyaret tarihini görüntüleme.
- Boş liste, arama sonucu bulunamaması ve boş form alanları için mesajlar.
- Ana ekran, detay ve hakkında olmak üzere üç ekran.

Kayıtlar `useState` ile bellekte tutulur. Yenileme veya uygulamayı yeniden başlatma sonrasında örnek kayıtlar yüklenir. API, kullanıcı hesabı, gerçek konum servisi veya kalıcı depolama kullanılmaz. Ödevin zorunlu kayıt işlemleri ekleme ve silmedir; kayıt düzenleme kapsamda değildir.

## Klasör yapısı

```text
app/
  _layout.js
  index.js
  about.js
  details/
    [id].js
components/
  ItemCard.js
  ItemForm.js
  CategoryFilter.js
data/
  initialData.js
```

## Kodun işleyişi

`app/_layout.js`, Expo Router'ın `Stack` bileşeniyle ekranları tanımlar. Dosya isimleri ekran yollarını belirler; `[id].js` dinamik detay sayfasıdır.

`app/index.js` içindeki `checkIns`, `search`, `selectedCategory` ve `showForm` state'leri sırasıyla kayıtları, aramayı, seçili kategoriyi ve formun görünürlüğünü tutar. Kayıtlar `FlatList` ile listelenir. `renderItem`, her kayıt için `ItemCard` döndürür. `ListEmptyComponent`, görüntülenecek kayıt kalmadığında mesaj gösterir.

`addCheckIn`, yeni kaydı `[newCheckIn, ...previous]` ile listenin başına ekler. `deleteCheckIn`, `filter()` ile silinen kimlik dışındaki kayıtları alır. İkisi de önceki diziyi değiştirmek yerine yeni bir dizi üretir. Fonksiyonel state güncellemesi en güncel önceki değer üzerinden çalışır.

`ItemForm` kendi giriş alanlarını `useState` ile tutar. Mekân ve konum alanları boşsa kaydetmez. `onAdd` callback'i ile girilen bilgileri ana ekrana gönderir. Kimlik ve tarih ana ekranda oluşturulur.

`ItemCard`, `item` prop'u ile kaydı alır. Kartın detay alanına basıldığında `onOpen(item)`, ayrı Sil butonuna basıldığında `onDelete(item.id)` çağrılır.

`CategoryFilter`, seçenekleri `map()` ile butonlara dönüştürür. Seçimi `onSelect` callback'i ile üst bileşene bildirir. Hem formda hem liste filtresinde kullanılır. Seçili kategori ve basılma durumu stilleri koşula göre değişir.

`filteredCheckIns`, kategori ve arama koşullarını birlikte `filter()` ile uygular. Türkçe harfler için `toLocaleLowerCase('tr-TR')` kullanılır. Arama sonuçları ana veriyi değiştirmez.

`openDetails`, seçilen kaydın bilgilerini `router.push` ile route parametrelerine gönderir. `details/[id].js`, bu bilgileri `useLocalSearchParams()` ile okur. Bu yüzden sonradan eklenen kayıtlar da detay ekranında açılır. Doğrudan parametresiz detay adresi açılırsa açıklayıcı mesaj gösterilir.


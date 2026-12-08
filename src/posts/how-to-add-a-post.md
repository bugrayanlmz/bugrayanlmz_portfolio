Bu bir **taslak** yazı. Sadece bilgisayarında `npm start` ile çalıştırınca görünür, canlı sitede hiç gösterilmez. İlk gerçek yazını ekledikten sonra bu dosyayı ve `src/data/posts.js` içindeki kaydını silebilirsin.

## Yeni yazı eklemek

1. `src/posts/` klasöründe yeni bir Markdown dosyası oluştur, örneğin `kiel-ilk-ay.md`.
2. `src/data/posts.js` dosyasında bu dosyayı import et ve `posts` listesine bir kayıt ekle:

```js
import kielIlkAy from "../posts/kiel-ilk-ay.md";

{
  slug: "kiel-ilk-ay",
  title: "Kiel'de ilk ayım",
  date: "2026-12-20",
  file: kielIlkAy,
  cover: "/images/kiel.jpg", // isteğe bağlı
},
```

Yazı `/writing/kiel-ilk-ay` adresinde yayınlanır ve listede tarihe göre en üste yerleşir.

## Markdown ile neler yapabilirsin?

Paragraflar, **kalın**, *italik* ve [linkler](https://github.com/bugrayanlmz) yazabilirsin. Dış linkler yeni sekmede açılır.

### Listeler

- Madde işaretli listeler
- `satır içi kod`
- ~~üstü çizili metin~~

### Alıntı

> Kısa bir alıntı ya da not böyle görünür.

### Görsel

Görselleri `public/images/` klasörüne koy ve şöyle ekle:

```md
![Açıklama](/images/dosya-adi.jpg)
```

### Tablo

| Teknoloji | Kullanım |
| --------- | -------- |
| React     | Arayüz   |
| Markdown  | Yazılar  |

---

Yazıyı yayınlamaya hazır olduğunda kaydındaki `draft: true` satırını sil (ya da hiç ekleme).

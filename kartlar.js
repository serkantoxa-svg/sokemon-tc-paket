// Sokemon: kartlar ve çizimler. İçine cin hapsedilmiş yadigârlar.
(function (g) {
  const SOY = {
    bakir: { ad: 'Bakır', renk: '#8a3a18', acik: '#ff9a4a' },
    cam: { ad: 'Cam', renk: '#14507e', acik: '#6fd6ff' },
    iplik: { ad: 'İplik', renk: '#7a1230', acik: '#ff6f8f' },
    toprak: { ad: 'Toprak', renk: '#465a24', acik: '#b4e05a' },
    turk: { ad: 'Türk', renk: '#0f6468', acik: '#5fe6dc' },
    ote: { ad: 'Öte', renk: '#3a1670', acik: '#e07cff' },
    derin: { ad: 'Derin', renk: '#06305a', acik: '#2cf0b0' },
    gok: { ad: 'Gök', renk: '#6a4a08', acik: '#ffd84a' },
    kum: { ad: 'Kum', renk: '#5a3a1a', acik: '#e8c890' },
    ates: { ad: 'Ateş', renk: '#6a0e08', acik: '#ff5a2a' },
    buz: { ad: 'Buz', renk: '#0a2a4a', acik: '#9ae4ff' },
    demir: { ad: 'Demir', renk: '#2a2420', acik: '#d8a060' },
    ruya: { ad: 'Rüya', renk: '#2a1a4a', acik: '#d888f0' },
    orman: { ad: 'Orman', renk: '#1a3a14', acik: '#9ae070' },
    senlik: { ad: 'Şenlik', renk: '#6a1a5a', acik: '#ff9ad8' }
  };
  const YETENEK = {
    cevik: () => 'Çevik: savunan rakibe bile tam hasar vurur.',
    kalkan: () => 'Kalkan: 1 az hasar alır. Destekteyken ölümcül darbeyi %50 şansla savuşturur, ama darbe kendi canından gider.',
    sifa: n => `Şifa: her tur sonunda öncüne ${n} can verir.`,
    delici: () => 'Delici: artan hasar rakibin canına geçer.',
    kivilcim: n => `Kıvılcım: girince rakip öncüye ${n} hasar verir.`,
    cek: n => `Çağrı: girince ${n} kart çekersin.`,
    cosku: () => 'Coşku: girince diğer kartların +1 güç kazanır.',
    ofke: () => 'Öfke: her hasar aldığında +1 güç kazanır.',
    bereket: n => `Bereket: girince ${n} akçe kazandırır.`,
    nefes: n => `Ejder Nefesi: girince rakibin bütün kartlarını yakar, her birine ${n} hasar verir.`,
    dogus: () => 'Küllerinden Doğuş: ilk kırılışında yarı canla yeniden doğar.',
    hukum: () => 'Ölüm Hükmü: saldırınca %25 şansla rakip öncüyü tek vuruşta kırar.',
    zehir: n => `Zehir: destekte bile her tur sonunda rakip öncüye ${n} hasar verir.`,
    ezici: () => 'Ezici: savunmayı yok sayar, artan hasar rakibin canına geçer.',
    diken: () => 'Diken: ona saldıran 1 hasar alır.',
    sonnefes: n => `Son Nefes: kırılınca rakip öncüye ${n} hasar verir.`,
    emici: n => `Can Emici: her saldırısında sana ${n} can verir.`,
    dondur: () => 'Dondurucu: vurduğu kart kırılmazsa 1 güç kaybeder.',
    av: () => 'Avcı: rakip kartı kırınca +2 güç kazanır.',
    tas: n => `Bay Kare'nin eldiveni: tek başına oynanmaz, masadaki Bay Kare'nin üstüne bırakılır. Bay Kare destekteyse eldiveni giyip parmak şıklatır, rakibin öncüsü yok olur. Öncüdeyse saldırır, sonra eldiveni bir ajanına verir ve ajan ${n} hasarlık bir yumruk atar.`,
    ajan: () => 'Gizli El: desteğe girince ve destekteyken her turunun başında kartından tabancalı bir el uzanır, rakibin rastgele bir destek kartını vurup kesin kırar. Vurulunca %50 şansla ajanları onu korur.'
  };
  const YENI20 = typeof DESTELER !== 'undefined' ? DESTELER : require('./desteler.js').DESTELER; // 20 yeni soy
  YENI20.forEach(d => { SOY[d.soy] = { ad: d.ad, renk: d.renk, acik: d.acik }; });
  // ad, soy, nadirlik(1-3), bedel, güç, can, yetenek, değer
  const K = [
    ['evren', 'Evren', 'bakir', 4, 6, 8, 9, 'nefes', 2], ['simurg', 'Simurg', 'cam', 4, 6, 7, 8, 'dogus'], ['erlik', 'Erlik Han', 'iplik', 4, 6, 8, 8, 'hukum'],
    ['sahmeran', 'Şahmeran', 'toprak', 4, 6, 6, 9, 'zehir', 2], ['tepegoz', 'Tepegöz', 'toprak', 4, 6, 9, 8, 'ezici'],
    ['cezve', 'Kor Cezve', 'bakir', 1, 1, 2, 1, 'cevik'], ['tepsi', 'Tunç Tepsi', 'bakir', 1, 2, 1, 3, 'kalkan'], ['havan', 'Savaş Havanı', 'bakir', 1, 3, 3, 4],
    ['ibrik', 'Şafak İbriği', 'bakir', 2, 3, 2, 4, 'sifa', 1], ['mangal', 'İfrit Mangalı', 'bakir', 2, 4, 3, 4, 'kivilcim', 2], ['semaver', 'Sultan Semaver', 'bakir', 3, 6, 6, 7, 'delici'],
    ['cingirak', 'Lanet Çanı', 'bakir', 1, 1, 1, 1, 'bereket', 1], ['tava', 'Gazap Baltası', 'bakir', 2, 3, 3, 4, 'ofke'], ['kazan', 'Cadı Kazanı', 'bakir', 3, 5, 4, 7, 'sifa', 2],
    ['gozluk', 'Kâhin Merceği', 'cam', 1, 2, 2, 2, 'kivilcim', 1], ['kumsaati', 'Ecel Saati', 'cam', 2, 3, 2, 3, 'cek', 2], ['kavanoz', 'Ruh Kavanozu', 'cam', 3, 5, 5, 5, 'cevik'],
    ['eldiven', 'Zırhlı Pençe', 'iplik', 1, 2, 3, 2, 'delici'], ['semsiye', 'Gece Şemsiyesi', 'iplik', 2, 3, 2, 4, 'kalkan'], ['perde', 'Kızıl Perde', 'iplik', 3, 6, 5, 6, 'kivilcim', 4],
    ['tugla', 'Kale Golemi', 'toprak', 1, 2, 2, 4], ['kumbara', 'Aç Sandık', 'toprak', 2, 3, 2, 4, 'bereket', 2], ['heykel', 'Taş Muhafız', 'toprak', 3, 6, 5, 8, 'ofke'],
    ['boncuk', 'Kem Göz', 'cam', 1, 1, 1, 2, 'diken'], ['bardak', 'Buz Kadehi', 'cam', 1, 2, 2, 2, 'cek', 1], ['sise', 'Zehir Şişesi', 'cam', 1, 2, 3, 1, 'cevik'],
    ['ayna', 'Lanetli Ayna', 'cam', 2, 3, 2, 4, 'diken'], ['fener', 'Ruh Feneri', 'cam', 2, 4, 3, 4, 'cosku'], ['avize', 'Kristal Avize', 'cam', 3, 5, 4, 5, 'kivilcim', 3],
    ['makara', 'Kader Makarası', 'iplik', 1, 1, 1, 1, 'cek', 1], ['yumak', 'Kızıl Yumak', 'iplik', 1, 2, 2, 3], ['corap', 'Kara Heybe', 'iplik', 1, 3, 3, 3],
    ['kilim', 'Rüzgâr Kilimi', 'iplik', 2, 3, 3, 3, 'cevik'], ['yastik', 'Zırhlı Kaftan', 'iplik', 2, 4, 2, 6, 'kalkan'], ['hali', 'Saray Halısı', 'iplik', 3, 6, 5, 7, 'cosku'],
    ['saksi', 'Et Sarmaşığı', 'toprak', 1, 1, 1, 3], ['testi', 'Pınar Testisi', 'toprak', 1, 2, 1, 4, 'sifa', 1], ['kiremit', 'Ejder Kiremit', 'toprak', 1, 3, 2, 4, 'kalkan'],
    ['cini', 'Çini Anka', 'toprak', 2, 3, 3, 3, 'delici'], ['kup', 'Kadim Küp', 'toprak', 2, 4, 4, 5], ['firin', 'Volkan Fırın', 'toprak', 3, 5, 4, 7, 'diken'],
    ['migfer', 'Hayalet Miğfer', 'bakir', 1, 2, 1, 4, 'sonnefes', 1], ['mizrak', 'Alev Mızrağı', 'bakir', 1, 2, 3, 2, 'delici'], ['pusula', 'Kayıp Pusula', 'bakir', 1, 3, 3, 4, 'cek', 1],
    ['davul', 'Savaş Davulu', 'bakir', 2, 3, 2, 4, 'cosku'], ['top', 'Gök Topu', 'bakir', 3, 5, 5, 4, 'kivilcim', 3], ['boga', 'Tunç Boğa', 'bakir', 3, 6, 7, 7, 'av'],
    ['kelebek', 'Cam Kelebek', 'cam', 1, 1, 2, 1, 'sonnefes', 1], ['kristal', 'Kehanet Küresi', 'cam', 1, 2, 1, 3, 'cek', 1], ['hancer', 'Buz Hançeri', 'cam', 1, 2, 3, 2, 'av'],
    ['medusa', 'Derin Medusa', 'cam', 2, 3, 2, 4, 'dondur'], ['yildiz', 'Kayan Yıldız', 'cam', 3, 5, 6, 5, 'cevik'], ['kurt', 'Ayaz Kurdu', 'cam', 3, 6, 6, 8, 'dondur'],
    ['maske', 'Gece Maskesi', 'iplik', 1, 1, 1, 2, 'emici', 1], ['kukla', 'Lanetli Kukla', 'iplik', 1, 2, 2, 2, 'sonnefes', 2], ['orumcek', 'Kara Örümcek', 'iplik', 2, 3, 2, 3, 'zehir', 1],
    ['yarasa', 'Kan Yarasası', 'iplik', 2, 3, 3, 3, 'emici', 2], ['sancak', 'Zafer Sancağı', 'iplik', 2, 4, 3, 5, 'cosku'], ['cellat', 'Kızıl Cellat', 'iplik', 3, 6, 8, 6, 'av'],
    ['mantar', 'Zehir Mantarı', 'toprak', 1, 1, 1, 2, 'sonnefes', 1], ['akrep', 'Çöl Akrebi', 'toprak', 1, 2, 2, 2, 'zehir', 1], ['totem', 'Ata Totemi', 'toprak', 2, 3, 2, 5, 'sifa', 1],
    ['kaplumbaga', 'Dağ Kaplumbağası', 'toprak', 2, 4, 2, 8, 'kalkan'], ['mumya', 'Lanetli Mumya', 'toprak', 3, 5, 4, 6, 'sonnefes', 4], ['ejder', 'Kaya Ejderi', 'toprak', 3, 6, 6, 7, 'diken'],
    ['ok', 'Islıklı Ok', 'turk', 1, 1, 2, 1, 'delici'], ['bork', 'Akıncı Börkü', 'turk', 1, 1, 1, 2, 'ofke'], ['kopuz', 'Ozan Kopuzu', 'turk', 1, 2, 1, 3, 'cosku'],
    ['kilic', 'Eğri Kılıç', 'turk', 1, 2, 2, 2, 'av'], ['akalkan', 'Hilal Kalkanı', 'turk', 1, 3, 2, 4, 'kalkan'], ['yay', 'Bozkır Yayı', 'turk', 1, 3, 3, 3, 'kivilcim', 1],
    ['deve', 'Kervan Devesi', 'turk', 1, 3, 2, 5, 'bereket', 1], ['kartal', 'Gök Kartalı', 'turk', 2, 3, 4, 3, 'av'], ['yeniceri', 'Yeniçeri', 'turk', 2, 3, 3, 4, 'delici'],
    ['yazit', 'Orhun Yazıtı', 'turk', 2, 3, 2, 6, 'cek', 1], ['tulpar', 'Tulpar', 'turk', 2, 4, 4, 4, 'cevik'], ['otag', 'Han Otağı', 'turk', 2, 4, 2, 7, 'sifa', 1], ['kos', 'Mehter Kösü', 'turk', 2, 4, 3, 5, 'cosku'],
    ['asena', 'Asena', 'turk', 3, 5, 5, 6, 'emici', 2], ['dedekorkut', 'Dede Korkut', 'turk', 3, 5, 5, 7, 'cek', 2], ['alp', 'Alp Er Tunga', 'turk', 3, 6, 7, 8, 'av'], ['umay', 'Umay Ana', 'turk', 3, 6, 5, 8, 'sifa', 3],
    // Öte Âlem: aynaların ardındaki düşler diyarından gelenler
    ['dusbocek', 'Düş Böceği', 'ote', 1, 1, 1, 2, 'cevik'], ['mumcin', 'Mum Cini', 'ote', 1, 1, 1, 1, 'kivilcim', 1], ['fanus', 'Ruh Fanusu', 'ote', 1, 2, 1, 4, 'sifa', 1], ['saatkurdu', 'Saat Kurdu', 'ote', 1, 2, 2, 2, 'av'],
    ['anahtar', 'Göz Anahtarı', 'ote', 1, 2, 2, 3, 'cek', 1], ['yuzgec', 'Gök Yüzgeci', 'ote', 1, 2, 2, 2, 'dondur'], ['sisyiyen', 'Sis Yiyen', 'ote', 1, 3, 3, 4, 'emici', 1], ['dikenkabuk', 'Diken Kabuk', 'ote', 1, 3, 2, 5, 'diken'],
    ['aynacin', 'Ayna Cini', 'ote', 2, 3, 3, 3, 'sonnefes', 2], ['tasgozcu', 'Taş Gözcü', 'ote', 2, 3, 2, 5, 'kalkan'], ['kabus', 'Kâbus', 'ote', 2, 3, 3, 3, 'zehir', 1], ['sisatli', 'Sis Atı', 'ote', 2, 4, 4, 5, 'cevik'],
    ['gozagac', 'Göz Ağacı', 'ote', 2, 4, 3, 7, 'cek', 1], ['golgeatli', 'Gölge Atlı', 'ote', 2, 4, 5, 4, 'delici'], ['yildizyilan', 'Yıldız Yılanı', 'ote', 2, 4, 3, 5, 'zehir', 2], ['ucanada', 'Uçan Ada', 'ote', 2, 5, 4, 8, 'bereket', 2],
    ['dusdokuyan', 'Düş Dokuyan', 'ote', 3, 4, 3, 6, 'sifa', 2], ['gokbalina', 'Gök Balinası', 'ote', 3, 5, 4, 9, 'ofke'], ['billurboynuz', 'Billur Boynuz', 'ote', 3, 5, 5, 7, 'cosku'], ['aybekci', 'Ay Bekçisi', 'ote', 3, 5, 4, 8, 'kalkan'],
    ['bulutdev', 'Bulut Devi', 'ote', 3, 6, 6, 8, 'kivilcim', 3], ['zamanyiyen', 'Zaman Yiyen', 'ote', 3, 6, 6, 8, 'dondur'], ['isikyutan', 'Işık Yutan', 'ote', 3, 6, 7, 7, 'emici', 2], ['sonsuz', 'Kara Güneş', 'ote', 3, 6, 7, 8, 'ezici'],
    // Derin: batık denizin dibinde, kimsenin görmediği canlılar
    ['kabarcik', 'Kabarcık Cini', 'derin', 1, 1, 1, 2, 'cevik'], ['fenerkuyruk', 'Fener Kuyruk', 'derin', 1, 1, 1, 1, 'kivilcim', 1], ['incigoz', 'İnci Göz', 'derin', 1, 2, 1, 4, 'sifa', 1], ['murekkep', 'Mürekkep Cini', 'derin', 1, 2, 1, 3, 'zehir', 1],
    ['capayengec', 'Çapa Yengeç', 'derin', 1, 2, 1, 2, 'kalkan'], ['dalgatay', 'Dalga Tayı', 'derin', 1, 2, 2, 2, 'av'], ['tuzkurdu', 'Tuz Kurdu', 'derin', 1, 2, 2, 2, 'dondur'], ['mercankale', 'Mercan Kale', 'derin', 1, 3, 2, 5, 'diken'],
    ['batikcan', 'Batık Çan', 'derin', 2, 3, 3, 4, 'cek', 1], ['kopukruhu', 'Köpük Ruhu', 'derin', 2, 3, 3, 4, 'emici', 1], ['kilcikat', 'Kılçık Atı', 'derin', 2, 4, 5, 4, 'delici'], ['girdap', 'Girdap Gözü', 'derin', 2, 4, 3, 6, 'dondur'],
    ['yosunnine', 'Yosun Nine', 'derin', 2, 4, 3, 6, 'sifa', 2], ['kaptan', 'Hayalet Kaptan', 'derin', 2, 4, 4, 5, 'sonnefes', 2], ['zipkin', 'Zıpkın Balık', 'derin', 2, 3, 4, 3, 'av'], ['hazine', 'Batık Hazine', 'derin', 2, 4, 3, 7, 'bereket', 2],
    ['denizcadisi', 'Deniz Cadısı', 'derin', 3, 4, 3, 6, 'zehir', 2], ['kabukdev', 'Kabuk Dev', 'derin', 3, 5, 4, 9, 'ofke'], ['incikralice', 'İnci Kraliçe', 'derin', 3, 5, 5, 7, 'cosku'], ['ucurum', 'Uçurum Bekçisi', 'derin', 3, 5, 4, 8, 'kalkan'],
    ['mercanejder', 'Mercan Ejder', 'derin', 3, 6, 6, 8, 'kivilcim', 3], ['gemiyiyen', 'Gemi Yiyen', 'derin', 3, 6, 6, 9, 'dondur'], ['karagirdap', 'Kara Girdap', 'derin', 3, 6, 7, 7, 'emici', 2], ['derinana', 'Derinlerin Anası', 'derin', 3, 6, 7, 8, 'delici'],
    // Gök: bulutların, rüzgârın ve şimşeğin hayalî canlıları
    ['ruzgarcin', 'Rüzgâr Cini', 'gok', 1, 1, 1, 2, 'cevik'], ['bulutkuzu', 'Bulut Kuzusu', 'gok', 1, 2, 1, 4, 'sifa', 1], ['simsektilki', 'Şimşek Tilki', 'gok', 1, 1, 1, 1, 'kivilcim', 1], ['gunesarisi', 'Güneş Arısı', 'gok', 1, 2, 1, 3, 'zehir', 1],
    ['yagmurruhu', 'Yağmur Ruhu', 'gok', 1, 2, 2, 3, 'cek', 1], ['ucurtma', 'Uçurtma Cini', 'gok', 1, 2, 2, 2, 'av'], ['karcicek', 'Kar Çiçeği', 'gok', 1, 2, 2, 2, 'dondur'], ['ruzgargulu', 'Rüzgâr Gülü', 'gok', 1, 3, 2, 5, 'kalkan'],
    ['kanatlifener', 'Kanatlı Fener', 'gok', 2, 3, 3, 3, 'sonnefes', 2], ['yildizkedi', 'Yıldız Kedisi', 'gok', 2, 3, 3, 4, 'emici', 1], ['firtinaati', 'Fırtına Atı', 'gok', 2, 4, 4, 5, 'cevik'], ['tankusu', 'Tan Kuşu', 'gok', 2, 4, 3, 6, 'sifa', 2],
    ['gokkusagi', 'Gökkuşağı Yılanı', 'gok', 2, 4, 3, 5, 'zehir', 2], ['aytavsani', 'Ay Tavşanı', 'gok', 2, 3, 3, 4, 'cek', 1], ['dolugolem', 'Dolu Golemi', 'gok', 2, 4, 3, 6, 'diken'], ['yildirimkus', 'Yıldırım Kuşu', 'gok', 2, 4, 5, 4, 'delici'],
    ['gokkale', 'Gök Kalesi', 'gok', 3, 5, 4, 8, 'kalkan'], ['ruzgarejder', 'Rüzgâr Ejderi', 'gok', 3, 6, 6, 8, 'kivilcim', 3], ['safakperi', 'Şafak Perisi', 'gok', 3, 5, 5, 7, 'cosku'], ['firtinadev', 'Fırtına Devi', 'gok', 3, 5, 4, 9, 'ofke'],
    ['gunessaati', 'Güneş Saati', 'gok', 3, 4, 3, 7, 'bereket', 2], ['gokkapi', 'Gök Kapısı Bekçisi', 'gok', 3, 6, 6, 9, 'dondur'], ['kuyruklu', 'Kuyrukluyıldız', 'gok', 3, 6, 7, 7, 'emici', 2], ['firtinaefendi', 'Fırtınaların Efendisi', 'gok', 3, 6, 7, 8, 'ezici'],
    // Bay Kare: oyuncunun kendi çizdiği kart
    ['baykare', 'Bay Kare', 'ote', 4, 4, 6, 6, 'ajan', 2], ['sonsuzel', 'Sonsuzluk Eldiveni', 'ote', 4, 4, 6, 1, 'tas', 6],
    // konuşan karakterler: masada laf atarlar
    ['ozan', 'Ozan Dede', 'turk', 3, 4, 3, 5, 'cosku'], ['huysuz', 'Huysuz Cin', 'iplik', 3, 4, 4, 6, 'diken'], ['falci', 'Falcı Bacı', 'cam', 3, 3, 2, 6, 'cek', 1], ['kuzgun', 'Şakacı Kuzgun', 'ote', 3, 4, 5, 4, 'cevik'],
    // eşyalar: tek başına oynanmaz, belli bir kartın üstüne takılır; güç ve can kalıcı eklenir
    ['kurtpostu', 'Kurt Postu', 'turk', 2, 2, 2, 3, 'esya'], ['altintac', 'Altın Taç', 'bakir', 3, 3, 3, 2, 'esya'], ['devgurzu', 'Dev Gürzü', 'toprak', 3, 3, 4, 0, 'esya'],
    // Saha kartları: masanın tamamını etkiler, yenisi gelene kadar kalır
    ['tipi', 'Tipi', 'buz', 2, 3, 0, 0, 'alan'], ['kizilay', 'Kızıl Ay', 'ates', 2, 3, 0, 0, 'alan'], ['bayramyeri', 'Bayram Yeri', 'turk', 2, 3, 0, 0, 'alan'],
    ['kaplica', 'Şifalı Kaplıca', 'toprak', 2, 3, 0, 0, 'alan'], ['kapalicarsi', 'Kapalıçarşı', 'bakir', 2, 2, 0, 0, 'alan'], ['firtinatepe', 'Fırtına Tepesi', 'gok', 3, 4, 0, 0, 'alan'],
    ['bilgekuyu', 'Bilgelik Kuyusu', 'cam', 3, 4, 0, 0, 'alan'], ['kutuphane', 'Unutulmuş Kütüphane', 'ote', 3, 4, 0, 0, 'alan'], ['yildizyagmuru', 'Yıldız Yağmuru', 'gok', 2, 3, 0, 0, 'alan'],
    ['parlakcila', 'Parlak Cila', 'bakir', 1, 1, 0, 4, 'esya'], ['altinmusluk', 'Altın Musluk', 'bakir', 2, 2, 1, 3, 'esya'], ['kartaltuyu', 'Kartal Tüyü', 'turk', 2, 2, 3, 1, 'esya'],
    // Kum: çöl seraplarının ve kum fırtınalarının hayalî canlıları
    ['kumcini', 'Kum Cini', 'kum', 1, 1, 1, 3, 'cevik'], ['kaktuskirpi', 'Kaktüs Kirpi', 'kum', 1, 2, 1, 4, 'diken'], ['serapbalik', 'Serap Balığı', 'kum', 1, 1, 2, 2, 'cek', 1], ['akrepsaat', 'Akrep Saat', 'kum', 1, 2, 1, 3, 'zehir', 1],
    ['tozhortum', 'Toz Hortumu', 'kum', 1, 2, 2, 3, 'av'], ['lambakus', 'Lamba Kuşu', 'kum', 1, 2, 1, 4, 'sifa', 1], ['hurmaent', 'Hurma Devi', 'kum', 1, 3, 2, 5, 'kalkan'], ['kumkurdu', 'Kum Kurdu', 'kum', 1, 1, 1, 1, 'kivilcim', 1],
    ['vaharuhu', 'Vaha Ruhu', 'kum', 2, 4, 3, 6, 'sifa', 2], ['halyilan', 'Halı Yılanı', 'kum', 2, 4, 4, 5, 'cevik'], ['kemikkus', 'Kemik Kuş', 'kum', 2, 3, 3, 3, 'sonnefes', 2], ['gunkerten', 'Güneş Kertenkelesi', 'kum', 2, 3, 3, 4, 'emici', 1],
    ['devebulut', 'Deve Bulutu', 'kum', 2, 4, 3, 6, 'diken'], ['kumbekci', 'Kum Saati Bekçisi', 'kum', 2, 3, 3, 4, 'cek', 1], ['altinakrep', 'Altın Akrep', 'kum', 2, 4, 3, 5, 'zehir', 2], ['kervangolem', 'Kervan Golemi', 'kum', 2, 4, 5, 4, 'delici'],
    ['kumbalina', 'Kum Balinası', 'kum', 3, 5, 4, 8, 'ofke'], ['serapsaray', 'Serap Sarayı', 'kum', 3, 5, 3, 7, 'kalkan'], ['vahaperi', 'Vaha Perisi', 'kum', 3, 4, 3, 7, 'bereket', 2], ['colejder', 'Çöl Ejderi', 'kum', 3, 6, 6, 8, 'kivilcim', 2],
    ['kumdev', 'Kum Fırtınası Devi', 'kum', 3, 5, 5, 7, 'cosku'], ['sfenks', 'Taş Sfenks', 'kum', 3, 6, 6, 9, 'dondur'], ['gunesgoz', 'Güneş Gözü', 'kum', 3, 6, 7, 7, 'emici', 2], ['colsultan', 'Çölün Sultanı', 'kum', 3, 6, 6, 8, 'ezici'],
    // Ateş: yanardağların ve ocakların hayalî canlıları
    ['korkedi', 'Kor Kedisi', 'ates', 1, 1, 1, 3, 'cevik'], ['kivilcimbocek', 'Kıvılcım Böceği', 'ates', 1, 1, 1, 1, 'kivilcim', 1], ['lavkaplumba', 'Lav Kaplumbağası', 'ates', 1, 2, 1, 4, 'kalkan'], ['dumanyilan', 'Duman Yılanı', 'ates', 1, 2, 1, 3, 'zehir', 1],
    ['magmabalik', 'Magma Balığı', 'ates', 1, 2, 2, 3, 'av'], ['atessemender', 'Ateş Semenderi', 'ates', 1, 2, 2, 2, 'ofke'], ['mangalcin', 'Mangal Cini', 'ates', 1, 2, 1, 3, 'bereket', 1], ['kulkuzgun', 'Kül Kuzgunu', 'ates', 1, 1, 2, 2, 'cek', 1],
    ['volkankurbaga', 'Volkan Kurbağası', 'ates', 2, 3, 3, 4, 'diken'], ['ocakbekci', 'Ocak Bekçisi', 'ates', 2, 4, 3, 6, 'kalkan'], ['koraslan', 'Kor Aslanı', 'ates', 2, 4, 4, 5, 'cevik'], ['alevcicek', 'Alev Çiçeği', 'ates', 2, 3, 2, 5, 'sifa', 2],
    ['komurgolem', 'Kömür Golemi', 'ates', 2, 4, 3, 6, 'ofke'], ['kizginboga', 'Kızgın Boğa', 'ates', 2, 4, 5, 4, 'delici'], ['demircidev', 'Demirci Devi', 'ates', 2, 4, 3, 6, 'cosku'], ['kulkralice', 'Kül Kraliçesi', 'ates', 2, 3, 3, 4, 'emici', 1],
    ['lavdev', 'Lav Devi', 'ates', 3, 5, 4, 8, 'diken'], ['korkus', 'Kor Kuşu', 'ates', 3, 5, 5, 6, 'sonnefes', 3], ['alevatli', 'Alev Atlı', 'ates', 3, 5, 5, 7, 'cevik'], ['lavejder', 'Lav Ejderi', 'ates', 3, 6, 6, 8, 'kivilcim', 2],
    ['yanardag', 'Uyanan Yanardağ', 'ates', 3, 6, 5, 9, 'ezici'], ['alevgolge', 'Alev Gölgesi', 'ates', 3, 5, 5, 6, 'zehir', 2], ['ocakana', 'Ocak Anası', 'ates', 3, 4, 3, 7, 'bereket', 2], ['atesefendi', 'Ateşin Efendisi', 'ates', 3, 6, 6, 8, 'emici', 2],
    // Şenlik: yalnızca bayram şenliklerinde, şenlik paketlerinden çıkan hayalî canlılar
    ['karperi', 'Kar Perisi', 'senlik', 1, 2, 1, 3, 'sifa', 1], ['camcin', 'Çam Cini', 'senlik', 2, 4, 3, 6, 'kalkan'], ['ayazcin', 'Ayaz Cini', 'senlik', 3, 6, 6, 8, 'dondur'],
    ['sekercin', 'Şeker Cini', 'senlik', 1, 1, 1, 2, 'bereket', 1], ['davulayi', 'Davulcu Ayı', 'senlik', 2, 4, 4, 5, 'cosku'], ['hilalkus', 'Hilal Kuşu', 'senlik', 3, 5, 5, 6, 'sonnefes', 3],
    ['kinakedi', 'Kına Kedisi', 'senlik', 1, 2, 2, 2, 'cevik'], ['lokumgolem', 'Lokum Golemi', 'senlik', 2, 4, 3, 6, 'kalkan'], ['altinkoc', 'Altın Boynuzlu Koç', 'senlik', 3, 6, 6, 7, 'delici'],
    ['atesatlayan', 'Ateş Atlayan', 'senlik', 1, 2, 2, 3, 'ofke'], ['bahargeyik', 'Bahar Geyiği', 'senlik', 2, 3, 2, 5, 'sifa', 2], ['demirdag', 'Demirdağ Kurdu', 'senlik', 3, 6, 6, 8, 'ezici'],
    ['baloncanavar', 'Balon Canavarı', 'senlik', 1, 1, 1, 2, 'kivilcim', 1], ['ucurtmaejder', 'Uçurtma Ejderi', 'senlik', 2, 3, 3, 4, 'av'], ['oyuncakdev', 'Oyuncak Dev', 'senlik', 3, 5, 5, 7, 'cosku'],
    ['ruzgarkosucu', 'Rüzgâr Koşucu', 'senlik', 1, 2, 2, 2, 'cevik'], ['mesalekus', 'Meşale Kuşu', 'senlik', 2, 4, 4, 4, 'kivilcim', 2], ['kanatlitay', 'Kanatlı Tay', 'senlik', 3, 5, 5, 6, 'cevik'],
    ['kalkankap', 'Kalkan Kaplumbağa', 'senlik', 1, 2, 1, 4, 'kalkan'], ['tuncboga', 'Tunç Boğa', 'senlik', 2, 4, 4, 5, 'ofke'], ['sancakkartal', 'Sancak Kartalı', 'senlik', 3, 6, 6, 7, 'delici'],
    ['feneralayi', 'Fener Böceği', 'senlik', 1, 1, 1, 2, 'cek', 1], ['fisekcin', 'Havai Fişek Cini', 'senlik', 2, 4, 4, 4, 'kivilcim', 2], ['safakanka', 'Şafak Ankası', 'senlik', 3, 6, 6, 8, 'sonnefes', 3],
    // Buz: kuzeyin donmuş diyarlarının hayalî canlıları
    ['karfare', 'Kar Faresi', 'buz', 1, 1, 1, 2, 'cevik'], ['buztirtil', 'Buz Tırtılı', 'buz', 1, 2, 1, 4, 'kalkan'], ['sarkitcin', 'Sarkıt Cini', 'buz', 1, 1, 1, 1, 'kivilcim', 1], ['ayazbaykus', 'Ayaz Baykuşu', 'buz', 1, 1, 1, 2, 'cek', 1],
    ['kiragikirpi', 'Kırağı Kirpisi', 'buz', 1, 2, 1, 3, 'diken'], ['donbocek', 'Don Böceği', 'buz', 1, 2, 1, 3, 'dondur'], ['buzbalik', 'Buz Balığı', 'buz', 1, 2, 2, 3, 'av'], ['kartopu', 'Kartopu Cini', 'buz', 1, 2, 2, 2, 'ofke'],
    ['buzulayi', 'Buzul Ayısı', 'buz', 2, 4, 3, 6, 'kalkan'], ['tipikurt', 'Tipi Kurdu', 'buz', 2, 4, 4, 5, 'cevik'], ['heykeltras', 'Buz Heykeltıraşı', 'buz', 2, 3, 3, 5, 'cosku'], ['ayaztilki', 'Ayaz Tilkisi', 'buz', 2, 3, 3, 4, 'emici', 1],
    ['kristalgeyik', 'Kristal Geyik', 'buz', 2, 3, 2, 5, 'sifa', 2], ['donsovalye', 'Donmuş Şövalye', 'buz', 2, 4, 5, 4, 'delici'], ['buzorumcek', 'Buz Örümceği', 'buz', 2, 3, 3, 4, 'dondur'], ['kargolem', 'Kar Golemi', 'buz', 2, 4, 3, 6, 'ofke'],
    ['buzuldev', 'Buzul Devi', 'buz', 3, 5, 4, 8, 'diken'], ['kuzeyisigi', 'Kuzey Işığı', 'buz', 3, 5, 5, 6, 'sonnefes', 3], ['ayazatli', 'Ayaz Atlısı', 'buz', 3, 5, 5, 7, 'cevik'], ['sarkitejder', 'Sarkıt Ejderi', 'buz', 3, 6, 6, 8, 'kivilcim', 2],
    ['donmusdag', 'Donmuş Dağ', 'buz', 3, 6, 5, 9, 'ezici'], ['tipiruhu', 'Tipi Ruhu', 'buz', 3, 5, 5, 6, 'zehir', 2], ['karanasi', 'Kar Anası', 'buz', 3, 4, 3, 7, 'bereket', 2], ['buzkralice', 'Buzun Kraliçesi', 'buz', 3, 6, 6, 8, 'emici', 2],
    // Demir: çarkların, buharın ve örsün hayalî canlıları
    ['civatabocek', 'Cıvata Böceği', 'demir', 1, 1, 1, 2, 'cevik'], ['yaysican', 'Yaylı Sıçan', 'demir', 1, 1, 1, 1, 'cek', 1], ['disliboc', 'Dişli Böcük', 'demir', 1, 2, 1, 4, 'kalkan'], ['pasfare', 'Pas Faresi', 'demir', 1, 2, 1, 3, 'zehir', 1],
    ['buharkus', 'Buhar Kuşu', 'demir', 1, 2, 2, 3, 'cek', 1], ['ocakgolem', 'Ocak Golemi', 'demir', 1, 2, 2, 3, 'diken'], ['tencerecin', 'Tencere Cini', 'demir', 1, 2, 1, 3, 'bereket', 1], ['zemberek', 'Zemberek', 'demir', 1, 1, 1, 1, 'kivilcim', 1],
    ['orsdev', 'Örs Devi', 'demir', 2, 4, 3, 6, 'kalkan'], ['buharejder', 'Buhar Yılanı', 'demir', 2, 4, 4, 5, 'cevik'], ['saatkurmaci', 'Saat Kurmacı', 'demir', 2, 3, 3, 5, 'cek', 2], ['paskurt', 'Pas Kurdu', 'demir', 2, 3, 3, 4, 'emici', 1],
    ['makinekaplan', 'Makine Kaplan', 'demir', 2, 4, 5, 4, 'delici'], ['mancinik', 'Mancınık', 'demir', 2, 3, 3, 4, 'kivilcim', 2], ['kazanana', 'Kazan Anası', 'demir', 2, 3, 2, 5, 'sifa', 2], ['demirkaplumba', 'Demir Kaplumbağa', 'demir', 2, 4, 3, 6, 'ofke'],
    ['buharkale', 'Buhar Kalesi', 'demir', 3, 5, 4, 8, 'diken'], ['celikkartal', 'Çelik Kartal', 'demir', 3, 5, 5, 6, 'sonnefes', 3], ['demirsovalye', 'Demir Şövalye', 'demir', 3, 5, 5, 7, 'cevik'], ['devcark', 'Dev Çark', 'demir', 3, 6, 5, 9, 'ezici'],
    ['buhartren', 'Buhar Treni', 'demir', 3, 6, 6, 7, 'delici'], ['otomaton', 'Otomaton', 'demir', 3, 5, 4, 7, 'cek', 2], ['demircibaba', 'Demirci Baba', 'demir', 3, 4, 3, 7, 'cosku'], ['demirhan', 'Demir Han', 'demir', 3, 6, 6, 8, 'emici', 2],
    // Rüya: uykunun ve düşlerin hayalî canlıları
    ['uykukedi', 'Uyku Kedisi', 'ruya', 1, 1, 1, 2, 'cevik'], ['yastikcin', 'Yastık Cini', 'ruya', 1, 2, 1, 4, 'kalkan'], ['dusbalon', 'Düş Balonu', 'ruya', 1, 1, 1, 1, 'kivilcim', 1], ['yildiztoz', 'Yıldız Tozu', 'ruya', 1, 1, 1, 2, 'cek', 1],
    ['horlayanayi', 'Horlayan Ayı', 'ruya', 1, 2, 2, 3, 'ofke'], ['gecelamba', 'Gece Lambası', 'ruya', 1, 2, 1, 3, 'sifa', 1], ['dusbocek', 'Düş Böceği', 'ruya', 1, 2, 1, 3, 'zehir', 1], ['sayankoyun', 'Sayılan Koyun', 'ruya', 1, 2, 1, 3, 'bereket', 1],
    ['kabusat', 'Kâbus Atı', 'ruya', 2, 4, 4, 5, 'cevik'], ['aynauyku', 'Uyku Aynası', 'ruya', 2, 3, 3, 5, 'cek', 2], ['uykuperisi', 'Uyku Perisi', 'ruya', 2, 3, 2, 5, 'sifa', 2], ['rengarenkbalik', 'Rengârenk Balık', 'ruya', 2, 3, 3, 4, 'av'],
    ['masalci', 'Masalcı Dede', 'ruya', 2, 4, 3, 6, 'cosku'], ['hayaletyorgan', 'Uçan Yorgan', 'ruya', 2, 4, 3, 6, 'kalkan'], ['saatsiz', 'Eriyen Saat', 'ruya', 2, 3, 3, 4, 'dondur'], ['zamansizcocuk', 'Zamansız Çocuk', 'ruya', 2, 4, 5, 4, 'delici'],
    ['dusdev', 'Düş Devi', 'ruya', 3, 5, 4, 8, 'diken'], ['kabuskral', 'Kâbusların Kralı', 'ruya', 3, 6, 6, 8, 'emici', 2], ['yildizkus', 'Yıldız Kuşu', 'ruya', 3, 5, 5, 6, 'sonnefes', 3], ['uykudevi', 'Uyku Devi', 'ruya', 3, 6, 5, 9, 'ezici'],
    ['aysen', 'Ayşen Hanım', 'ruya', 3, 5, 4, 7, 'cek', 2], ['dusdokumaci', 'Düş Dokumacısı', 'ruya', 3, 4, 3, 7, 'bereket', 2], ['gokkusagiyilan', 'Gökkuşağı Yılanı', 'ruya', 3, 5, 5, 6, 'zehir', 2], ['ruyakral', 'Rüyalar Kralı', 'ruya', 3, 6, 6, 8, 'kivilcim', 2],
    // Orman: yaşlı ağaçların ve mantarların hayalî canlıları
    ['mantarcik', 'Mantarcık', 'orman', 1, 1, 1, 2, 'cevik'], ['yaprakbocek', 'Yaprak Böceği', 'orman', 1, 2, 1, 4, 'kalkan'], ['sincapcin', 'Sincap Cini', 'orman', 1, 1, 1, 2, 'cek', 1], ['kurbagaprens', 'Kurbağa Prens', 'orman', 1, 2, 2, 3, 'av'],
    ['dikendiken', 'Dikendiken', 'orman', 1, 2, 2, 3, 'diken'], ['agackakan', 'Ağaçkakan', 'orman', 1, 1, 1, 1, 'kivilcim', 1], ['yosuntas', 'Yosunlu Taş', 'orman', 1, 2, 1, 4, 'ofke'], ['atesbocegi', 'Ateşböceği', 'orman', 1, 2, 1, 3, 'bereket', 1],
    ['yaslimese', 'Yaşlı Meşe', 'orman', 2, 4, 3, 7, 'kalkan'], ['geyikruhu', 'Geyik Ruhu', 'orman', 2, 3, 2, 5, 'sifa', 2], ['sarmasik', 'Sarmaşık', 'orman', 2, 3, 3, 4, 'zehir', 1], ['balayi', 'Bal Ayısı', 'orman', 2, 4, 4, 5, 'emici', 1],
    ['mantarkral', 'Mantar Kral', 'orman', 2, 4, 3, 6, 'cosku'], ['kokcin', 'Kök Cini', 'orman', 2, 3, 2, 5, 'cek', 2], ['cicekana', 'Çiçek Ana', 'orman', 2, 3, 2, 5, 'bereket', 2], ['kurtpatisi', 'Orman Kurdu', 'orman', 2, 4, 5, 4, 'delici'],
    ['ormanbekcisi', 'Orman Bekçisi', 'orman', 3, 5, 5, 7, 'cevik'], ['devagac', 'Dev Ağaç', 'orman', 3, 6, 5, 9, 'ezici'], ['ormanruhu', 'Orman Ruhu', 'orman', 3, 5, 4, 7, 'cek', 2], ['yesilejder', 'Yeşil Ejder', 'orman', 3, 6, 6, 8, 'kivilcim', 2],
    ['karaorman', 'Kara Orman', 'orman', 3, 5, 4, 8, 'diken'], ['yaprakfirtina', 'Yaprak Fırtınası', 'orman', 3, 5, 5, 6, 'sonnefes', 3], ['ormanana', 'Orman Ana', 'orman', 3, 4, 3, 7, 'sifa', 3], ['yesilhan', 'Yeşil Han', 'orman', 3, 6, 6, 8, 'emici', 2]
    , ...YENI20.flatMap(d => d.k.map(([id, ad, , nadir, bedel, guc, can, yet, n]) => [id, ad, d.soy, nadir, bedel, guc, can, yet || undefined, n]))
  ].map(([id, ad, soy, nadir, bedel, guc, can, yet, n]) => ({ id, ad, soy, nadir, bedel, guc, can, yet, n }));
  const KART = Object.fromEntries(K.map(k => [k.id, k]));
  const ALAN = { // saha kartı -> etkisi
    tipi: 'İki öncünün de gücü 1 azalır.', kizilay: 'İki öncünün de gücü 2 artar.', bayramyeri: 'Her tur başında, sırası gelen oyuncunun öncüsü 1 can kazanır.',
    kaplica: 'Her tur başında, sırası gelen oyuncu 1 kalp kazanır.', kapalicarsi: 'Sahibi her turunda 1 akçe fazla alır.', firtinatepe: 'Her tur başında yıldırım düşer: sırası gelen oyuncunun rakibinin öncüsü 1 hasar alır.',
    bilgekuyu: 'Sahibi her turunda 1 kart fazla çeker.', kutuphane: 'Konunca sahibi 2 kart çeker. Sonra her tur iki oyuncu da 1 kart fazla çeker.', yildizyagmuru: 'Konunca sahibi 2 kart çeker. Elinde 2 ya da daha az kart kalan oyuncu, her turunda 1 kart fazla çeker.'
  };
  const ESYA = { kurtpostu: ['asena', 'kurt'], altintac: ['evren'], devgurzu: ['tepegoz'], parlakcila: ['tepsi'], altinmusluk: ['semaver'], kartaltuyu: ['kartal'] }; // eşya -> takılabildiği kartlar
  const KISA = { uykukedi: 'Kedi', yastikcin: 'Yastık', dusbalon: 'Balon', yildiztoz: 'Toz', horlayanayi: 'Ayı', gecelamba: 'Lamba', dusbocek: 'Böcek', sayankoyun: 'Koyun', kabusat: 'Kâbus Atı', aynauyku: 'Ayna', uykuperisi: 'Peri', rengarenkbalik: 'Balık', masalci: 'Masalcı', hayaletyorgan: 'Yorgan', saatsiz: 'Saat', zamansizcocuk: 'Çocuk', dusdev: 'Düş Devi', kabuskral: 'Kâbus Kralı', yildizkus: 'Yıldız Kuşu', uykudevi: 'Uyku Devi', aysen: 'Ayşen', dusdokumaci: 'Dokumacı', gokkusagiyilan: 'Gökkuşağı', ruyakral: 'Rüya Kralı', mantarcik: 'Mantarcık', yaprakbocek: 'Böcek', sincapcin: 'Sincap', kurbagaprens: 'Prens', dikendiken: 'Diken', agackakan: 'Ağaçkakan', yosuntas: 'Taş', atesbocegi: 'Ateşböceği', yaslimese: 'Meşe', geyikruhu: 'Geyik', sarmasik: 'Sarmaşık', balayi: 'Bal Ayısı', mantarkral: 'M. Kral', kokcin: 'Kök', cicekana: 'Çiçek', kurtpatisi: 'Kurt', ormanbekcisi: 'Bekçi', devagac: 'Dev Ağaç', ormanruhu: 'Orman Ruhu', yesilejder: 'Y. Ejder', karaorman: 'Kara Orman', yaprakfirtina: 'Fırtına', ormanana: 'Orman Ana', yesilhan: 'Yeşil Han', civatabocek: 'Cıvata', yaysican: 'Sıçan', disliboc: 'Böcük', pasfare: 'Fare', buharkus: 'Kuş', ocakgolem: 'Golem', tencerecin: 'Tencere', zemberek: 'Zemberek', orsdev: 'Örs', buharejder: 'Yılan', saatkurmaci: 'Saatçi', paskurt: 'Kurt', makinekaplan: 'Kaplan', mancinik: 'Mancınık', kazanana: 'Kazan', demirkaplumba: 'Kaplumbağa', buharkale: 'Kale', celikkartal: 'Kartal', demirsovalye: 'Şövalye', devcark: 'Çark', buhartren: 'Tren', otomaton: 'Otomaton', demircibaba: 'Baba', demirhan: 'Han', tipi: 'Tipi', kizilay: 'Kızıl Ay', bayramyeri: 'Bayram', kaplica: 'Kaplıca', kapalicarsi: 'Çarşı', firtinatepe: 'Fırtına', bilgekuyu: 'Kuyu', kutuphane: 'Kütüphane', yildizyagmuru: 'Y. Yağmuru', karfare: 'Fare', buztirtil: 'Tırtıl', sarkitcin: 'Sarkıt', ayazbaykus: 'Baykuş', kiragikirpi: 'Kirpi', donbocek: 'Böcek', buzbalik: 'Balık', kartopu: 'Kartopu', buzulayi: 'Ayı', tipikurt: 'Tipi', heykeltras: 'Heykelci', ayaztilki: 'Tilki', kristalgeyik: 'Geyik', donsovalye: 'Şövalye', buzorumcek: 'Örümcek', kargolem: 'Golem', buzuldev: 'Buzul', kuzeyisigi: 'Işık', ayazatli: 'Atlı', sarkitejder: 'S. Ejder', donmusdag: 'Dağ', tipiruhu: 'Ruh', karanasi: 'Kar Anası', buzkralice: 'Kraliçe', ozan: 'Ozan', huysuz: 'Huysuz', falci: 'Falcı', kuzgun: 'Kuzgun', sonsuzel: 'Eldiven', kurtpostu: 'Post', altintac: 'Taç', devgurzu: 'Gürz', parlakcila: 'Cila', altinmusluk: 'Musluk', kartaltuyu: 'Tüy', karperi: 'Kar Perisi', camcin: 'Çam Cini', ayazcin: 'Ayaz Cini', sekercin: 'Şeker', davulayi: 'Davulcu', hilalkus: 'Hilal', kinakedi: 'Kına', lokumgolem: 'Lokum', altinkoc: 'Koç', atesatlayan: 'Atlayan', bahargeyik: 'Geyik', demirdag: 'Demirdağ', baloncanavar: 'Balon', ucurtmaejder: 'Uçurtma', oyuncakdev: 'Oyuncak', ruzgarkosucu: 'Koşucu', mesalekus: 'Meşale', kanatlitay: 'Tay', kalkankap: 'Kalkan', tuncboga: 'Tunç', sancakkartal: 'Sancak', feneralayi: 'Fener', fisekcin: 'Fişek', safakanka: 'Anka', korkedi: 'Kor Kedi', kivilcimbocek: 'Kıvılcım', lavkaplumba: 'Kaplumbağa', dumanyilan: 'Duman', magmabalik: 'Magma', atessemender: 'Semender', mangalcin: 'Mangal', kulkuzgun: 'Kuzgun', volkankurbaga: 'Kurbağa', ocakbekci: 'Bekçi', koraslan: 'Aslan', alevcicek: 'Çiçek', komurgolem: 'Kömür', kizginboga: 'Boğa', demircidev: 'Demirci', kulkralice: 'Kraliçe', lavdev: 'Lav Devi', korkus: 'Kor Kuşu', alevatli: 'Atlı', lavejder: 'L. Ejder', yanardag: 'Yanardağ', alevgolge: 'Gölge', ocakana: 'Ana', atesefendi: 'Efendi', kumcini: 'Cin', kaktuskirpi: 'Kirpi', serapbalik: 'Serap', akrepsaat: 'Akrep', tozhortum: 'Hortum', lambakus: 'Lamba', hurmaent: 'Hurma', kumkurdu: 'Kurt', vaharuhu: 'Vaha', halyilan: 'Halı', kemikkus: 'Kemik', gunkerten: 'Kertenkele', devebulut: 'Deve', kumsaati: 'Kum Saati', altinakrep: 'A. Akrep', kervangolem: 'Kervan', kumbalina: 'Balina', serapsaray: 'Saray', vahaperi: 'Peri', colejder: 'Ç. Ejder', kumdev: 'Kum Devi', sfenks: 'Sfenks', gunesgoz: 'Güneş', colsultan: 'Sultan', baykare: 'Bay Kare', ruzgarcin: 'Rüzgâr', bulutkuzu: 'Kuzu', simsektilki: 'Tilki', gunesarisi: 'Arı', yagmurruhu: 'Yağmur', ucurtma: 'Uçurtma', karcicek: 'Kar', ruzgargulu: 'Gül', kanatlifener: 'Kanatlı', yildizkedi: 'Kedi', firtinaati: 'Fırtına Atı', tankusu: 'Tan', gokkusagi: 'Gökkuşağı', aytavsani: 'Tavşan', dolugolem: 'Dolu', yildirimkus: 'Yıldırım', gokkale: 'Kale', ruzgarejder: 'R. Ejder', safakperi: 'Peri', firtinadev: 'Fırtına', gunessaati: 'Güneş', gokkapi: 'Kapı', kuyruklu: 'Kuyruklu', firtinaefendi: 'Efendi', kabarcik: 'Kabarcık', fenerkuyruk: 'Fener', incigoz: 'İnci', murekkep: 'Mürekkep', capayengec: 'Yengeç', dalgatay: 'Tay', tuzkurdu: 'Tuz Kurdu', mercankale: 'Mercan', batikcan: 'Batık Çan', kopukruhu: 'Köpük', kilcikat: 'Kılçık', girdap: 'Girdap', yosunnine: 'Nine', kaptan: 'Kaptan', zipkin: 'Zıpkın', hazine: 'Hazine', denizcadisi: 'Cadı', kabukdev: 'Kabuk', incikralice: 'Kraliçe', ucurum: 'Uçurum', mercanejder: 'M. Ejder', gemiyiyen: 'Gemi Yiyen', karagirdap: 'Kara Girdap', derinana: 'Ana', dusbocek: 'Böcek', mumcin: 'Mum Cini', fanus: 'Fanus', saatkurdu: 'Saat Kurdu', anahtar: 'Anahtar', yuzgec: 'Yüzgeç', sisyiyen: 'Sis Yiyen', dikenkabuk: 'Kabuk', aynacin: 'Ayna Cini', tasgozcu: 'Gözcü', kabus: 'Kâbus', sisatli: 'Sis Atı', gozagac: 'Göz Ağacı', golgeatli: 'Gölge Atlı', yildizyilan: 'Yılan', ucanada: 'Ada', dusdokuyan: 'Dokuyan', gokbalina: 'Balina', billurboynuz: 'Boynuz', aybekci: 'Bekçi', bulutdev: 'Bulut', zamanyiyen: 'Zaman', isikyutan: 'Yutan', sonsuz: 'Kara Güneş', ok: 'Ok', bork: 'Börk', kopuz: 'Kopuz', kilic: 'Kılıç', akalkan: 'Kalkan', yay: 'Yay', deve: 'Deve', kartal: 'Kartal', yeniceri: 'Yeniçeri', yazit: 'Yazıt', tulpar: 'Tulpar', otag: 'Otağ', kos: 'Kös', asena: 'Asena', dedekorkut: 'Korkut', alp: 'Alp', umay: 'Umay', migfer: 'Miğfer', mizrak: 'Mızrak', pusula: 'Pusula', davul: 'Davul', top: 'Top', boga: 'Boğa', kelebek: 'Kelebek', kristal: 'Küre', hancer: 'Hançer', medusa: 'Medusa', yildiz: 'Yıldız', kurt: 'Kurt', maske: 'Maske', kukla: 'Kukla', orumcek: 'Örümcek', yarasa: 'Yarasa', sancak: 'Sancak', cellat: 'Cellat', mantar: 'Mantar', akrep: 'Akrep', totem: 'Totem', kaplumbaga: 'Tosbağa', mumya: 'Mumya', ejder: 'Ejder', evren: 'Evren', simurg: 'Simurg', erlik: 'Erlik Han', sahmeran: 'Şahmeran', tepegoz: 'Tepegöz', cingirak: 'Çan', tava: 'Balta', kazan: 'Kazan', gozluk: 'Mercek', kumbekci: 'Bekçi', kavanoz: 'Kavanoz', eldiven: 'Pençe', semsiye: 'Şemsiye', perde: 'Perde', tugla: 'Golem', kumbara: 'Sandık', heykel: 'Muhafız', cezve: 'Cezve', tepsi: 'Tepsi', havan: 'Havan', ibrik: 'İbrik', mangal: 'Mangal', semaver: 'Semaver', boncuk: 'Göz', bardak: 'Kadeh', sise: 'Şişe', ayna: 'Ayna', fener: 'Fener', avize: 'Avize', makara: 'Makara', yumak: 'Yumak', corap: 'Heybe', kilim: 'Kilim', yastik: 'Kaftan', hali: 'Halı', saksi: 'Sarmaşık', testi: 'Testi', kiremit: 'Kiremit', cini: 'Anka', kup: 'Küp', firin: 'Fırın' };
  YENI20.forEach(d => d.k.forEach(k => { KISA[k[0]] = k[2]; }));
  const adi = (id, sv = 1) => sv > 1 ? (sv > 2 ? 'Mega ' : 'Dev ') + KISA[id] : KART[id].ad;
  // Kademe arttıkça yaratık büyür; Dev'in ardında tılsım halkası, Mega'nın ardında alevden bir güneş yanar. Resimler resim-uret/ ile hazırlanır.
  const resim = (id, sv = 1, iri) => `<span class="cz c${sv}" aria-hidden="true">${sv > 1 ? `<img class="aura" src="r-a-${sv}.webp" alt="">` : ''}<img src="r-${iri ? 'b' : 'k'}-${id}.webp" alt="" decoding="sync"></span>`;
  const yazi = k => k.yet === 'alan' ? `Saha kartı: masanın neresine bırakırsan bırak bütün masayı etkiler, yeni bir saha kartı gelene kadar kalır. ${ALAN[k.id]}` : k.yet === 'esya' ? `Eşya: yalnız masadaki ${ESYA[k.id].map(h => KART[h].ad).join(' ya da ')} üstüne bırakılır. Ona kalıcı olarak +${k.guc} güç, +${k.can} can verir.` : k.yet ? YETENEK[k.yet](k.n) : 'Özel yeteneği yok, sağlam dövüşür.';
  const cift = s => s.split(' ').flatMap(x => [x, x]), uc = s => s.split(' ').flatMap(x => [x, x, x]);
  const BASLANGIC = uc('yumak cezve havan corap');
  const RAKIP = [
    { ad: 'Çırak Nuri', not: 'İplik büyüsünde acemi.', zeka: 0, odul: 80, soy: 'iplik', deste: uc('makara saksi').concat(cift('yumak corap tepsi')) },
    { ad: 'Kalfa Selvi', not: 'Cam kâhini. Dikenleri can yakar.', zeka: 1, odul: 110, soy: 'cam', deste: uc('boncuk ayna kiremit').concat(['bardak', 'fener', 'cini']) },
    { ad: 'Usta Zarife', not: 'Bakır hükümdarı. Hızla Mega yapar.', zeka: 1, odul: 150, soy: 'bakir', deste: uc('cezve ibrik havan tepsi') },
    { ad: 'Alp Börte', not: 'Bozkır beyi. Akıncılarıyla bastırır.', zeka: 1, odul: 130, soy: 'turk', deste: uc('bork kilic akalkan').concat(['yay', 'kartal', 'deve']) }
  ];
  // Hazır desteler: seçince eksik kartları hediye gelir.
  const HAZIR = { turk: { ad: 'Türk Destesi', not: 'Börk, kılıç, yay ve kalkan; başlarında Yeniçeri ile Gök Kartalı.', deste: uc('bork kilic yay').concat(cift('akalkan'), ['yeniceri', 'kartal']) }, ilk: { ad: 'Başlangıç Destesi', not: 'Yumak, cezve, havan ve heybe.', deste: BASLANGIC } };
  // 20 usta destesi: her soyun sık kartlarından ikişer, iki enderinden ikişer ve bir nadidesi. Ustanın kendi destesinde üç nadide birden vardır.
  const USTA = YENI20.map(d => { const n = x => d.k.filter(k => k[3] === x).map(k => k[0]), a = n(1), b = n(2), c = n(3); HAZIR[d.soy] = { ad: d.ad + ' Destesi', not: d.not, soy: d.soy, on: c[0], deste: cift(a.slice(0, 4).join(' ')).concat(cift(b.slice(0, 2).join(' ')), [c[0]]) }; return { soy: d.soy, ad: d.usta, not: d.not, on: c[2], uc: c, deste: d.soy === 'satranc' ? uc(a.slice(1, 3).concat(a[4]).join(' ')).concat(cift(b[3]), [c[0], c[1], c[2]]) : cift(a.slice(1, 4).join(' ')).concat(cift(b.slice(1, 4).join(' ')), c) }; });
  const KAT = 'kagit kitap ezgi bocek sovalye sirk bostan boya uzay saat kemik bataklik masal mucevher golge korsan robot dino mutfak satranc'.split(' '); USTA.sort((x, y) => KAT.indexOf(x.soy) - KAT.indexOf(y.soy)); // kulenin katları kolaydan zora
  const kapak = soy => { const u = USTA.find(x => x.soy === soy); return u ? u.on : (K.filter(k => k.soy === soy && k.nadir < 4 && k.yet !== 'alan' && k.yet !== 'esya').sort((a, b) => b.nadir - a.nadir || b.bedel - a.bedel || b.guc - a.guc)[0] || { id: 'semaver' }).id; }; // soyu en iyi anlatan kart: paket ön yüzü
  const kopya = id => KART[id].nadir > 3 ? 1 : 3; // destede en çok kaç tane olabilir
  const api = { kopya, adi, resim, SOY, KARTLAR: K, KART, ESYA, ALAN, BASLANGIC, HAZIR, USTA, kapak, RAKIP, yazi };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(g, api);
})(this);

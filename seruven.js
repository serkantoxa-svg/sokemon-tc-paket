// Serüven (hikâye modu): iki kitap, her bölümde konuşmalar ve bir düello. Metinlerde {ad} oyuncunun takma adıdır.
// Konuşma: [kim, söz]. 's' oyuncunun kendisi, 'a' anlatıcıdır; diğerleri KISI içindedir (ad, portre kartı).
(function (g) {
  const uc = s => s.split(' ').flatMap(x => [x, x, x]), cift = s => s.split(' ').flatMap(x => [x, x]);
  const KISI = {
    bk: ['Bay Kare', 'baykare'], dh: ['Demir Han', 'demirhan'], sk: ['Saat Kurmacı', 'saatkurmaci'], ot: ['Otomaton', 'otomaton'], db: ['Demirci Baba', 'demircibaba'],
    r: ['Rüstem Usta', 'fener'], n: ['Çırak Nuri', 'makara'], se: ['Kalfa Selvi', 'ayna'], z: ['Usta Zarife', 'semaver'], o: ['Örümcek Ana', 'orumcek'],
    m: ['Taş Muhafız', 'heykel'], b: ['Alp Börte', 'asena'], dk: ['Dede Korkut', 'dedekorkut'], ac: ['Ayna Cini', 'aynacin'], ga: ['Gölge Atlı', 'golgeatli'],
    ni: ['Nilüfer', 'dusdokuyan'], kb: ['Kâbus', 'kabus'], yy: ['Yıldız Yılanı', 'yildizyilan'], bd: ['Bulut Devi', 'bulutdev'], bb: ['Billur Boynuz', 'billurboynuz'],
    zy: ['Zaman Yiyen', 'zamanyiyen'], ab: ['Ay Bekçisi', 'aybekci'], iy: ['Işık Yutan', 'isikyutan'], kg: ['Kara Güneş', 'sonsuz'],
    kp: ['Hayalet Kaptan', 'kaptan'], yn: ['Yosun Nine', 'yosunnine'], dc: ['Deniz Cadısı', 'denizcadisi'], ik: ['İnci Kraliçe', 'incikralice'], ub: ['Uçurum Bekçisi', 'ucurum'],
    gy: ['Gemi Yiyen', 'gemiyiyen'], da: ['Derinlerin Anası', 'derinana'], kc: ['Kabarcık Cini', 'kabarcik']
  };
  const KITAP = [
    { ad: 'Birinci Kitap: Yeryüzü', not: 'Gökte mor bir yarık açıldı. Yadigârlardaki cinler huzursuz, Öte’nin yaratıkları dünyaya sızıyor.' },
    { ad: 'İkinci Kitap: Öte Âlem', not: 'Aynaların ardındaki düşler diyarı. Gökyüzü ayağının altında, Kara Güneş ise tahtında.' },
    { ad: 'Üçüncü Kitap: Derin Deniz', not: 'Pusula aşağıyı gösteriyor. Deniz çekildi, batık bir şehir yükseldi ve dipte çok yaşlı bir şey uyanıyor.' },
    { ad: 'Dördüncü Kitap: Bay Kare’nin Dosyası', not: 'Melon şapkalı bir beyefendi kasabaya geldi. Sonsuzluk Eldiveni çalınmış ve izler buhar kokan bir kaleye çıkıyor.' }
  ];
  const B = (k, bolge, ad, soz, rakip, odul, son) => ({ k, bolge, ad, soz, rakip, odul, son });
  const R = (ad, r, zeka, deste) => ({ ad, r, zeka, deste });
  const BOLUM = [
    // ---------- Birinci Kitap: Yeryüzü ----------
    B(0, 'Kasaba Meydanı', 'Ninemin Yumağı', [
      ['r', 'Uyan {ad}! Dün gece gökyüzünde mor bir yarık açıldı. Kasabadaki bütün yadigârlar titriyor.'],
      ['s', 'Yarık mı? Gökyüzü nasıl yarılır, Rüstem Usta?'],
      ['r', 'Bilmiyorum. Ama ninenin Kızıl Yumağı artık senin. İçindeki cini konuşturmayı öğrenmelisin.'],
      ['n', 'Usta seni mi seçti? Hah! Önce beni yenmen lazım, acemi.']
    ], R('Çırak Nuri', 'makara', 0, uc('makara saksi').concat(cift('yumak corap tepsi'))), { kart: 'dusbocek', para: 50 },
      'Nuri’nin makarası yere düşerken içinden mor bir böcek fırlayıp avucuna kondu. Bu böcek bu dünyadan değildi.'),
    B(0, 'Kasaba Meydanı', 'Kuyudaki Mor Alev', [
      ['n', 'Dün geceden beri kuyudan mor bir ışık yükseliyor. Kimse yaklaşamıyor.'],
      ['r', 'Böceğin titriyor, {ad}. O ışık yarıktan düşmüş bir şey. Yakından bak ama dikkatli ol.'],
      ['s', 'Kuyunun dibinde bir mum yanıyor... Gözleri var!']
    ], R('Kuyudaki Mum Cini', 'mumcin', 0, uc('mumcin dusbocek').concat(cift('cezve saksi makara'))), { kart: 'mumcin', para: 50 },
      'Mum Cini sakinleşip fitilini sana uzattı. “Ötede her şey karardı,” diye fısıldadı. “Kara Güneş doğuyor.”'),
    B(0, 'Kasaba Meydanı', 'Rüstem’in Sırrı', [
      ['r', 'Kara Güneş... O adı yüz yıldır duymamıştım. Öte Âlem, aynaların ardındaki düşler diyarıdır.'],
      ['r', 'Bir zamanlar iki âlemin arasında Kayıp Pusula dururdu. Pusula kaybolunca kapılar da kapandı.'],
      ['s', 'Kapılar şimdi açılıyorsa, biri pusulayı bulmuş olmalı.'],
      ['r', 'Akıllısın. Ama yola çıkmadan önce benimle bir düello yap. Hazır mısın, göreyim.']
    ], R('Rüstem Usta', 'fener', 1, uc('fener kiremit').concat(cift('corap bardak tepsi'))), { kart: 'fanus', para: 80 },
      'Rüstem Usta sana eski bir fanus verdi. İçinde soluk bir ruh uyukluyordu. “Yolda sana ışık olur,” dedi.'),
    B(0, 'Bakır Çarşısı', 'Çarşıda Kargaşa', [
      ['z', 'Çarşımda saatler geri dönüyor, kazanlar kendi kendine kaynıyor! Bu senin işin mi, yabancı?'],
      ['s', 'Hayır! Yarıktan sızan yaratıkların peşindeyim.'],
      ['z', 'Öyleyse çarşının bakır ruhlarına karşı kendini kanıtla.']
    ], R('Usta Zarife', 'semaver', 0, uc('cezve havan').concat(cift('ibrik tepsi'), ['tava', 'cingirak'])), { kart: 'saatkurdu', para: 80 },
      'Zarife tezgâhın altından tıkırdayan bir şey çıkardı: dişlilerden yapılmış bir kurt. “Bunu dün buldum. Senin olsun.”'),
    B(0, 'Bakır Çarşısı', 'Saat Kurtları', [
      ['z', 'Saat Kurtları çarşının bütün saatlerini kemiriyor. Zaman burada artık düz akmıyor.'],
      ['s', 'Saat Kurdum bir yolu gösteriyor... Cam Kuleleri’ne doğru!'],
      ['z', 'Önce şu sürüyü dağıt, yoksa yarın sabah hiç gelmeyecek.']
    ], R('Saat Kurdu Sürüsü', 'saatkurdu', 0, uc('saatkurdu mumcin').concat(cift('cezve havan ibrik'))), { kart: 'anahtar', para: 70 },
      'Sürünün dağıldığı yerde parlayan bir anahtar buldun. Halkasında bir göz kırpıyordu.'),
    B(0, 'Cam Kuleleri', 'Selvi’nin Kehaneti', [
      ['se', 'Seni bekliyordum, {ad}. Kürelerim üç gündür aynı şeyi gösteriyor: mor bir yarık ve kara bir güneş.'],
      ['s', 'Kara Güneş. Herkes ondan söz ediyor ama kimse ne olduğunu bilmiyor.'],
      ['se', 'Ben biliyorum: düşleri yutar. Ama geleceği bana sorma. Önce beni yen.']
    ], R('Kalfa Selvi', 'ayna', 1, uc('boncuk ayna kiremit').concat(['bardak', 'fener', 'cini'])), { kart: 'aynacin', para: 90 },
      'Selvi’nin aynalarından biri çatladı ve içinden iki yüzlü bir cin çıktı. “Ötede beni bekleyenler var,” dedi.'),
    B(0, 'Cam Kuleleri', 'Kırık Aynalar', [
      ['se', 'Aynalar kırılmaya başladı! Kulelerdeki bütün aynalar kırılırsa iki âlem birbirine karışır.'],
      ['s', 'Ne yapmalıyım?'],
      ['se', 'Aynanın içindeki yansımanı yen. O, senin bütün kartlarınla dövüşür.']
    ], R('Senin Yansıman', 'aynacin', 1, 'yansima'), { kart: 'yuzgec', para: 90 },
      'Son yansıma kırılırken camın ardından yıldız yüzgeçli bir balık süzüldü. Havada, sanki suda yüzer gibi.'),
    B(0, 'Kızıl Orman', 'İpliklerin Ormanı', [
      ['o', 'Kızıl Orman’a hoş geldin, yolcu. Burada her ağaç bir iplikle bağlıdır. Ve iplikler son günlerde kopuyor.'],
      ['s', 'Yarıktan gelen yaratıklar yüzünden mi?'],
      ['o', 'Ormanın ortasında bir Göz Ağacı büyüdü. Dallarında meyve yerine gözler var. Bize bakıyor. Gücünü göster, yolu açayım.']
    ], R('Örümcek Ana', 'orumcek', 0, cift('orumcek').concat(uc('makara kukla'), cift('yumak maske corap'))), { kart: 'sisyiyen', para: 90 },
      'Örümcek Ana bir ağ ördü. Ağın ortasında bir Sis Yiyen uyuyordu. “Onu yanına al. Sis sana dokunamaz.”'),
    B(0, 'Kızıl Orman', 'Göz Ağacı', [
      ['s', 'İşte Göz Ağacı... Bütün gözleri bana dönüyor.'],
      ['o', 'Ağaç bir kapı bekçisi. Arkasındaki yol doğruca Öte’ye iner. Ama kökleri ormanı zehirliyor.'],
      ['s', 'Onu yok etmeyeceğim. Sadece uyutacağım.']
    ], R('Göz Ağacı', 'gozagac', 1, uc('gozagac dikenkabuk sisyiyen').concat(cift('orumcek dusbocek'))), { kart: 'gozagac', para: 100 },
      'Ağaç bütün gözlerini yumdu. Yalnızca biri açık kaldı ve sana bir tohum düşürdü.'),
    B(0, 'Toprak Dağı', 'Dağın Sesi', [
      ['m', 'Dur, yolcu. Dağın içinde bir şey uyanıyor. Taşlar yüz yıldır bu kadar konuşmamıştı.'],
      ['s', 'Ne diyorlar?'],
      ['m', 'Gökte bir ada uçuyor, diyorlar. Adanın bir gözü var ve o göz pusulayı arıyor. Geçmek istiyorsan önce beni yen.']
    ], R('Taş Muhafız', 'heykel', 0, uc('saksi testi tugla').concat(cift('mantar totem'))), { kart: 'tasgozcu', para: 100 },
      'Muhafız diz çöktü. Arkasındaki kayadan tek gözlü bir taş baş yükselip sana eğildi.'),
    B(0, 'Toprak Dağı', 'Uçan Ada', [
      ['s', 'İşte ada! Dağın tepesinde, bulutların arasında süzülüyor.'],
      ['m', 'Adanın kökleri dağa dolanmış. Bir ucu Öte’de, bir ucu bizde. Kayıp Pusula orada olabilir.'],
      ['s', 'Adada biri var... Elinde pusula!'],
      ['ac', 'Geç kaldın, tılsımcı. Pusula artık Kara Güneş’in. Ama sana bir armağanım var: yansımalarım!']
    ], R('Ayna Cini', 'aynacin', 1, uc('aynacin sisyiyen ucanada').concat(cift('ayna kristal'))), { kart: 'ucanada', para: 110 },
      'Ayna Cini bir aynaya dalıp kayboldu, pusula da onunla gitti. Ada ise yavaşça önüne indi: artık senindi.'),
    B(0, 'Bozkır', 'Börte’nin Obası', [
      ['b', 'Bozkıra yabancı geldi! Atlarımız üç gecedir sisten korkuyor. Sisin içinde başsız bir atlı dolaşıyor.'],
      ['s', 'Gölge Atlı... O da Öte’den gelmiş olmalı.'],
      ['b', 'Obada misafir önce hünerini gösterir. Gel, akıncılarımla çarpış!']
    ], R('Alp Börte', 'asena', 1, uc('bork kilic akalkan').concat(['yay', 'kartal', 'deve'])), { kart: 'sisatli', para: 110 },
      'Börte sana sisten doğmuş bir at hediye etti. “Onu ehlileştiremedik,” dedi gülerek. “Ama sana bakışı başka.”'),
    B(0, 'Bozkır', 'Dede Korkut’un Kopuzu', [
      ['dk', 'Gel otur, evlat. Kopuzum dün gece kendi kendine çaldı. Söylediği ezgi bir kapıyı anlatıyordu.'],
      ['dk', 'Ayna Gölü’nde, ay suya düştüğünde Öte’nin kapısı aralanır. Ama kapıyı Gölge Atlı bekler.'],
      ['s', 'Öyleyse Gölge Atlı ile ben yüzleşeceğim.'],
      ['dk', 'Önce yüreğini sınayayım. Ozanın sözü kılıçtan keskindir!']
    ], R('Dede Korkut', 'dedekorkut', 1, uc('kopuz yazit otag').concat(cift('kos yeniceri'))), { kart: 'dikenkabuk', para: 120 },
      'Dede Korkut kopuzunun bir telini koparıp sana verdi. “Öte’de yolunu kaybedersen bu teli çek. Ezgi seni geri getirir.”'),
    B(0, 'Ayna Gölü', 'Gölge Atlı', [
      ['s', 'Ay suya düştü... Göl bir ayna gibi parlıyor.'],
      ['a', 'Gölün üstünde başı olmayan bir atlı belirdi. Boynundan mor bir alev yükseliyordu.'],
      ['ga', 'Kapıdan yalnızca kendi düşlerini yenebilen geçer.']
    ], R('Gölge Atlı', 'golgeatli', 1, uc('golgeatli sisatli kabus').concat(cift('mumcin yuzgec'))), { kart: 'golgeatli', para: 150 },
      'Atlı başsız boynunu eğip kenara çekildi. Gölün yüzü açıldı. Ayakların suya değmeden aynanın ardına adım attın.'),
    // ---------- İkinci Kitap: Öte Âlem ----------
    B(1, 'Sis Kıyısı', 'Ters Gökyüzü', [
      ['a', 'Öte Âlem’de gökyüzü ayaklarının altındaydı. Yıldızlar çimen gibi parlıyor, deniz başının üstünde dalgalanıyordu.'],
      ['s', 'Rüstem Usta... burada her şey tersine.'],
      ['ni', 'Tersine değil, yolcu. Burada her şey düştüğü gibidir. Ben Nilüfer, düşleri dokurum.'],
      ['ni', 'Kara Güneş doğduğundan beri iplerim kopuyor ve kıyıdaki Sis Yiyenler deliye döndü. Bana yardım et.']
    ], R('Kıyı Sisi', 'sisyiyen', 0, uc('dusbocek mumcin').concat(cift('sisyiyen yuzgec fanus'))), { kart: 'dusdokuyan', para: 120 },
      'Nilüfer ipliklerinden birini bileğine bağladı. “Artık iplerimiz bir. Ben dokurum, sen dövüşürsün.”'),
    B(1, 'Sis Kıyısı', 'Gök Balinası', [
      ['ni', 'Bak! Gök Balinası sisin içinden geçiyor. Sırtında Kara Güneş’in gözcüleri var.'],
      ['s', 'Balinayı kurtarırsak bizi Göz Ormanı’na taşır mı?'],
      ['ni', 'Taşır. Ama önce gözcüleri sırtından indirmeliyiz.']
    ], R('Balina Gözcüleri', 'tasgozcu', 1, uc('tasgozcu anahtar saatkurdu').concat(cift('dusbocek fanus'))), { kart: 'gokbalina', para: 120 },
      'Balina şükranla şarkı söyledi. Sesi o kadar derindi ki yıldızlar titredi. Sırtına bindin.'),
    B(1, 'Göz Ormanı', 'Kâbusların Yuvası', [
      ['a', 'Balina seni gözlerle dolu bir ormana bıraktı. Her dalda binlerce göz kırpışıyordu.'],
      ['ni', 'Burası Kâbusların yuvası. Uykusuz kalan düşler burada kâbusa döner.'],
      ['kb', 'Gel, tılsımcı. Senin de korkuların var. Bakalım hangisi bana yetecek.']
    ], R('Kâbus', 'kabus', 1, uc('kabus mumcin sisyiyen').concat(cift('gozagac aynacin'))), { kart: 'kabus', para: 130 },
      'Kâbus dağıldığında geride titreyen küçük bir gölge kaldı. Korkmuştu. Onu da yanına aldın.'),
    B(1, 'Göz Ormanı', 'Yıldız Yılanı', [
      ['ni', 'Ormanın kalbinde Yıldız Yılanı yaşar. Bütün yolları bilir ama kimseye söylemez.'],
      ['yy', 'Saat Kulesi’ne giden yolu mu soruyorsun? Bedeli var: zehrime dayanman gerek.'],
      ['s', 'Dayanırım.']
    ], R('Yıldız Yılanı', 'yildizyilan', 1, uc('yildizyilan gozagac dikenkabuk').concat(cift('kabus fanus'))), { kart: 'yildizyilan', para: 130 },
      'Yılan pullarındaki yıldızları dizip sana bir harita çizdi. Haritanın sonunda dönen bir kule vardı.'),
    B(1, 'Yüzen Adalar', 'Bulutların Üstü', [
      ['a', 'Harita seni gökte yüzen adalara götürdü. Adalar zincirlerle birbirine bağlıydı ve zincirler gıcırdıyordu.'],
      ['bd', 'KİM GELDİ? Kara Güneş adalarımı kararttı, şimdi bir de sen mi?'],
      ['s', 'Ben Kara Güneş’i durdurmaya geldim!'],
      ['bd', 'Sözle olmaz. Gök gürültüme dayanabilirsen inanırım.']
    ], R('Bulut Devi', 'bulutdev', 1, uc('yuzgec sisatli dusbocek').concat(cift('bulutdev gokbalina'))), { kart: 'bulutdev', para: 140 },
      'Bulut Devi güldü, yağmur yağdı. “Seninle geleceğim. Kara Güneş benim de gökyüzümü çaldı.”'),
    B(1, 'Yüzen Adalar', 'Billur Boynuz', [
      ['ni', 'Adaların en yükseğinde Billur Boynuz yaşar. Boynuzları Öte’nin bütün ışığını toplar.'],
      ['bb', 'Işığım sönüyor. Kara Güneş onu içiyor. Bana gücünü göster, belki son ışığımı sana veririm.']
    ], R('Billur Boynuz', 'billurboynuz', 1, uc('billurboynuz dikenkabuk anahtar').concat(cift('fanus ucanada'))), { kart: 'billurboynuz', para: 140 },
      'Billur Boynuz başını eğdi. Boynuzlarından biri koptu ve elinde bir fener gibi yanmaya başladı.'),
    B(1, 'Saat Kulesi', 'Dönen Merdiven', [
      ['a', 'Saat Kulesi’nin merdivenleri her adımda yön değiştiriyordu. Yukarı çıktıkça dün, aşağı indikçe yarın oluyordu.'],
      ['ni', 'Burada zaman bir canavardır. Saat Kurtları onun yavrularıdır.'],
      ['s', 'Zarife’nin çarşısındakiler buradan kaçmış demek.']
    ], R('Saat Bekçileri', 'saatkurdu', 1, uc('saatkurdu anahtar tasgozcu').concat(cift('aynacin kabus'))), { kart: 'saatkurdu', para: 140 },
      'Merdivenin tepesinde dev bir kum saati duruyordu. İçinde kum yerine yıldızlar akıyordu.'),
    B(1, 'Saat Kulesi', 'Zaman Yiyen', [
      ['zy', 'Ne kadar da çok zamanın var, küçük tılsımcı. Hepsini yiyeceğim.'],
      ['s', 'Rüstem Usta’nın, Nuri’nin, bütün kasabanın zamanını da mı yedin?'],
      ['zy', 'Kara Güneş tam doğunca herkesin zamanı bitecek. Ben yalnızca ilk lokmayı alıyorum.']
    ], R('Zaman Yiyen', 'zamanyiyen', 1, uc('zamanyiyen saatkurdu tasgozcu').concat(cift('gokbalina aynacin'))), { kart: 'zamanyiyen', para: 160 },
      'Zaman Yiyen’in karnındaki kum saati çatladı. Çalınan bütün zaman kuleden bir şelale gibi aşağı döküldü.'),
    B(1, 'Ters Şehir', 'Ay Bekçisi', [
      ['a', 'Ters Şehir’de evler gökten sarkıyor, sokaklar bulutlarda dolanıyordu. Şehrin kapısında hilal miğferli bir bekçi duruyordu.'],
      ['ab', 'Kara Güneş’in sarayına giden tek yol bu kapıdır. Bin yıldır onu kimseye açmadım.'],
      ['ni', 'Ay Bekçisi kötü değildir, {ad}. Sadece görevine bağlıdır. Onu ikna etmenin tek yolu düello.']
    ], R('Ay Bekçisi', 'aybekci', 1, uc('aybekci gokbalina tasgozcu').concat(cift('fanus billurboynuz'))), { kart: 'aybekci', para: 160 },
      'Bekçi kalkanını indirdi. “Bin yıl sonra ilk kez biri bu kapıyı hak etti,” deyip kenara çekildi.'),
    B(1, 'Ters Şehir', 'Işık Yutan', [
      ['iy', 'Şehrin bütün lambalarını ben yuttum. Senin fenerin de pek güzel görünüyor.'],
      ['s', 'Billur Boynuz’un ışığına dokunamazsın!'],
      ['iy', 'Ben Kara Güneş’in habercisiyim. Işık neredeyse ben oradayım. Ve ışık söner.']
    ], R('Işık Yutan', 'isikyutan', 1, uc('kabus mumcin golgeatli').concat(cift('isikyutan aynacin'))), { kart: 'isikyutan', para: 170 },
      'Işık Yutan’ın karnındaki boşluktan yuttuğu bütün lambalar fışkırdı. Ters Şehir ilk kez aydınlandı.'),
    B(1, 'Yıldız Köprüsü', 'Nuri’nin Gölgesi', [
      ['a', 'Köprünün ortasında tanıdık biri bekliyordu: Çırak Nuri. Ama gözleri mor yanıyordu.'],
      ['n', '{ad}! Seni takip ettim, aynadan geçtim... Sonra Kara Güneş bana fısıldadı. Artık çok güçlüyüm!'],
      ['s', 'Nuri, o sen değilsin! Uyan!']
    ], R('Gölgelenmiş Nuri', 'makara', 1, uc('makara kukla kabus').concat(cift('yarasa golgeatli'))), { kart: 'kabus', para: 170 },
      'Mor ışık Nuri’nin gözlerinden çekildi. “Özür dilerim,” dedi. “Seninle geleceğim, bu sefer gerçekten.”'),
    B(1, 'Yıldız Köprüsü', 'Rüstem’in Gerçeği', [
      ['r', 'Demek buraya kadar geldin, {ad}.'],
      ['s', 'Rüstem Usta?! Sen buraya nasıl...?'],
      ['r', 'Pusulayı yüz yıl önce ben kaybettim. Kara Güneş’i ilk uyandıran bendim. Seni bu yüzden seçtim: benim yapamadığımı yapasın diye.'],
      ['r', 'Kara Güneş’in karşısına çıkmadan önce son dersimi al.']
    ], R('Rüstem Usta', 'fener', 1, uc('fanus fener boncuk').concat(cift('billurboynuz aybekci'))), { kart: 'fanus', para: 180 },
      'Rüstem Usta gülümsedi. “Artık benden iyisin. Saray köprünün sonunda. Ben arkanı kollarım.”'),
    B(1, 'Kara Güneş Sarayı', 'Sonsuzluk Kapısı', [
      ['a', 'Sarayın kapısı kendi kuyruğunu ısıran bir ejderden yapılmıştı. Ejder gözlerini açtı.'],
      ['ac', 'Yine mi sen? Pusula burada, efendimin tahtında. Ama oraya ulaşmak için bütün yansımalarımı yenmelisin!']
    ], R('Ayna Cini’nin Ordusu', 'aynacin', 1, uc('aynacin kabus dusbocek').concat(cift('zamanyiyen golgeatli'), ['isikyutan'])), { kart: 'aynacin', para: 180 },
      'Ayna Cini paramparça oldu. Her parçasında yendiğin bir rakibin yansıması vardı. Kapı açıldı.'),
    B(1, 'Kara Güneş Sarayı', 'Kara Güneş', [
      ['kg', 'Demek düşlerimi bozan sensin. Ben bu âlemin sonuyum ve başıyım. Kuyruğumu ısırırım, hiç bitmem.'],
      ['s', 'Herkesin düşünü yuttun. Nilüfer’in, Nuri’nin, Rüstem Usta’nın...'],
      ['kg', 'Düşler sönmek için vardır, tılsımcı. Gel, seninkini de söndüreyim.'],
      ['ni', '{ad}! Bütün iplerimi sana bağladım. Bütün Öte seninle!']
    ], R('Kara Güneş', 'sonsuz', 1, uc('mumcin kabus aynacin golgeatli').concat(cift('sonsuz'), ['zamanyiyen', 'bulutdev'])), { kart: 'sonsuz', para: 300 },
      'Kara Güneş çatladı ve içinden sabah doğdu. Kayıp Pusula avucuna düştü. İğnesi titredi ve daha önce hiç görmediğin bir yönü gösterdi: aşağıyı. Denizin dibini.'),
    // ---------- Üçüncü Kitap: Derin Deniz ----------
    B(2, 'Tuz Kıyısı', 'Çekilen Deniz', [
      ['a', 'Kasabaya döndüğünün ertesi sabahı deniz çekildi. Limanda gemiler çamura oturdu, ufukta tuzdan bir çöl uzanıyordu.'],
      ['n', '{ad}, bak! Pusulanın iğnesi yere saplanmış gibi duruyor. Hep aşağıyı gösteriyor.'],
      ['r', 'Kara Güneş çatlarken denizin dibini de çatlattı. Orada uyuyan bir şey uyandı.'],
      ['kc', 'Blup! Kim var orada? Kıyı benim, kabarcıklar benim! Geçmek isteyen önce benimle oynar!']
    ], R('Kabarcık Cini', 'kabarcik', 0, uc('kabarcik tuzkurdu').concat(cift('fenerkuyruk dalgatay capayengec'))), { kart: 'kabarcik', para: 120 },
      'Kabarcık Cini patlayıp minicik bir kabarcık olarak omzuna kondu. “Ben de geleyim,” dedi. “Aşağıda nefes almana yardım ederim.”'),
    B(2, 'Tuz Kıyısı', 'Tuz Kurtları', [
      ['a', 'Tuz çölünün ortasında beyaz kurtçuklar kıvrılıyordu. Değdikleri her şey bembeyaz kesiliyordu.'],
      ['kc', 'Dikkat et! Tuz Kurtları dokunduğunu dondurur. Yuvalarını bozdun sanıyorlar.'],
      ['s', 'Bir şey bozmadım, sadece geçmek istiyorum!']
    ], R('Tuz Kurdu Sürüsü', 'tuzkurdu', 0, uc('tuzkurdu mercankale').concat(cift('kabarcik murekkep incigoz'))), { kart: 'tuzkurdu', para: 120 },
      'Kurtçuklar kum gibi dağılıp tuzun içine gömüldü. Geride, çamura gömülü yeşil bir çan kaldı.'),
    B(2, 'Batık Liman', 'Batık Çan', [
      ['a', 'Çanın dili kendiliğinden kıpırdadı. Derinden, uzun bir ses yayıldı; tuz titredi, çamurdan taş evler yükseldi.'],
      ['r', 'Batık Liman... Dedemin masallarında anlatılırdı. Bir gece denizin yuttuğu şehir.'],
      ['n', 'Çan bir daha çalarsa bütün şehir uyanacak!'],
      ['a', 'Çan bir kez daha çaldı. Bu sefer sana doğru.']
    ], R('Batık Çan', 'batikcan', 0, uc('batikcan capayengec').concat(cift('fenerkuyruk tuzkurdu kopukruhu'), ['kilcikat'])), { kart: 'batikcan', para: 130 },
      'Çan sustu. İçinden kalın bir ses geldi: “Kaptanı bul. Bu şehrin anahtarı ondadır.”'),
    B(2, 'Batık Liman', 'Hayalet Kaptan', [
      ['kp', 'Yüz yıldır bu limandayım, gemimin battığı geceden beri. Kim çaldı çanımı?'],
      ['s', 'Ben çalmadım, kendi çaldı. Deniz çekildi, kaptan. Dipte bir şey uyanıyor.'],
      ['kp', 'Biliyorum. Derinlerin Anası. Gemimi de o yuttu. Ama sana güvenmem için önce kılıcımla tanışacaksın.']
    ], R('Hayalet Kaptan', 'kaptan', 1, uc('kaptan dalgatay').concat(cift('murekkep zipkin capayengec'), ['kilcikat'])), { kart: 'kaptan', para: 140 },
      'Kaptan şapkasını çıkarıp selam verdi. “İyi dövüşüyorsun. Gemimin haritası hâlâ bende; seni dibe götürürüm.”'),
    B(2, 'Mercan Ormanı', 'Yosun Nine', [
      ['a', 'Kaptanın hayalet gemisi çamurdan süzülüp kalkmış denize daldı. Dipte kırmızı bir orman parlıyordu.'],
      ['yn', 'Vay, yeryüzünden bir çocuk! Çoktandır kimse gelmemişti. Mercanlarım hastalandı, evladım. Biri onlara kara mürekkep döktü.'],
      ['kp', 'Mürekkep mi? O ancak Deniz Cadısı’nın işi olur.'],
      ['yn', 'Söyleme o adı! Gel bakalım, önce bir nineyi yenebiliyor musun, göreyim.']
    ], R('Yosun Nine', 'yosunnine', 1, uc('yosunnine incigoz').concat(cift('tuzkurdu kopukruhu murekkep'))), { kart: 'yosunnine', para: 150 },
      'Nine asasını yere vurdu, mercanlar biraz canlandı. “Mürekkebin izini sür,” dedi. “Hep Girdap Boğazı’na gider.”'),
    B(2, 'Mercan Ormanı', 'Mürekkep İzi', [
      ['a', 'Mercanların arasından kara bir iz uzanıyordu. İzin ucunda mürekkepten yapılmış bir gölge bekliyordu.'],
      ['s', 'Sen de kimsin?'],
      ['a', 'Gölge cevap vermedi. Sadece büyüdü, büyüdü ve bütün ormanı karartmaya başladı.']
    ], R('Mürekkep Cinleri', 'murekkep', 1, uc('murekkep kopukruhu').concat(cift('denizcadisi kilcikat tuzkurdu'))), { kart: 'murekkep', para: 150 },
      'Mürekkep dağıldı. İçinden incecik, tatlı bir şarkı süzüldü. Şarkı, ormanın ötesindeki inci sarayından geliyordu.'),
    B(2, 'İnci Sarayı', 'İnci Kraliçe', [
      ['ik', 'Sarayıma silahla gelen kim? Yeryüzü halkı bize hep zarar verdi.'],
      ['s', 'Zarar vermeye değil, yardıma geldim. Derinlerin Anası uyanıyor, mercanlar ölüyor.'],
      ['ik', 'Anamız uyanıyor çünkü kalbini çaldılar! Kalbi bir inciydi, en büyük inci. Belki sen çaldın, belki senin gibi biri!'],
      ['kp', 'Majesteleri, bu çocuk dürüsttür. Sınayın, görün.']
    ], R('İnci Kraliçe', 'incikralice', 1, uc('incigoz kabarcik').concat(cift('hazine'), ['yosunnine', 'capayengec', 'incikralice'])), { kart: 'incigoz', para: 160 },
      'Kraliçe tacını düzeltti. “Kalbe dokunan elin kokusu kalır,” dedi. “Senin elinde o koku yok. Gerçek hırsızı bul.”'),
    B(2, 'İnci Sarayı', 'Batık Hazine', [
      ['a', 'Sarayın mahzeninde altın ve inciyle dolu bir sandık vardı. Kapağı kendiliğinden aralandı.'],
      ['n', 'Bu kadar altın! Biraz alsak kimse fark etmez...'],
      ['s', 'Nuri, dur! Bu bir tuzak!'],
      ['a', 'Sandık dişlerini gösterdi.']
    ], R('Batık Hazine', 'hazine', 1, uc('hazine capayengec').concat(cift('zipkin incigoz'), ['kaptan', 'dalgatay'])), { kart: 'hazine', para: 170 },
      'Sandık uslandı. Dibinde bir mektup vardı, mürekkeple yazılmış: “İnci bende. Gelirsen sen de benim olursun. —D.C.”'),
    B(2, 'Girdap Boğazı', 'Girdabın Gözü', [
      ['kp', 'Girdap Boğazı. Gemimi burada kaybettim. Tutunun, çocuklar!'],
      ['a', 'Su döne döne bir göze dönüştü. Göz kırpmadan sana bakıyordu.'],
      ['s', 'Bize yol ver! Cadının inini arıyoruz!']
    ], R('Girdap Gözü', 'girdap', 1, uc('girdap kopukruhu').concat(cift('kilcikat denizcadisi murekkep'), ['karagirdap'])), { kart: 'girdap', para: 170 },
      'Girdap yavaşladı ve durdu. Dibinde, mürekkep rengi bir mağaranın ağzı açıldı.'),
    B(2, 'Girdap Boğazı', 'Deniz Cadısı', [
      ['dc', 'Hoş geldin, tılsımcı. Kara Güneş’i yendiğini duydum. Ne güzel... O gitti, şimdi sıra bende.'],
      ['s', 'Derinlerin Anası’nın kalbini sen çaldın!'],
      ['dc', 'Çaldım ya! Kalp bende oldukça Ana çıldıracak, denizi kurutacak, kıyılarınızı yutacak. Sonra herkes bana yalvaracak.'],
      ['ik', 'Hain! Sarayımın şarkısını da sen çalmıştın!']
    ], R('Deniz Cadısı', 'denizcadisi', 1, uc('denizcadisi murekkep').concat(cift('girdap kilcikat kopukruhu'), ['karagirdap', 'kaptan'])), { kart: 'denizcadisi', para: 180 },
      'Cadı mürekkebe dönüşüp kaçtı ama inciyi düşürdü. Kocaman, yumruk büyüklüğünde bir inci. Atıyordu, tıpkı bir kalp gibi.'),
    B(2, 'Uçurum', 'Uçurum Bekçisi', [
      ['a', 'İnciyi Ana’ya götürmek için Uçurum’a inmen gerekiyordu. Karanlığın kıyısında tek gözlü bir bekçi duruyordu.'],
      ['ub', 'Kimse Uçurum’dan aşağı inemez. Bin yıldır bekliyorum, bin yıl daha beklerim.'],
      ['s', 'Elimde Ana’nın kalbi var. Onu geri götürmezsem deniz kuruyacak.'],
      ['ub', 'Herkes bir bahane söyler. Kalbin gerçekse gücün de gerçek olmalı.']
    ], R('Uçurum Bekçisi', 'ucurum', 1, uc('ucurum mercankale').concat(cift('kabukdev capayengec yosunnine'), ['gemiyiyen'])), { kart: 'ucurum', para: 190 },
      'Bekçi mızrağını yana çekti. “Geç,” dedi. “Ama dikkat et. Aşağıda Gemi Yiyen dolaşır.”'),
    B(2, 'Uçurum', 'Gemi Yiyen', [
      ['kp', 'İşte o! Gemimi yutan canavar! Bu sefer kaçmayacağım!'],
      ['gy', 'Grrr... Hazine kokusu... İnci kokusu... Yutarım hepsini!'],
      ['s', 'Kaptan, bu sefer yalnız değilsin. Beraber!']
    ], R('Gemi Yiyen', 'gemiyiyen', 1, uc('zipkin kilcikat murekkep').concat(cift('gemiyiyen kopukruhu'), ['kabukdev'])), { kart: 'gemiyiyen', para: 200 },
      'Canavar ağzını açtı ve içinden yüz yıllık gemi çıktı. Kaptan ağladı: “Gemim... Artık huzurla gidebilirim.” Ve ışığa karıştı.'),
    B(2, 'Derinlerin Kalbi', 'Mercan Ejder', [
      ['a', 'Uçurumun en dibinde kızıl bir ejder Ana’nın yuvasını koruyordu. Ana’nın acısı onu da çıldırtmıştı.'],
      ['ik', 'Mercan Ejder, Ana’nın bekçisidir. Acı onun aklını almış, artık kimseyi tanımıyor.'],
      ['s', 'Seni yenmek zorundayım, ama sana kalbi getirdim!']
    ], R('Mercan Ejder', 'mercanejder', 1, uc('kilcikat denizcadisi tuzkurdu').concat(cift('mercanejder kopukruhu'), ['karagirdap'])), { kart: 'mercanejder', para: 220 },
      'Ejder yere çöktü, kızıl pulları soldu. Gözlerinde acı yerine yorgunluk vardı. Arkasında dev bir gölge kıpırdadı.'),
    B(2, 'Derinlerin Kalbi', 'Derinlerin Anası', [
      ['da', 'KALBİM... KALBİMİ VERİN... YOKSA BÜTÜN DENİZİ İÇERİM, BÜTÜN KIYILARI YUTARIM...'],
      ['s', 'Kalbin bende, Ana! Getirdim. Ama önce sakinleşmelisin!'],
      ['dc', 'Ha ha! Ona yaklaşırsan seni de yutar! Kalbi bana ver, ben onu uslandırırım!'],
      ['ni', '{ad}! Öte’den bütün düşleri sana gönderiyorum. Nuri burada, Rüstem Usta burada. Yalnız değilsin!']
    ], R('Derinlerin Anası', 'derinana', 1, uc('kilcikat denizcadisi murekkep kopukruhu').concat(cift('derinana'), ['karagirdap', 'mercanejder'])), { kart: 'derinana', para: 350 },
      'İnci, Ana’nın göğsüne yerleşti ve dalgalar durdu. Deniz yavaşça kıyılara geri döndü. Ana sana eğilip fısıldadı: “Gökyüzünde de bir kalp çalındı, küçük tılsımcı...” Kasabaya döndüğünde meydanda melon şapkalı biri seni bekliyordu.'),
    // ---------- Dördüncü Kitap: Bay Kare'nin Dosyası ----------
    B(3, 'Kasaba Meydanı', 'Melon Şapkalı Yabancı', [
      ['a', 'Meydandaki çeşmenin başında siyah takım elbiseli, melon şapkalı bir adam bekliyordu. Arkasında iki sessiz ajan.'],
      ['bk', 'İyi günler, {ad}. Denizi kurtaran tılsımcı sizsiniz demek. Tanıştığımıza memnun oldum.'],
      ['s', 'Siz de kimsiniz? O adamlar neden silahlı?'],
      ['bk', 'Bana Bay Kare derler. Benim için çok değerli bir şey çalındı: Sonsuzluk Eldiveni. Yardımınıza ihtiyacım var. Ama önce sizi bir sınayayım.']
    ], R('Bay Kare’nin Ajanları', 'baykare', 1, uc('yumak cezve makara').concat(cift('fener ayna'), ['semaver'])), { kart: 'civatabocek', para: 160 },
      'Bay Kare şapkasını hafifçe kaldırdı. “Fena değil. Hiç fena değil.” Cebinden bir dosya çıkardı. Kapağında bir dişli çark resmi vardı.'),
    B(3, 'Saat Kulesi', 'Durmuş Saatler', [
      ['a', 'Kasabadaki bütün saatler aynı anda, gece yarısında durmuştu. Kulenin tepesinden tıkırtılar geliyordu.'],
      ['bk', 'Dosyadaki ilk iz. Eldiveni çalan, kaçarken zamanı durdurmuş. Bunu yalnızca bir saat ustası yapabilir.'],
      ['sk', 'Tik tak, tik tak! Zaman benim elimde, çocuk. Demir Han emretti: kimse yukarı çıkmayacak!'],
      ['s', 'Demir Han mı? O da kim?']
    ], R('Saat Kurmacı', 'saatkurmaci', 1, uc('yaysican zemberek civatabocek').concat(cift('saatkurmaci disliboc'), ['buharkus'])), { kart: 'saatkurmaci', para: 170 },
      'Kulenin saati yeniden çalışmaya başladı. Saat Kurmacı titreyerek fısıldadı: “Demir Han... Çarklar Diyarı’nın kralı. Eldiveni o istedi...”'),
    B(3, 'Pas Çarşısı', 'Pas Kurtları', [
      ['a', 'Çarşıda her şey paslanmıştı: tezgâhlar, kepenkler, hatta sokak lambaları. Gölgelerde kızıl gözler parlıyordu.'],
      ['bk', 'Pas Kurtları. Demir Han’ın av köpekleri. Dikkat edin, ısırıkları demiri bile çürütür.'],
      ['s', 'Sürü hâlinde geliyorlar!'],
      ['bk', 'Merak etmeyin. Adamlarım arkanızda.']
    ], R('Pas Sürüsü', 'paskurt', 1, uc('pasfare civatabocek ocakgolem').concat(cift('paskurt tencerecin'), ['demirkaplumba'])), { kart: 'paskurt', para: 180 },
      'Kurtlar uluyarak kaçtı. Birinin tasmasında küçük bir bilet asılıydı: “Buhar Garı, son sefer.”'),
    B(3, 'Buhar Garı', 'Son Tren', [
      ['a', 'Terk edilmiş garda tek bir tren duruyordu. Bacasından kara bir buhar yükseliyor, düdüğü kendi kendine ötüyordu.'],
      ['bk', 'Bu tren Çarklar Diyarı’na gider. Bilet yok, ama biz biletimizi kendimiz keseriz.'],
      ['s', 'Tren... bize doğru geliyor!']
    ], R('Buhar Treni', 'buhartren', 1, uc('buharkus ocakgolem tencerecin').concat(cift('buhartren buharejder'), ['makinekaplan'])), { kart: 'buhartren', para: 190 },
      'Tren gıcırdayarak durdu ve kapıları açıldı. Bay Kare kibarca eliyle işaret etti: “Önden buyurun.” Pencerelerden çarklarla dolu bir diyar görünmeye başladı.'),
    B(3, 'Demirhane', 'Örs ve Çekiç', [
      ['a', 'Çarklar Diyarı’nın ilk durağı dev bir demirhaneydi. Örsler kendi kendine çınlıyordu.'],
      ['db', 'Hoş geldin, yabancı! Ben Demirci Baba. Eldiveni ben dövdüm, ama Demir Han zorla aldı. Gücünü görmeden sana yol göstermem!'],
      ['bk', 'Demirci Baba eski bir dostumdur. Biraz sert sever, kusura bakmayın.'],
      ['s', 'Peki, çekiç hazırsa ben de hazırım!']
    ], R('Demirci Baba', 'demircibaba', 1, uc('orsdev ocakgolem zemberek').concat(cift('demircibaba kazanana'), ['mancinik'])), { kart: 'demircibaba', para: 200 },
      'Demirci Baba güldü ve terini sildi. “Aferin! Al şu haritayı. Demir Han’ın kalesi Çark Vadisi’nin ardında. Ama vadide Dev Çark döner.”'),
    B(3, 'Çark Vadisi', 'Dev Çark', [
      ['a', 'Vadinin ortasında bir dağ büyüklüğünde çark dönüyordu. Her dönüşünde yer sarsılıyordu.'],
      ['bk', 'Bu çark kalenin kapısını döndürüyor. Onu durdurursak kapı açılır.'],
      ['s', 'Bir çarkı nasıl yenerim?'],
      ['bk', 'Sabırla, {ad}. Her makinenin bir zayıf dişi vardır.']
    ], R('Dev Çark', 'devcark', 1, uc('disliboc demirkaplumba orsdev').concat(cift('devcark makinekaplan'), ['mancinik'])), { kart: 'devcark', para: 220 },
      'Dev Çark gıcırdayarak durdu. Uzakta, buhar bulutlarının arasında bir kalenin kapısı yavaşça açıldı.'),
    B(3, 'Buhar Kalesi', 'Otomaton Muhafız', [
      ['a', 'Kalenin kapısında altın renkli bir otomaton bekliyordu. Göğsündeki çark ışıl ışıl dönüyordu.'],
      ['ot', 'GİRİŞ YASAK. DEMİR HAN UYUYOR. ZİYARETÇİLER İMHA EDİLECEK.'],
      ['bk', 'Ne kadar kaba. Beyler, şu kapıyı açalım.'],
      ['s', 'Bay Kare, sen geride kal. Bu benim işim!']
    ], R('Otomaton Muhafız', 'otomaton', 1, uc('makinekaplan buharejder disliboc').concat(cift('otomaton buharkale'), ['celikkartal'])), { kart: 'otomaton', para: 240 },
      'Otomaton dizlerinin üstüne çöktü. “SİSTEM... KAPANIYOR... TAHT SALONU... YUKARIDA...”'),
    B(3, 'Taht Salonu', 'Demir Han', [
      ['dh', 'Demek melon şapkalı köpek sonunda geldi. Bu eldivenle bütün dünyayı çarklarıma bağlayacağım!'],
      ['bk', 'O eldiven size göre değil, Han. Kibarca istiyorum: geri verin.'],
      ['dh', 'Kibarlık mı? Ha! Önce şu çocuğu ezeceğim, sonra seni!'],
      ['s', 'Hadi bakalım Demir Han. Son düello!']
    ], R('Demir Han', 'demirhan', 1, uc('otomaton makinekaplan buharkale').concat(cift('demirhan devcark'), ['buhartren', 'celikkartal'])), { kart: 'sonsuzel', para: 400 },
      'Demir Han’ın tacı yere düştü ve eldiven havada süzülüp Bay Kare’nin önüne kondu. Bay Kare onu giymedi; sana uzattı. “Bunu siz kazandınız, {ad}. Ama ne zaman ihtiyacım olursa beni çağırın.” Şapkasını kaldırdı ve ajanlarıyla buharın içinde kayboldu. Beşinci Kitap yakında.')
  ];
  const api = { BOLUM, KITAP, KISI };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(g, api);
})(this);

// Hikâye: bölümler ve adım motoru.
const yolNk = (i, s) => { const q = D.YOL[i], m = D.yolN(q, s)[0]; return q.d === 'x' ? [s, m] : [m, s]; };
const BOL = [
  { ad: 'Duran Saat', odul: 20, a: [
    { t: 'soz', s: [['anlat', 'Dün evden çıkarıldın. Geceyi bu bankta geçirdin. Cebinde 20 lira, bileğinde dedenden kalan saat var.'], ['anlat', 'Saat bu sabah 08.05’te durdu. Sonra her şey durdu.'], ['sen', 'Kuş havada asılı kaldı. Ben hâlâ yürüyebiliyorum. Bunu ben mi yaptım?']] },
    { t: 'zaman', k: 'dur', n: 1, m: 'Zamanı durdur' }, { t: 'zaman', k: 'sar', n: 1, m: 'Zamanı geri sar: tuşu basılı tut' },
    { t: 'soz', s: [['sen', 'Durdurabiliyorum. Geri de alabiliyorum. Kimse fark etmiyor.'], ['sen', 'Önce bir şeyler yemem lazım. Nermin Teyze şurada, eski evin önünde.']] },
    { t: 'konus', k: 'nermin', ver: 15, m: 'Nermin Teyze ile konuş', s: [['nermin', 'Günaydın evladım. Yine aç açına çıkma, al şu parayla simit ye.'], ['sen', 'Teyze, az önce bir tuhaflık oldu mu?'], ['nermin', 'Çayım iki kere soğudu. Yaşlılık herhalde.'], ['nermin', 'Sen her gün işine git, paranı bankaya koy. Bu ev hâlâ satılık, belki bir gün senin olur.']] },
    { t: 'is', n: 1, m: 'Telefondan bir meslek seç, bir vardiya çalış' },
    { t: 'kart', m: 'Bankada ya da bir ATM’de hesap aç, kartını al' }] },
  { ad: 'Kemal Amca', odul: 50, a: [
    { t: 'soz', s: [['nermin', 'Evladım koş! Kemal Amca yolun ortasında durmuş, araba geliyor!']] },
    { t: 'git', p: [-120, 126], r: 16, m: 'Kemal Amca’nın yanına koş' },
    { t: 'kurtar', id: 'kemal', p: [-120, 116], m: 'Zamanı durdur, Kemal Amca’yı kucağına al, kaldırıma bırak. Geç kalırsan geri sar' },
    { t: 'soz', s: [['kemal', 'Az önce yolun ortasındaydım. Şimdi kaldırımdayım. Arada ne oldu {ad}?'], ['sen', 'Hiç. Çok hızlı yürüdün.'], ['kemal', 'Deden de öyle derdi. Eski laboratuvarda saatlerle uğraşırdı, Selin adında genç bir doktorla.']] }] },
  { ad: 'Kaynaklı Kapı', odul: 60, a: [
    { t: 'git', y: 'lab', r: 20, m: 'Eski Laboratuvar’a git' },
    { t: 'soz', s: [['sen', 'Kapı kaynaklanmış. Ama kaynak yapılmadan önce açıktı. Kapıyı o âna döndürebilir miyim?']] },
    { t: 'kapi', k: 'lab', m: 'Kapının önünde zamanı geri sar' },
    { t: 'konus', k: 'selin', m: 'İçerideki kadınla konuş', s: [['selin', 'Üç yıldır bu kapıdan kimse girmedi. Demek saat sonunda çalıştı.'], ['sen', 'Dedemi tanıyor muydun?'], ['selin', 'Onunla Zaman Motoru’nu kurduk. Çalıştırdığımız gece kayboldu, ben de buraya kapandım. Motoru onarmak için limandaki iki sandık parça lazım.']] },
    { t: 'nesne', f: 'liman', n: 2, h: 'lab', r: 5, m: 'Limandan iki sandığı laboratuvara taşı. Taksi çağırabilirsin' },
    { t: 'konus', k: 'selin', ver: 60, m: 'Selin’le konuş', s: [['selin', 'Harika. Bundan sonra saatini burada geliştirebilirsin. Biraz para ister, elektrik bedava değil.'], ['selin', 'Dikkat et. Zamanı her büktüğünde bir yerlerde iz kalıyor.']] }] },
  { ad: 'İlk Çatlak', odul: 90, a: [
    { t: 'soz', s: [['selin', '{ad}, Kartal Tepe’nin üstünde gökyüzü yırtılıyor. Orada saniyeler birbirine karışmış.']] },
    { t: 'yarik', y: 'zirve', m: 'Kartal Tepe’ye çık, çatlağı kapat' },
    { t: 'soz', s: [['anlat', 'Çatlağın içinde bir an için kendini gördün. Biraz daha yorgun, biraz daha yaşlı.'], ['sen', 'O bendim. Beni izliyordu.']] }] },
  { ad: 'Geçmişin Tanığı', odul: 100, a: [
    { t: 'konus', k: 'aylin', m: 'Karakoldaki Komiser Aylin ile konuş', s: [['aylin', 'Sen her olay yerinde beş saniye önce beliren çocuksun.'], ['aylin', 'Nasıl yaptığını sormayacağım. Ama üç gecedir kimse görmeden soygun yapılıyor. Bana yardım et.']] },
    { t: 'is', k: 'dedektif', n: 1, m: 'Mesleklerden Zaman Dedektifi ol ve bir olayı çöz' },
    { t: 'konus', k: 'aylin', ver: 80, iyi: 3, m: 'Aylin’e gördüğünü anlat', s: [['aylin', 'Demek adamlar limandan geliyor. Rıza Bey’in adamları.'], ['aylin', 'Seninle konuşmak isteyecektir. Kararını iyi düşün.']] }] },
  { ad: 'Rıza Bey’in Teklifi', odul: 120, a: [
    { t: 'konus', k: 'riza', m: 'Limandaki Rıza Bey ile konuş', sec: [['Teklifi kabul et', 'al'], ['Aylin’e haber ver', 'ihbar']], s: [['riza', 'Saatler dururken yürüyebilen biri. Seni üç gündür arıyorum.'], ['riza', 'Merkez Bankası’nın kasasında üç külçe altın var. Kasanın zaman kilidi var, onu ancak sen ileri sarabilirsin. Buraya getir, yarısı senin.']] },
    { t: 'dal', al: [
      { t: 'nesne', f: 'banka', n: 3, h: 'liman', r: 7, izin: 1, m: 'Kasanın önünde zamanı ileri sar, üç külçeyi limana getir' },
      { t: 'konus', k: 'riza', ver: 450, iyi: -8, m: 'Payını al', s: [['riza', 'Temiz iş. Al payını.'], ['riza', 'Bir de şu var: Senden önce biri daha geldi. Yüzü seninkiyle aynıydı.']] }],
      ihbar: [
      { t: 'konus', k: 'aylin', iyi: 8, m: 'Karakola gidip Aylin’e anlat', s: [['aylin', 'Doğru olanı yaptın. Ama delil lazım. Limanda bir adamı kaçarken yakalarsan konuşturabiliriz.']] },
      { t: 'is', k: 'polis', n: 1, m: 'Polis Memuru mesleğini seç, bir hırsız yakala' },
      { t: 'konus', k: 'aylin', ver: 300, m: 'Aylin’e dön', s: [['aylin', 'Adam öttü, ödülün burada.'], ['aylin', 'Garip bir şey de söyledi. Soygunları planlayanın yüzü seninkiyle aynıymış.']] }] }] },
  { ad: 'Yarınki Sen', odul: 150, a: [
    { t: 'kovala', id: 'kopya', p: [[-20, -30, .15], [96, 30, .2], [-30, 262, .4], [4, 6, .15]], s: ['Yavaşsın. Ben de öyleydim.', 'Dedeni kurtarmak istedim. Her deneyişimde çatlak büyüdü.', 'Son durak. Orada konuşalım.'], m: 'Yarınki Sen’i takip et' },
    { t: 'soz', s: [['kopya', 'Ben senin yarınım. Soygunları ben yaptım, motoru çalıştırmak için.'], ['sen', 'Dedem için mi?'], ['kopya', 'O, durduğu anın içinde yaşıyor. Onu oradan çıkarırsan bu şehir hiç var olmamış olur. Ben bunu geç anladım.'], ['kopya', 'Çatlaklar meydanda birleşiyor. Selin’e git. Bu sefer benden önce davran.']] }] },
  { ad: 'İkinci Çatlak', odul: 170, a: [
    { t: 'bin', k: 'tekne', m: 'Limandan ya da sahilden bir tekneye bin' }, { t: 'yarik', y: 'ada', m: 'Turkuaz Ada’daki çatlağı kapat' },
    { t: 'soz', s: [['balikci', 'Oğlum balıklar geri geri yüzüyor, tuttuğum balık sudan hiç çıkmamış oluyor!'], ['sen', 'Birazdan düzelir Yusuf Abi. Yani, az önce düzeldi.']] }] },
  { ad: 'Çatının Üstünde', odul: 200, a: [
    { t: 'soz', s: [['selin', 'Son küçük çatlak gökdelenin çatısında. Asansörle ya da helikopterle çıkabilirsin.']] },
    { t: 'yarik', y: 'cati', m: 'Gökdelenin çatısına çık, çatlağı kapat' },
    { t: 'konus', k: 'selin', m: 'Laboratuvarda Selin’le konuş', s: [['selin', 'Büyük çatlak meydanın üstünde açılacak. Dört çapa hazırladım, meydanın köşelerine dikmelisin.'], ['selin', 'Süre az. Ama sen süreyi durdurabilen tek kişisin.']] }] },
  { ad: 'Dört Çapa', odul: 300, a: [
    { t: 'git', p: [0, 18], r: 12, m: 'Meydana git' },
    { t: 'capa', p: [[-26, -20], [26, -20], [-26, 20], [26, 20]], sure: 100, m: 'Dört çapayı sarı dairelere taşı' },
    { t: 'soz', s: [['anlat', 'Çapalar ışıldadı. Çatlağın ortasında 08.05’i gösteren bir saat ve yaşlı bir adam belirdi.']] }] },
  { ad: 'Son An', odul: 500, a: [
    { t: 'soz', k: 'son', sec: [['Çatlağı kapat', 'kapat'], ['Küçük bir kapı bırak', 'ac']], s: [['kopya', 'İşte o. Deden. Elini uzatsan tutarsın.'], ['anlat', 'Deden gülümsedi, bileğindeki saati gösterdi ve başını iki yana salladı.'], ['selin', '{ad}, çatlak ancak sen istersen kapanır. Tamamen kapatabiliriz. Ya da onunla konuşabileceğin küçük bir kapı bırakırız, gökyüzü hep biraz mor kalır.']] },
    { t: 'son' }] },
  // ---------- ikinci kitap: Çalınan Dakikalar ----------
  { ad: 'Kapağın Altındaki Kâğıt', odul: 200, a: [
    { t: 'soz', s: [['anlat', 'Ertesi sabah. Saatin arka kapağı gevşemiş. Altından dörde katlanmış bir kâğıt düşüyor.'], ['sen', 'Dedemin yazısı bu. Şöyle sakin bir yere oturup okuyayım.']] },
    { t: 'otur', m: 'Bir banka ya da sandalyeye otur, kâğıdı oku' },
    { t: 'soz', s: [['anlat', '"Defterimi dörde böldüm. Bakır, kar, rüzgâr ve deniz. Dördünü bulan beni de bulur. Ama önce Vera’dan sakın."'], ['sen', 'Vera kim? Selin bilir.']] },
    { t: 'konus', k: 'selin', m: 'Selin’e kâğıdı göster', s: [['selin', 'Vera Demir. Motoru kurarken parayı o vermişti. Sonra deden onu kapı dışarı etti.'], ['selin', 'Şimdi Dakika Şirketi’nin sahibi. İnsanlara "zaman kazandırıyoruz" diyorlar. Ben tersinden korkuyorum.']] },
    { t: 'konus', k: 'nermin', ver: 40, m: 'Nermin Teyze’ye dedeni sor', s: [['nermin', 'Deden giderken bana bir zarf bıraktı. "Torunum sorarsa ver, sormazsa çay altlığı yap" dedi.'], ['sen', 'Teyze, altlık mı yaptın yoksa?'], ['nermin', 'Bir ucu azıcık çaylı. Bakırcı Halil yazıyor, Kızıltaş’ta.']] }] },
  { ad: 'Yalnız Olmaz', odul: 220, a: [
    { t: 'soz', s: [['selin', 'Bu işe tek başına girme {ad}. Deden de yalnızdı, sonu belli. Güvenebileceğin birini bul.']] },
    { t: 'dost', m: 'Sokakta biriyle tanış, numarasını al' },
    { t: 'selfie', m: 'Bir selfie çek (Telefon, Sosyal)' },
    { t: 'soz', s: [['anlat', 'Fotoğrafa bakarken fark ettin: arkada, siyah takımlı iki adam seni izliyor.'], ['sen', 'Bunlar sabahtan beri peşimde. Köşe Kafe’den çıkmışlardı.']] },
    { t: 'konus', k: 'barista', m: 'Köşe Kafe’de Barista Ece ile konuş', s: [['barista', 'O takımlılar mı? Her gün geliyorlar. Kahve içmiyorlar, müşterilere kâğıt imzalatıyorlar.'], ['barista', 'İmzalayan bir amca vardı. Ertesi gün geldi, saçı bembeyaz olmuş. Üç günü hatırlamıyordu.'], ['sen', 'Zamanlarını satın almıyorlar. Çalıyorlar.']] }] },
  { ad: 'Bakır Sayfa', odul: 260, a: [
    { t: 'konus', k: 'bakirA', m: 'Kızıltaş’a git, Bakırcı Halil ile konuş (otogar ya da araba)', s: [['bakirA', 'Bu zarfı yirmi yıldır bekliyordum. Defterin ilk parçası eski madenin arkasında, bakır bir kutuda.'], ['bakirA', 'Yalnız geçen hafta takımlı adamlar geldi. Madeni kapattılar, bekçi diktiler. Eğilerek git, görmezler.']] },
    { t: 'git', p: [-1222, 110], r: 6, m: 'Eski Maden’in girişine git' },
    { t: 'gizli', p: [-1200, 74], bas: [-1222, 110], n: [[-1218, 98, -1182, 98], [-1221, 78, -1221, 95], [-1179, 95, -1179, 78]], m: 'Bekçilere görünmeden madenin arkasına geç. Eğil ya da zamanı durdur' },
    { t: 'soz', s: [['anlat', 'Bakır kutunun içinde altı sayfa var. İlk satır: "Zaman çalınabilir. Ama ancak sahibi izin verirse."'], ['sen', 'İmza. O kâğıtları bu yüzden imzalatıyorlar.']] },
    { t: 'bin', k: 'atv', p: [-1196, 99, 1.5], m: 'Alarm çaldı! ATV’ye atla' },
    { t: 'tur', p: [[-1170, 77], [-1170, 17], [-1230, 17], [-1230, -43], [-1170, -43], [-1110, 17]], sure: 75, m: 'Takımlılardan kaç, işaretlerden sırayla geç' }] },
  { ad: 'Kar Sayfası', odul: 300, a: [
    { t: 'konus', k: 'kartalA', m: 'Karlıdağ’daki Kürkçü Nadir’i bul', s: [['kartalA', 'Dedene benziyorsun. O da montsuz gelmişti buraya, deli adam.'], ['kartalA', 'Sayfaları Kar Oteli’nin salonuna, döşemenin altına sakladık. Ama otelde bu sabah üç misafir var. Hiçbiri kayak bilmiyor.']] },
    { t: 'git', p: [270, -1165], r: 9, m: 'Kar Oteli’nin salonuna gir' },
    { t: 'soz', s: [['Dakika Adamı', 'Defteri ver çocuk. Karşılığında sana bir yıl verelim. Ya da biz senden bir yıl alalım.'], ['sen', 'Saatime bir bakayım. Yok, buna hiç vaktim yok.']] },
    { t: 'kavga', p: [270, -1166], n: 3, m: 'Dakika Adamları’nı yere ser' },
    { t: 'soz', s: [['anlat', 'Döşemenin altından çıkan ikinci parça bir çizim: Zaman Motoru’na benziyor ama ters çalışıyor. Altında "VERA’NIN KULESİ" yazıyor.'], ['kartalA', 'Yenişehir’de Derya var, dükkânında elektronik satar. O çizimi ancak o okur.']] }] },
  { ad: 'Rüzgâr Sayfası', odul: 340, a: [
    { t: 'konus', k: 'ruzgarA', m: 'Yenişehir’deki Satıcı Derya ile konuş', s: [['ruzgarA', 'Bu bir toplayıcı. İnsanlardan dakika toplayıp tek bir yerde biriktiriyor. Rüzgâr Kulesi’nin arkasındaki kutu da bunun bir parçası!'], ['ruzgarA', 'Ben kutunun kilidini uzaktan açarım. Ama gece gitmelisin, gündüz çok kalabalık.']] },
    { t: 'gece', m: 'Geceyi bekle (20.00). Zamanı ileri sararsan çabuk geçer' },
    { t: 'git', p: [1152, -8], r: 7, m: 'Rüzgâr Kulesi’ne git' },
    { t: 'gizli', p: [1170, -43], bas: [1152, -8], n: [[1152, -15, 1188, -15], [1152, -42, 1152, -20], [1188, -20, 1188, -42], [1160, -43, 1182, -43]], m: 'Bekçilere görünmeden kulenin arkasındaki kutuya ulaş' },
    { t: 'soz', s: [['anlat', 'Kutunun içinde binlerce küçük kum saati var. Her birinin üstünde bir isim. Birinde Kemal Amca’nın adı yazıyor.'], ['ruzgarA', 'Üçüncü parça da burada! Deden bunu onların burnunun dibine saklamış. Adam efsaneymiş.'], ['sen', 'Kemal Amca o yüzden yolun ortasında duruyordu. Dakikaları çalınmıştı.']] }] },
  { ad: 'Deniz Sayfası', odul: 380, a: [
    { t: 'soz', s: [['balikci', '{ad}, sahilde jet skiler var ya, birini al. Mercan’daki fenere denizden gitmek adettendir. Yani, bence öyle.']] },
    { t: 'bin', k: 'jetski', m: 'Sahilde bir jet skiye bin' },
    { t: 'tur', p: [[60, 340], [150, 360], [200, 420], [60, 390], [-30, 340]], sure: 80, m: 'Isınma turu: şamandıraları süre bitmeden dolaş' },
    { t: 'konus', k: 'turkuazO', m: 'Mercan’da Kaptan Sinan’ı bul', s: [['turkuazO', 'Fenerin ışığı on yıldır hep aynı saatte yanar: 08.05. Kimse kurmuyor, kendi kendine.'], ['turkuazO', 'Deden "torunum gelince söner" demişti. Hadi bakalım, git bir bak.']] },
    { t: 'yarik', y: 'turkuazL', p: [-90, 1380], m: 'Deniz Feneri’nin önündeki küçük çatlağı kapat' },
    { t: 'soz', s: [['anlat', 'Fener söndü. Kapısı ilk kez açıldı. Son parça, dedenin eski ceketinin cebindeydi.'], ['anlat', '"Bunu okuyorsan dört parça sende. Beni durduran saat değildi. Vera’ydı."']] }] },
  { ad: 'Rıza Bey’in Borcu', odul: 420, a: [
    { t: 'soz', s: [['riza', 'Telefonu kapatma. Vera beni de kandırdı. On yılımı aldı. Limana gel, konuşalım.']] },
    { t: 'konus', k: 'riza', k2: 'vera', m: 'Limanda Rıza Bey’le konuş', sec: [['Sana güveniyorum', 'evet'], ['Sana güvenmiyorum', 'hayir']], s: [['riza', 'Vera’nın kasası gökdelenin arkasında. Planını biliyorum: Bütün şehrin zamanını bir gecede çekecek.'], ['riza', 'Sana yardım ederim. Tek istediğim on yılım. Bana güveniyor musun?']] },
    { t: 'dal', k: 'vera', evet: [
      { t: 'nesne', f: 'liman', n: 2, h: 'lab', r: 5, m: 'Rıza’nın verdiği iki sandığı Selin’e taşı' },
      { t: 'konus', k: 'selin', iyi: 5, m: 'Selin’le konuş', s: [['selin', 'Bunlar toplayıcının yedek parçaları! Rıza bu sefer doğru söylemiş. Artık onu ters çalıştırabiliriz.']] }],
      hayir: [
      { t: 'konus', k: 'aylin', iyi: 5, m: 'Komiser Aylin’e haber ver', s: [['aylin', 'Vera Demir mi? Dosyası boş. Her polis o dosyayı açtığını unutuyor, ne tuhaf değil mi?'], ['aylin', 'Bir kanıt daha bul, kapısına ben dayanırım.']] },
      { t: 'is', k: 'dedektif', n: 1, m: 'Zaman Dedektifi olarak bir olay çöz, kanıt topla' }] }] },
  { ad: 'Bulutların Üstünde', odul: 460, a: [
    { t: 'soz', s: [['selin', 'Toplayıcının dalgası havada iz bırakıyor. Deniz uçağıyla beş noktayı ölçersen merkezini buluruz.']] },
    { t: 'bin', k: 'ucak', m: 'Sahilin açığındaki deniz uçağına bin' },
    { t: 'halka', p: [[-70, 35, 520], [60, 55, 660], [210, 70, 600], [230, 60, 400], [60, 45, 360]], m: 'Havadaki işaretlerin içinden geç' },
    { t: 'soz', s: [['selin', 'Aldım! Merkez, gökdelenin tam altı. Üstünde durduğumuz şehrin kalbi yani.'], ['selin', '{ad}, kapıda birileri var. Laboratuvarın kapısını zorluyorlar!']] }] },
  { ad: 'Selin’i Kurtar', odul: 520, a: [
    { t: 'git', y: 'lab', r: 24, m: 'Hemen laboratuvara dön' },
    { t: 'kavga', p: [-90, -58], n: 4, m: 'Laboratuvarı basan adamları durdur' },
    { t: 'soz', s: [['Dakika Adamı', 'Geç kaldın! Defter çoktan yola çıktı!'], ['selin', 'Ben iyiyim. Ama defteri aldılar! Peşlerinden git, spor arabamı al, anahtar üstünde!']] },
    { t: 'bin', k: 'spor', p: [-112, -60, 1.5708], m: 'Selin’in spor arabasına bin' },
    { t: 'tur', p: [[-60, -60], [-60, -120], [60, -120], [120, -120], [120, 0], [120, 120], [0, 120]], sure: 85, m: 'Kaçan arabanın izini sür, süre bitmeden yetiş' },
    { t: 'soz', s: [['anlat', 'Araba kaldırıma çıkıp durdu. İçi boş. Koltukta defter ve bir kart: "Gel, tanışalım. V."']] }] },
  { ad: 'Dakika Şirketi', odul: 580, a: [
    { t: 'gece', m: 'Geceyi bekle (20.00)' },
    { t: 'git', p: [66, -63], r: 6, m: 'Gökdelenin yanına git' },
    { t: 'gizli', p: [90, -110], bas: [66, -63], n: [[70, -67, 110, -67], [68, -106, 68, -72], [112, -72, 112, -106], [74, -110, 106, -110]], m: 'Bekçilere görünmeden gökdelenin arkasındaki kasaya ulaş' },
    { t: 'yuz', id: 'vera', p: [93, -110], m: 'Vera’nın karşısına çık', s: [['vera', 'Dedenin gözleri var sende. Aynı inat, aynı ucuz ayakkabı.'], ['sen', 'İnsanların zamanını geri ver.'], ['vera', 'Zaman mı? Telefonlarına bakarak harcıyorlardı zaten. Ben hiç olmazsa biriktiriyorum.'], ['vera', 'Deden bana engel oldu, ben de onu tek bir âna kapattım. 08.05’e. Şimdi sıra sende.']] },
    { t: 'soz', s: [['anlat', 'Vera parmağını şıklattı. Bir an için senin saatin durdu. Gözünü açtığında başka bir sabahtaydın.']] }] },
  { ad: 'Dedenin Sabahı', odul: 640, gok: .3, a: [
    { t: 'soz', s: [['anlat', 'Şehir aynı ama sanki eski bir fotoğrafın içi. Meydanda, bastonuyla yürüyen tanıdık biri var.'], ['sen', 'Dede?']] },
    { t: 'kovala', id: 'dede', b: ['#6d5a3c', '#3c3a36', '#d6a27c', '#e4e4e4'], p: [[-24, 24, .15], [-90, 58, .15], [-120, 116, .1], [0, 250, .3]], s: ['Buraya kadar geldin demek. Yürü, bacaklarım tutulmasın.', 'Burada ilk çayımı içmiştim. Sonra babaannenle tanıştım.', 'Denize gidelim. Güzel şeyler deniz kenarında söylenir.'], m: 'Dedenin peşinden git' },
    { t: 'soz', s: [['dede', 'Bu saati sana ben gönderdim {ad}. Vera’nın almasındansa torunumda dursun dedim.'], ['sen', 'Seni buradan çıkaracağım.'], ['dede', 'Bir insanı âna hapseden şey özlemdir. Vera kaybettiği kızının son sabahını arıyor. Herkesin zamanını bunun için topluyor.'], ['dede', 'Onu yenmek için yumruk yetmez. Ama dört çapa ve biraz merhamet yeter. Hadi, şimdi uyan!']] }] },
  { ad: 'Çekilen Şehir', odul: 720, gok: .85, a: [
    { t: 'soz', s: [['selin', '{ad}! Nihayet! Toplayıcı çalıştı, herkes ağırlaşıyor. Üç direği kapatmalısın, süren az!']] },
    { t: 'tur', p: [[-60, 60], [-180, 60], [-180, -60], [-60, -60], [60, -60], [180, -60], [180, 60], [60, 60]], sure: 130, m: 'Direkleri sırayla kapat. Araba kullan, takılırsan zamanı durdur' },
    { t: 'kavga', p: [0, 30], n: 4, m: 'Meydandaki son Dakika Adamları’nı durdur' },
    { t: 'capa', p: [[-30, 0], [30, 0], [0, -30], [0, 34]], sure: 110, m: 'Dört çapayı sarı dairelere taşı' }] },
  { ad: 'Zamanın Sahibi', odul: 900, gok: 1, a: [
    { t: 'yuz', id: 'vera', p: [0, 24], m: 'Vera meydanda. Onunla konuş', k: 'vera2', sec: [['Kızının anısını ona ver', 'ver'], ['Onu Aylin’e teslim et', 'teslim']], s: [['vera', 'Bitti. Her şeyi bozdun. O sabahı bir daha göremeyeceğim.'], ['sen', 'Kızın hangi sabahtı?'], ['vera', 'Sıradan bir sabah. Saçını örüyordum. Acele ettim, iyi bakmadım yüzüne.'], ['anlat', 'Toplayıcının içinde tek bir an kaldı: Vera’nın kendi anısı. Karar senin.']] },
    { t: 'soz', s: [['anlat', 'Binlerce kum saati kırıldı. Dakikalar sahiplerine döndü. Kemal Amca adını, bir genç ilk öpücüğünü, bir nine düğününü hatırladı.'], ['selin', 'Bir dakika... Fazladan bir an kaldı. 08.05! Deden çıkabilir!'], ['dede', 'Ohh. Belim tutulmuş. Kaç yıl oldu? Çay var mı?']] },
    { t: 'son2' }] },
  { ad: 'Yarım Albüm', odul: 300, a: [
    { t: 'soz', s: [['dede', 'Kırk yıl önce babaannenle bir motora atlayıp dört şehir gezdik. Her yerde bir fotoğraf çektik.'], ['dede', 'Albüm duruyor ama resimler bembeyaz. Vera’nın kulesi o yolculuğu da almış olmalı.'], ['sen', 'O zaman yeniden çekeriz. İlk durak neresiydi?'], ['dede', 'Ovacık. Harmanın kokusu hâlâ burnumda. Şehrin batı kapısından çık, yeşil tabelayı gör, dümdüz git.']] },
    { t: 'bin', k: 'motor', p: [-64.8, 30, 0], m: 'Dedenin eski motoruna bin' },
    { t: 'git', p: [-262, 0], r: 13, m: 'Batı çıkışındaki yeşil tabelanın altından geç' },
    { t: 'tur', p: [yolNk(0, -330), yolNk(0, -420), yolNk(0, -510), [-580, 0]], sure: 75, m: 'Ovacık yolunda işaretleri izle' },
    { t: 'yuz', id: 'hasan', tur: 0, b: ['#7a8f4a', '#4a4038', '#b98a62', '#8a8580'], p: [-618, 8], m: 'Ovacık’taki Çiftçi Hasan’la konuş', s: [['hasan', 'O motoru tanıdım! Deden harman yerinde az daha ambara giriyordu onunla.'], ['hasan', 'Şu köşede çekmişlerdi resmi. Geç dur, ben çekerim.'], ['anlat', 'Işık bir an sarardı. Albümün ilk sayfasına iki genç yüz geri geldi.']] }] },
  { ad: 'Çöl Yolu', odul: 340, a: [
    { t: 'soz', s: [['dede', 'İkinci resim Kızıltaş’ta. O yolda bize iki serseri takılmıştı, benzinimizi çalacaklardı.'], ['sen', 'Kırk yıl geçti dede, hâlâ orada değillerdir.'], ['dede', 'Oğulları vardır.']] },
    { t: 'bin', k: 'spor', p: [-694, 24, 0], m: 'Ovacık’ın batısında bırakılan spor arabaya bin' },
    { t: 'tur', p: [yolNk(1, -730), yolNk(1, -800), yolNk(1, -870), yolNk(1, -940), yolNk(1, -1010)], sure: 50, m: 'Çöl yolunu süre bitmeden geç' },
    { t: 'kavga', p: [-1050, 30], n: 3, m: 'Yolu kesen haydutları durdur' },
    { t: 'konus', k: 'bakirA', m: 'Bakırcı Halil’e albümü göster', s: [['bakirA', 'Bu tepsiyi babaannen almıştı benden, pazarlık ede ede dükkânı batırıyordu.'], ['anlat', 'İkinci fotoğraf da renklendi. Halil’in dükkânının önünde gülen bir kadın var.']] }] },
  { ad: 'Kar Zinciri', odul: 380, a: [
    { t: 'soz', s: [['dede', 'Üçüncü resim karda. Yaylabaşı’ndan geçerken yolda kalan bir otobüse yardım etmiştik.'], ['selin', 'Meteoroloji fırtına diyor. Kuzey yolunda frene erken bas, orada araba kayar!']] },
    { t: 'bin', k: 'kamyonet', p: [244.8, -204, 0], m: 'Kuzey kapısındaki kamyonete bin' },
    { t: 'tur', p: [yolNk(4, -300), yolNk(4, -400), yolNk(4, -500), yolNk(4, -600), [240, -700]], sure: 80, m: 'Kuzey yolundan Yaylabaşı’na çık' },
    { t: 'yuz', id: 'coban', tur: 0, b: ['#8a6a48', '#3a322a', '#b98a62', '#5a4030'], p: [248, -772], m: 'Yaylabaşı’nda Çoban Memiş’le konuş', s: [['coban', 'Karlıdağ yolunda bir minibüs kaldı, içinde çocuklar var. Benim eşek kar sevmez, sen git.']] },
    { t: 'tur', p: [yolNk(5, -870), yolNk(5, -950), yolNk(5, -1030), yolNk(5, -1100)], sure: 60, m: 'Karlı yoldan minibüse yetiş' },
    { t: 'konus', k: 'kartalA', iyi: 6, m: 'Karlıdağ’da Kürkçü Nadir’e haber ver', s: [['kartalA', 'Çocuklar indi, hepsi sıcacık. Kırk yıl önce de biri gelmişti böyle, elinde albümle.'], ['anlat', 'Üçüncü sayfada kar yağmaya başladı. Fotoğrafın içinde, gerçekten.']] }] },
  { ad: 'Köprünün Öbür Ucu', odul: 420, a: [
    { t: 'soz', s: [['dede', 'Dördüncü resim Mercan’da. Köprü yoktu, sandalla geçmiştik. Babaannen küreği düşürdü, akşama kadar güldük.']] },
    { t: 'git', p: [-120, 249], r: 12, m: 'Güney çıkışından köprüye gel' },
    { t: 'tur', p: [[-120, 420, 7], [-120, 620, 7], [-120, 820, 7], [-120, 1020, 7], [-120, 1160]], sure: 110, m: 'Köprüyü bir araçla baştan sona geç' },
    { t: 'konus', k: 'turkuazO', m: 'Kaptan Sinan’ı bul', s: [['turkuazO', 'O kürek hâlâ bende! Babam denizden bulmuş, üstüne tarih kazımış.'], ['turkuazO', 'Al götür. Yerini bulsun.'], ['anlat', 'Dördüncü fotoğraf dalga sesiyle doldu.']] }] },
  { ad: 'Eve Dönüş', odul: 700, a: [
    { t: 'soz', s: [['selin', 'Albümde beşinci bir boş yer var. Altında tarih yok, yalnızca "torunumla" yazıyor.'], ['sen', 'O daha çekilmemiş.']] },
    { t: 'git', p: [-26, 40], r: 14, m: 'Zaman’a, meydana dön' },
    { t: 'selfie', m: 'Meydanda bir selfie çek (Telefon, Sosyal)' },
    { t: 'soz', s: [['dede', 'Dur, gözlüğümü takayım... Bir dakika, zaten takılıymış.'], ['anlat', 'Saat 08.05’i gösteriyordu. Sonra 08.06 oldu.']] }] },
  { ad: 'Serbest oyun', a: [{ t: 'serbest' }] }
];
let ad_ = null, hel = []; const bolum = () => BOL[Math.min(S.hik.b, BOL.length - 1)], adimlar = () => bolum().a.flatMap(a => a.t === 'dal' ? (a[S.secim[a.k || 'riza']] || a.ihbar || a.hayir) : [a]), adim = () => adimlar()[S.hik.a], noktaP = p => ({ x: p[0], z: p[1], y: p[2] ?? D.zemin(p[0], 1.2, p[1]) });
function adimBasla() {
  hel.forEach(sil); hel = []; const a = adim(); if (!a) return; const Q = ad_ = { ...a, kalan: a.sure || 0, say: 0, sira: 0, n0: S.ist.is, d0: Z.durSay, r0: Z.sarSay }, F = { tip: 'gorev', gorev: 1, yon: 0, faz: 0, adim: 0, sozt: 0, dur: 0, dusuk: 0 };
  if (a.t === 'soz') { Q.bekle = 1; return; } if (a.h) Q.hd = Y[a.h].hedef ? noktaH(a.h) : Y[a.h]; if (a.t === 'git') Q.hd = a.p ? { x: a.p[0], z: a.p[1], y: a.yy ?? D.yer(...a.p) } : Y[a.y]; if (a.t === 'konus') Q.kisi = kisiler.find(k => k.id === a.k); if (a.t === 'kapi') { const k = D.KAPI[a.k]; Q.hd = { x: k.x, z: k.z, y: .2 }; } if (a.t === 'kart') Q.hd = Y.banka.kasa ? { x: Y.banka.x, z: Y.banka.z, y: .2, ad: 'Banka' } : Y.banka; if (a.t === 'yarik') { const y = Y[a.y], q = a.p || y.yarik; Q.hd = { x: q[0], z: q[1], y: D.zemin(q[0], y.y + 1.5, q[1]) }; }
  if (a.t === 'nesne') { for (const n of esyalar) if (n[a.f]) { n.cepte = 0; n.alindi = 0; if (cep.includes(n)) cep.splice(cep.indexOf(n), 1); [n.x, n.y, n.z] = n.ev; } Q.el = esyalar.filter(n => n[a.f]); }
  if (a.t === 'kurtar') { const [x, z] = a.p, k = { ...F, id: a.id, ad: KIM[a.id], ...noktaP(a.p), yon: PI / 2, b: boya(['#b9a27c', '#4a4038', '#d0a07a', '#d8d8d8']) }, v = { a: 1, tur: 'araba', ad: 'Araba', x: x + .1, z: z - 58, y: 0, yon: PI, v: 0, s: 0, b: [renk('#c0392b')], gorev: 1, kaza: 1, trafik: 0 }; kisiler.push(k); araclar.push(v); hel.push(k, v); Q.v = k; Q.a = v; }
  if (a.t === 'bin' && a.p && !araclar.some(v => tsAd(v) === a.k && uz2(v, { x: a.p[0], z: a.p[1] }) < 900 && !v.trafik && !v.cepte)) aracKoy(a.k, ...a.p, { c: '#d8241c', y: D.zemin(a.p[0], 2, a.p[1]) });
  if (a.t === 'tur') { Q.hd = noktaP(a.p[0]); if (D.yer(...a.p[0]) < D.SU) Q.hd.y = D.SU; Q.r = 11; } if (a.t === 'halka') Q.hd = { x: a.p[0][0], y: a.p[0][1], z: a.p[0][2] }; if (a.t === 'selfie') Q.n0 = S.ist.sf || 0;
  if (a.t === 'gizli') { Q.hd = noktaP(a.p); Q.r = 3; Q.gor = 0; a.n.forEach((n, i) => { const k = { ...F, id: 'bekci', ad: 'Bekçi', ...noktaP(n), nob: n, yo: 1, hiz: 1.5 + i * .15, b: boya(['#16181f', '#0f1116', sec(TEN), '#1c1410']), boy: 1.04 }; kisiler.push(k); hel.push(k); }); }
  if (a.t === 'kavga') { Q.hd = noktaP(a.p); for (let i = 0; i < a.n; i++) { const u = i / a.n * 6.28, k = { ...yaya(), ad: 'Dakika Adamı', dil: 'tr', tur: 0, x: a.p[0] + Math.cos(u) * 3.4, z: a.p[1] + Math.sin(u) * 3.4, gorev: 1, adam: 1, sucl: 1, cesur: 1, hp: 3, dur: 9, b: boya(['#16181f', '#0f1116', sec(TEN), sec(SAC)]), boy: 1.05 }; k.y = D.zemin(k.x, 1.5, k.z); kisiler.push(k); hel.push(k); } }
  if (a.t === 'yuz') { const k = { ...F, id: a.id, ad: KIM[a.id], tur: a.tur ?? 1, ...noktaP(a.p), b: boya(a.b || ['#a31f38', '#1a1a20', '#e6bd9c', '#1b1210']) }; kisiler.push(k); hel.push(k); Q.kisi2 = k; Q.hd = { x: k.x, y: k.y, z: k.z }; }
  if (a.t === 'son2') setTimeout(ileri, 600);
  if (a.t === 'kovala') { const k = { ...F, id: a.id, ad: KIM[a.id], ...noktaP(a.p[0]), b: boya(a.b || ['#5b2a86', '#1c1626', '#d6a27c', '#e9e2ff']), parla: a.b ? .12 : .35 }; kisiler.push(k); hel.push(k); }
  if (a.t === 'capa') for (let q = 0; q < 4; q++) { const n = { tip: 'capa', ad: 'Çapa', x: -3 + q * 2, z: 10.5, y: .2, yon: 0, gorev: 1 }; esyalar.push(n); hel.push(n); }
  if (a.t === 'son') { S.secim.son = S.secim.son || 'kapat'; setTimeout(ileri, 600); }
}
function ileri() {
  const l = adimlar(); if (S.hik.a + 1 < l.length) S.hik.a++; else if (S.hik.b < BOL.length - 1) {
    const b = bolum(); S.hik.b++; S.hik.a = 0; if (b.odul) para(b.odul * S.enf, '', 'Hikâye ödülü'); if (b.ad === 'Zamanın Sahibi') { S.sonu2 = 1; SES.gorev(); dedeKoy(); panel('Zamanın sahibi', `<p>${S.secim.vera2 === 'ver' ? 'Vera, kızının saçını bir kez daha ördü. Bu sefer acele etmedi. Sabah olunca şirketin anahtarlarını sana bırakıp gitti.' : 'Vera, Aylin’in arabasına sessizce bindi. Dosyası artık boş değil. Şirketin parası, zamanı çalınan insanlara dağıtıldı.'}</p><p>Deden artık her gün meydandaki bankın yanında. Uğra, çay iç, anlat. Dışarıda bir şehir dolusu insan ve bolca zamanın var.</p>`, [{ y: 'Oynamaya devam', sinif: 'ozel', f: kapat }]); } else if (b.ad === 'Eve Dönüş') { S.sonu3 = 1; SES.gorev(); panel('Uzun Yol', '<p>Beşinci fotoğraf albümdeki boş yere tam oturdu. Deden uzun uzun baktı, sonra saate değil, sana döndü.</p><p>“Yol kısaymış,” dedi. “Uzun olan, çıkmaya karar vermekmiş.” Haritada daha gidilmemiş yüzlerce şehir var.</p>', [{ y: 'Oynamaya devam', sinif: 'ozel', f: kapat }]); } else if (b.ad !== 'Son An') tost(`Bölüm tamam: ${b.ad}`, 'gorev'); else { S.sonu = 1; S.mor = S.secim.son === 'ac' ? 1 : 0; SES.gorev(); panel(S.mor ? 'Küçük bir kapı' : 'Saat yeniden işliyor', `<p>${S.mor ? 'Gökyüzü biraz mor kaldı. Her akşam 08.05’te duran saatin içinden dedenin sesi geliyor. Anlatacak çok şeyin var.' : 'Çatlak kapandı. Dedenin saati bileğinde yeniden işlemeye başladı. Herkes mor gökyüzünü tuhaf bir hava olayı sandı.'}</p><p>Birinci kitap bitti. Ama saatin arka kapağı neden gevşedi? <b>İkinci kitap: Çalınan Dakikalar</b> başlıyor.</p>`, [{ y: 'Devam', f: kapat }]); }
  } adimBasla(); kaydet();
}
function adimBak(dg, dt) {
  const a = ad_; if (!a || soz || pan) return; if (a.t === 'soz') { a.bekle -= dt; if (a.bekle <= 0) konus(a.s, d => { if (d) S.secim[a.k || 'riza'] = d; ileri(); }, a.sec); return; }
  if (a.t === 'git') { if (Math.hypot(O.x - a.hd.x, O.z - a.hd.z) < a.r && (a.yy === undefined ? Math.abs(O.y - (a.hd.y ?? 0)) < 9 : Math.abs(O.y - a.yy) < 3)) ileri(); }
  else if (a.t === 'zaman') { if ((a.k === 'dur' ? Z.durSay - a.d0 : Z.sarSay - a.r0) >= a.n && (a.k !== 'sar' || (Z.mod !== 'sar' && Z.sarma > .4)) && (a.k !== 'dur' || Z.mod !== 'dur')) ileri(); }
  else if (a.t === 'is') { a.say = S.ist.is - a.n0; if (a.k && a.say > 0 && S.mes !== a.k) { a.n0 = S.ist.is; a.say = 0; } if (a.say >= a.n) ileri(); }
  else if (a.t === 'kapi') { if (kapiAcik(a.k)) ileri(); }
  else if (a.t === 'kart') { if (S.kart) ileri(); }
  else if (a.t === 'bin') { if (O.arac && tsAd(O.arac) === a.k) ileri(); }
  else if (a.t === 'otur') { a.say = O.ot ? a.say + dt : 0; if (a.say > 2.5) ileri(); }
  else if (a.t === 'dost') { if (S.dost.length) ileri(); }
  else if (a.t === 'selfie') { if ((S.ist.sf || 0) > a.n0) ileri(); }
  else if (a.t === 'gece') { if (gecemi()) ileri(); }
  else if (a.t === 'tur') { if (a.sira || uz2(a.hd, O) < 121) a.kalan -= dg; if (Math.hypot(O.x - a.hd.x, O.z - a.hd.z) < 11) { SES.para(); if (++a.sira >= a.p.length) { ileri(); return; } a.hd = noktaP(a.p[a.sira]); if (D.yer(...a.p[a.sira]) < D.SU) a.hd.y = D.SU; } if (a.kalan <= 0) { tost('Yetişemedin! İlk işaretten yeniden başla.', 'kotu'); a.sira = 0; a.kalan = a.sure; a.hd = noktaP(a.p[0]); if (D.yer(...a.p[0]) < D.SU) a.hd.y = D.SU; } }
  else if (a.t === 'halka') { const p = a.p[a.sira]; if (Math.hypot(O.x - p[0], O.y - p[1], O.z - p[2]) < 20) { SES.para(); if (++a.sira >= a.p.length) { ileri(); return; } const q = a.p[a.sira]; a.hd = { x: q[0], y: q[1], z: q[2] }; } }
  else if (a.t === 'gizli') gizliBak(a, dg);
  else if (a.t === 'kavga') { a.say = 0; for (const k of hel) { if (k.dusuk > 0) { k.dusuk = 999; k.yat = true; a.say++; continue; } const u = Math.hypot(k.x - O.x, k.z - O.z); k.korku = 0; k.sapma = 0; k.hedef = null; if (u < 11 && !O.arac) { k.kavga = 5; k.dur = 0; } else if (!(k.kavga > 0)) { k.dur = 2; k.adim = 0; if (u > 60) { const q = noktaP(a.p); k.x = q.x + 2; k.z = q.z; k.y = q.y; } } } const d = hel.find(k => !(k.dusuk > 0)); if (!d) { hel.forEach(k => setTimeout(() => sil(k), 25000)); hel = []; ileri(); } else a.hd = d; }
  else if (a.t === 'yuz') { const k = a.kisi2; k.yon = Math.atan2(O.x - k.x, -(O.z - k.z)); if (Math.hypot(k.x - O.x, k.z - O.z) < 4.5 && !O.arac && Math.abs(k.y - O.y) < 3) konus(a.s, d => { if (d) S.secim[a.k] = d; ileri(); }, a.sec); }
  else if (a.t === 'nesne') { const l = a.el.filter(n => yakinH(n, a.hd, a.r)); a.say = l.length; if (a.say >= a.n) { if (a.f === 'banka') l.forEach(sil); ileri(); } }
  else if (a.t === 'kurtar') {
    const k = a.v, v = a.a; if (dg > 0 && !v.cepte) { v.z += 15 * dg; v.y = 0; if (!k.cepte && !k.yat && Math.hypot(k.x - v.x, k.z - v.z) < 2) { savurK(k, 0, 3.4, 11, 99); SES.carp(); tost('Geç kaldın! Zamanı geri sar!', 'kotu'); } }
    if (!k.cepte && !k.yat && Math.abs(k.x - a.p[0]) > 5.5 && Z.mod !== 'sar') { k.soz = 'Ne oldu öyle?'; k.sozt = 4; hel = [v]; setTimeout(() => sil(k), 60000); ileri(); return; } if (v.z > a.p[1] + 90) { tost('Yeniden deneyelim. Araba baştan geliyor.', ''); if (cep.includes(k)) cep.splice(cep.indexOf(k), 1); adimBasla(); }
  }
  else if (a.t === 'kovala') { const k = hel[0]; k.yon = Math.atan2(O.x - k.x, -(O.z - k.z)); if (Math.hypot(k.x - O.x, k.z - O.z) < 5.5 && Math.abs(k.y - O.y) < 4) { if (a.sira >= a.p.length - 1) ileri(); else { const p = noktaP(a.p[++a.sira]); tost(KIM[a.id] + ': ' + a.s[a.sira - 1], 'dur'); parlat('#d9a0ff'); k.x = p.x; k.y = p.y; k.z = p.z; gecmis.length = 0; } } }
  else if (a.t === 'capa') { a.kalan -= dg; const bos = a.p.filter(p => !hel.some(n => !n.cepte && Math.hypot(n.x - p[0], n.z - p[1]) < 4)); a.say = 4 - bos.length; a.hd = bos.length ? { x: bos[0][0], z: bos[0][1], y: .15 } : null; if (!bos.length) { hel = []; ileri(); } else if (a.kalan <= 0) { tost('Çatlak genişledi! Zamanı durdurursan süre de durur.', 'kotu'); hel.forEach(n => { if (cep.includes(n)) cep.splice(cep.indexOf(n), 1); }); adimBasla(); } }
}
function gizliBak(a, dg) { // bekçiler: önlerini görürler, eğilince daha kısa mesafeden fark ederler, zaman durunca hiç görmezler
  if (dg > 0) { let g = 0; for (const k of hel) { const [x1, z1, x2, z2] = k.nob, hx = k.yo > 0 ? x2 : x1, hz = k.yo > 0 ? z2 : z1, dx = hx - k.x, dz = hz - k.z, u = Math.hypot(dx, dz), m = Math.min(u, k.hiz * dg); if (k.bek > 0) { k.bek -= dg; k.adim = 0; } else if (u < .3) { k.yo = -k.yo; k.bek = 1.4; } else { k.x += dx / u * m; k.z += dz / u * m; k.y = D.zemin(k.x, k.y + .5, k.z); k.yon += acifark(k.yon, Math.atan2(dx, -dz)) * Math.min(1, dg * 4); k.adim = .55; k.faz += dg * 5; }
    const ox = O.x - k.x, oz = O.z - k.z, d = Math.hypot(ox, oz), on = (ox * Math.sin(k.yon) - oz * Math.cos(k.yon)) / (d || 1), R = O.arac ? 22 : O.egil ? 5.5 : 12; if (d < (O.egil ? 1.6 : 2.6) || (d < R && on > .55 && ![.3, .5, .7, .85].some(t => D.dolu(k.x + ox * t, k.y + .4, k.z + oz * t, .1)))) { g = 1; k.soz = a.gor > .35 ? 'Kim var orada?!' : 'Hm?'; k.sozt = .6; } }
    a.gor = g ? a.gor + dg : Math.max(0, a.gor - dg * .6); if (a.gor > .85) { karart(); O.arac = null; const p = noktaP(a.bas); O.x = p.x; O.y = p.y; O.z = p.z; O.vy = 0; O.egil = 0; a.gor = 0; gecmis.length = 0; tost('Fark edildin! Eğil, arkalarından geç ya da zamanı durdur.', 'kotu'); return; } }
  if (Math.hypot(O.x - a.hd.x, O.z - a.hd.z) < a.r) ileri();
}
function dedeKoy() { if (!S.sonu2 || kisiler.some(k => k.id === 'dede' && k.tip === 'sabit')) return; kisiler.push({ tip: 'sabit', id: 'dede', ad: 'Deden', x: 6, z: 15, y: D.zemin(6, 1.5, 15), yon: PI * .9, faz: 0, adim: 0, sozt: 0, dur: 0, dusuk: 0, tur: 0, b: boya(['#6d5a3c', '#3c3a36', '#d6a27c', '#e4e4e4']), laf: ['Çay demledim, soğutma.', 'Saate iyi bak, ara sıra kur.', 'Bu telefonlar ne böyle, herkes avucuna bakıyor.', 'Bugün kimseyle tanıştın mı? Tanış, tanış.', 'Acele etme. Bak, ben ettim, on yıl ayakta kaldım.', 'Selin’i ara, unutma o da ailen.'] }); }
// ---------- gösterilecek hedef ----------
const isYaz = () => { const a = isSu(); if (!a) return ''; if (a.m) return a.t === 'yolcu' && !a.v.cepte ? a.hasta ? 'Hastayı kucağına al ya da ambulansla yanında dur' : 'Taksiyle yolcunun yanında dur' : a.t === 'iz' && a.yak ? 'Zamanı geri sar ve suçlunun üstüne bak' : a.t === 'foto' && !a.hazir ? a.m + (a.uz < 14 ? ' (geri çekil)' : ' (yaklaş, ortala)') : a.m + (a.t === 'tasi' ? ` (${a.say || 0}/${a.n})` : ''); return MESLEK[is.t].not; };
function hedefimiz() {
  const eh = ekHedef(); if (eh) return eh;
  if (yr && !yr.bit) { const q = yr.p[yr.i]; return { x: q[0], z: q[1], y: D.yer(q[0], q[1]), yrs: 1 }; }
  if (!is && S.bul && !S.ara) return S.bul;
  if (is) { const a = isSu(); if (!a) return null; if (a.t === 'yolcu') return a.v.cepte ? a.h : a.v; if (a.t === 'tasi') return a.el.some(n => n.cepte) ? a.h : a.el.find(n => !yakinH(n, a.h, a.r)) || a.h; if (a.t === 'yakala') return a.v.cepte ? null : a.v; if (a.t === 'iz') return a.b; return a.h || null; }
  const a = ad_; if (!a) return null; if (a.t === 'konus') return a.kisi; if (a.t === 'kurtar') return a.v.cepte ? null : a.v; if (a.t === 'kovala') return hel[0]; if (a.t === 'bin') return araclar.filter(v => tsAd(v) === a.k && !v.cepte && !v.trafik).sort((p, q) => uz2(p, O) - uz2(q, O))[0]; if (a.t === 'nesne') return a.el.some(n => n.cepte) ? a.hd : a.el.find(n => !yakinH(n, a.hd, a.r)) || a.hd; if (a.t === 'capa') return hel.some(n => n.cepte) ? a.hd : hel.find(n => !a.p.some(p => Math.hypot(n.x - p[0], n.z - p[1]) < 4)) || a.hd; return a.hd || null;
}
const hedefR = () => { if (yr && !yr.bit) return 9; const a = is ? isSu() : ad_; return a && a.r ? Math.min(a.r, 12) : 2.4; };
function gorevYazi() { const ey = eglYazi() || ekYazi(); if (ey) return ey; if (yr) { const t = (Date.now() - yr.bas) / 1000; return t < 0 ? ['Yarış', `Hazır ol: ${Math.ceil(-t)}`, 0] : yr.bit ? ['Yarış bitti', yr.l.map((r, i) => `${i + 1}. ${r.ad} ${r.s.toFixed(1)}`).join('  '), 0] : ['Yarış', `Kapı ${yr.i + 1}/${yr.p.length}  ·  ${t.toFixed(0)} sn`, 0]; } if (ebe) return [ebe.id === AG.ben ? 'Ebe sensin!' : `Ebe: ${kulAd(ebe.id)}`, ebe.id === AG.ben ? 'Birine dokun' : 'Yakalanma', Math.max(1, (ebe.son - Date.now()) / 1000)]; if (!is && S.bul && dostB(S.bul.id)) return ['Buluşma', `${dostB(S.bul.id).ad} seni bekliyor`, S.bul.t]; if (is) return [`${MESLEK[is.t].ad} · ${SEV[sevNo(is.t)][1]}`, isYaz(), is.kalan]; const a = ad_; if (!a || a.t === 'serbest') return S.hik.b >= BOL.length - 1 ? ['Serbest oyun', 'Canın ne isterse onu yap', 0] : null; if (!a.m) return null; return [`${S.hik.b + 1}. ${bolum().ad}`, a.m + (a.n > 1 ? ` (${Math.min(a.say, a.n)}/${a.n})` : a.t === 'capa' ? ` (${a.say}/4)` : a.t === 'tur' || a.t === 'halka' ? ` (${a.sira}/${a.p.length})` : a.t === 'gizli' && a.gor > .1 ? '  FARK EDİLİYORSUN!' : ''), a.sure ? a.kalan : 0]; }

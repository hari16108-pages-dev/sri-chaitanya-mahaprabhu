/**
 * SRI CHAITANYA MAHAPRABHU - Bhakti Yoga Application Logic
 * Linked to all 7 pillars of SRI CHAITANYA MAHAPRABHU
 */
(function () {
  'use strict';

  const PORTAL_URL = 'https://hari16108.pages.dev/';
  const TILAK_SVG = '<svg class="tilak-svg text-amber" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2.2C6.9 5.5 7 9.6 8.3 12.8c.5 1.1 1.4 1.6 2.5 1.7V4.2c-1-.7-2-1.4-3-2zm8.4 0c-1 .6-2 1.3-3 2v10.3c1.1-.1 2-.6 2.5-1.7 1.3-3.2 1.4-7.3.5-10.6zM12 14.3c-1.8 1.5-2.6 3.7-1.6 6.2.4 1 1.1 1.8 1.6 2.3.5-.5 1.2-1.3 1.6-2.3 1-2.5.2-4.7-1.6-6.2z"/></svg>';
  const JAPA_BEADS_SVG = '<svg class="japa-beads-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5" fill="none" stroke="rgba(255,248,220,0.45)" stroke-width="0.9"/><path d="M12 1.2c-.9 1.2-1.4 2.2-1.1 3h2.2c.3-.8-.2-1.8-1.1-3z" fill="#fde047"/><circle cx="12" cy="5.6" r="1.95" fill="#f59e0b" stroke="#7c2d12" stroke-width="0.5"/><circle cx="15.3" cy="6.6" r="1.35" fill="currentColor"/><circle cx="18.0" cy="8.9" r="1.35" fill="currentColor"/><circle cx="19.3" cy="12.1" r="1.35" fill="currentColor"/><circle cx="19.0" cy="15.5" r="1.35" fill="currentColor"/><circle cx="17.1" cy="18.5" r="1.35" fill="currentColor"/><circle cx="14.0" cy="20.4" r="1.35" fill="currentColor"/><circle cx="10.0" cy="20.4" r="1.35" fill="currentColor"/><circle cx="6.9" cy="18.5" r="1.35" fill="currentColor"/><circle cx="5.0" cy="15.5" r="1.35" fill="currentColor"/><circle cx="4.7" cy="12.1" r="1.35" fill="currentColor"/><circle cx="6.0" cy="8.9" r="1.35" fill="currentColor"/><circle cx="8.7" cy="6.6" r="1.35" fill="currentColor"/></svg>';
  const TULASI_SVG = '<svg class="tulasi-plant-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8v6.5M9.5 3.6l1.3 4.2M14.5 3.6l-1.3 4.2" stroke="#d9f99d" stroke-width="1.15" stroke-linecap="round"/><circle cx="12" cy="2" r="0.85" fill="#fde047"/><path d="M12 6.5v9.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12 8.2C9.5 6.8 6.8 7.4 6 9.3c2.2.8 4.4.4 6-1.1z" fill="currentColor"/><path d="M12 8.2c2.5-1.4 5.2-.8 6 1.1-2.2.8-4.4.4-6-1.1z" fill="currentColor"/><path d="M12 11.4c-3.1-1.3-6.4-.4-7.4 1.8 2.6 1.1 5.4.5 7.4-1.8z" fill="currentColor"/><path d="M12 11.4c3.1-1.3 6.4-.4 7.4 1.8-2.6 1.1-5.4.5-7.4-1.8z" fill="currentColor"/><path d="M8.3 17.9h7.4l-.7 3.9H9z" fill="#d97706"/></svg>';

  function renderSymbolIconHtml(iconKey) {
    if (iconKey === 'tilak') return TILAK_SVG;
    if (iconKey === 'beads') return '<img src="icons/chanting-beads-icon.png" alt="Chanting Beads" class="tab-custom-img-icon">';
    if (iconKey === 'tulasi') return '<img src="icons/tulasi-exact-icon.png" alt="Tulasi" class="tab-custom-img-icon">';
    if (iconKey === 'gita') return '<img src="icons/bhagavad-gita-icon.png" alt="Bhagavad-gita As It Is" class="tab-custom-img-icon">';
    if (iconKey === 'kirtan') return '<img src="icons/hare-krishna-kirtan-icon.png" alt="Hare Krishna Kirtan" class="tab-custom-img-icon">';
    if (iconKey === 'iskcon-vrindavan') return '<img src="icons/iskcon-vrindavan-icon.png" alt="ISKCON Vrindavan" class="tab-custom-img-icon">';
    if (iconKey === 'radha-krishna') return '<img src="icons/radha-krishna-icon.png" alt="Sri Radha Krishna" class="tab-custom-img-icon">';
    if (iconKey === 'iskcon-chennai') return '<img src="icons/iskcon-chennai-icon.png" alt="ISKCON Chennai Temple" class="tab-custom-img-icon">';
    if (iconKey === 'prabhupada') return '<img src="icons/prabhupada-chanting-icon.png" alt="Srila Prabhupada Chanting" class="tab-custom-img-icon">';
    return `<i class="fa-solid ${iconKey}"></i>`;
  }
  const VIEW_SECTIONS = ['home', 'maha-mantra', 'ekadasi', 'tulasi-arati', 'vigraha-puja', 'sravanam', 'kirtanam', 'iskcon'];

  // =========================================================================
  // 1. AUTHENTIC DEVOTIONAL YOGA DATA
  // =========================================================================
  const EKADASI_LIST = [
    { name: 'Utpanna Ekadasi', tamil: 'உத்பன்னா ஏகாதசி', month: 'Margasirsha (Nov–Dec)', paksha: 'Krishna', desc: 'Appearance of Sri Ekadasi Devi from Lord Vishnu to slay demon Mura; root of all Ekadasi vratas.', link: 'https://www.iskcondesiretree.com/page/utpanna-ekadasi' },
    { name: 'Mokshada Ekadasi', tamil: 'மோக்ஷதா ஏகாதசி', month: 'Margasirsha (Nov–Dec)', paksha: 'Shukla', desc: 'Auspicious Gita Jayanti day when Lord Sri Krishna spoke Bhagavad-gita to Arjuna on Kurukshetra.', link: 'https://www.iskcondesiretree.com/page/mokshada-ekadasi' },
    { name: 'Saphala Ekadasi', tamil: 'சபலா ஏகாதசி', month: 'Pausa (Dec–Jan)', paksha: 'Krishna', desc: 'Grants success in devotional life; narrated to Yudhisthira Maharaja concerning Prince Lumpaka.', link: 'https://www.iskcondesiretree.com/page/saphala-ekadasi' },
    { name: 'Putrada Ekadasi', tamil: 'புத்ராதா ஏகாதசி', month: 'Pausa (Dec–Jan)', paksha: 'Shukla', desc: 'Glories of the Pausa Shukla Ekadasi explained by Lord Sri Krishna to King Yudhisthira.', link: 'https://www.iskcondesiretree.com/page/putrada-ekadasi' },
    { name: 'Sat-tila Ekadasi', tamil: 'சத்-திலா ஏகாதசி', month: 'Magha (Jan–Feb)', paksha: 'Krishna', desc: 'Dalbhya Risi & Pulastya Muni dialogue on six auspicious uses of sesame seeds & charity in Magha.', link: 'https://www.iskcondesiretree.com/page/sat-tila-ekadasi' },
    { name: 'Bhaimi (Jaya) Ekadasi', tamil: 'பைமி (ஜயா) ஏகாதசி', month: 'Magha (Jan–Feb)', paksha: 'Shukla', desc: 'Observed with great devotion; frees one from ghostly existence and celebrates Varaha Dvadasi & Nityananda Trayodasi nearby.', link: 'https://www.iskcondesiretree.com/page/bhaimi-ekadasi' },
    { name: 'Vijaya Ekadasi', tamil: 'விஜய ஏகாதசி', month: 'Phalguna (Feb–Mar)', paksha: 'Krishna', desc: 'Observed by Lord Rama before crossing the ocean to Lanka; bestows spiritual victory.', link: 'https://www.iskcondesiretree.com/page/vijaya-ekadasi' },
    { name: 'Amalaki Vrata Ekadasi', tamil: 'அமலகி ஏகாதசி', month: 'Phalguna (Feb–Mar)', paksha: 'Shukla', desc: 'King Mandhata & Vasistha Muni narration glorifying worship beneath the sacred Amalaki tree.', link: 'https://www.iskcondesiretree.com/page/amalaki-ekadasi' },
    { name: 'Papamocani Ekadasi', tamil: 'பாபமோசினி ஏகாதசி', month: 'Chaitra (Mar–Apr)', paksha: 'Krishna', desc: 'Destroys all past sinful reactions; celebrated with chanting HARE KRISHNA MAHA MANTRA.', link: 'https://www.iskcondesiretree.com/page/papamocani-ekadasi' },
    { name: 'Kamada Ekadasi', tamil: 'காமதா ஏகாதசி', month: 'Chaitra (Mar–Apr)', paksha: 'Shukla', desc: 'Described by Sri Suta Gosvami; removes all obstacles and fulfills pure devotional desires.', link: 'https://www.iskcondesiretree.com/page/kamada-ekadasi' },
    { name: 'Varuthini Ekadasi', tamil: 'வரூதினி ஏகாதசி', month: 'Vaisakha (Apr–May)', paksha: 'Krishna', desc: 'Protects the devotee from misfortune; closely connected with Aksaya Tritiya & Chandana Yatra.', link: 'https://www.iskcondesiretree.com/page/varuthini-ekadasi' },
    { name: 'Mohini Ekadasi', tamil: 'மோகினி ஏகாதசி', month: 'Vaisakha (Apr–May)', paksha: 'Shukla', desc: 'Revealed by Sri Krishna to Yudhisthira; liberates one from illusion and material entanglement.', link: 'https://www.iskcondesiretree.com/page/mohini-ekadasi' },
    { name: 'Apara Ekadasi', tamil: 'அபரா ஏகாதசி', month: 'Jyestha (May–Jun)', paksha: 'Krishna', desc: 'Bestows unlimited spiritual merit; precedes Srila Vrindavana Dasa Thakura Appearance.', link: 'https://www.iskcondesiretree.com/page/apara-ekadasi' },
    { name: 'Pandava Nirjala Ekadasi', tamil: 'பாண்டவ நிர்ஜலா ஏகாதசி', month: 'Jyestha (May–Jun)', paksha: 'Shukla', desc: 'Bhimasena & Srila Vyasadeva: observing this single waterless fast grants the merit of all 24 Ekadasis!', link: 'https://www.iskcondesiretree.com/page/pandava-nirjala-ekadasi' },
    { name: 'Yogini Ekadasi', tamil: 'யோகினி ஏகாதசி', month: 'Asadha (Jun–Jul)', paksha: 'Krishna', desc: 'Destroys severe sins and ailments; narrated by Sri Krishna for deep purification.', link: 'https://www.iskcondesiretree.com/page/yogini-ekadasi' },
    { name: 'Sayana (Padma) Ekadasi', tamil: 'சயன (பத்ம) ஏகாதசி', month: 'Asadha (Jun–Jul)', paksha: 'Shukla', desc: 'Deva-sayani Ekadasi marking the beginning of the four sacred Chaturmasya months.', link: 'https://www.iskcondesiretree.com/page/sayana-ekadasi' },
    { name: 'Kamika Ekadasi', tamil: 'காமிகா ஏகாதசி', month: 'Sravana (Jul–Aug)', paksha: 'Krishna', desc: 'Lord Hari is worshiped with Tulasi leaves; grants liberation equal to bathing at holy tirthas.', link: 'https://www.iskcondesiretree.com/page/kamika-ekadasi' },
    { name: 'Pavitropana (Putrada) Ekadasi', tamil: 'பவித்ரோபனா ஏகாதசி', month: 'Sravana (Jul–Aug)', paksha: 'Shukla', desc: 'Observed during Radha-Govinda Jhulan Yatra; purifies the heart in devotional service.', link: 'https://www.iskcondesiretree.com/page/pavitropana-ekadasi-1' },
    { name: 'Annada (Aja) Ekadasi', tamil: 'அன்னதா (அஜா) ஏகாதசி', month: 'Bhadrapada (Aug–Sep)', paksha: 'Krishna', desc: 'Narrated by Sri Krishna to Yudhisthira; even King Harishchandra regained his kingdom by this vrata.', link: 'https://www.iskcondesiretree.com/page/aja-ekadasi' },
    { name: 'Parsva (Vamana) Ekadasi', tamil: 'பார்ஸ்வ (வாமன) ஏகாதசி', month: 'Bhadrapada (Aug–Sep)', paksha: 'Shukla', desc: 'Honors Lord Vamanadeva when Lord Vishnu turns on His side during Chaturmasya.', link: 'https://www.iskcondesiretree.com/page/parsva-ekadasi' },
    { name: 'Indira Ekadasi', tamil: 'இந்திரா ஏகாதசி', month: 'Asvina (Sep–Oct)', paksha: 'Krishna', desc: 'Delivers one’s ancestors to the spiritual world when performed with devotion.', link: 'https://www.iskcondesiretree.com/page/indira-ekadasi' },
    { name: 'Papankusa Ekadasi', tamil: 'பாபாங்குசா ஏகாதசி', month: 'Asvina (Sep–Oct)', paksha: 'Shukla', desc: 'Followed by Fourth Month of Chaturmasya, Sri Krishna Saradiya Rasayatra & Gopastami.', link: 'https://www.iskcondesiretree.com/page/pasankusa-ekadasi' },
    { name: 'Rama Ekadasi', tamil: 'ரமா ஏகாதசி', month: 'Kartika (Oct–Nov)', paksha: 'Krishna', desc: 'Observed in auspicious Kartika (Damodara) month right before Dipavali / Dipa Dana.', link: 'https://www.iskcondesiretree.com/page/rama-ekadasi' },
    { name: 'Utthana (Haribodhini) Ekadasi', tamil: 'உத்தான (ஹரிபோதினி) ஏகாதசி', month: 'Kartika (Oct–Nov)', paksha: 'Shukla', desc: 'Lord Brahma to Narada Muni: concludes Chaturmasya, marks Tulasi-Saligrama Vivaha & Bhisma Pancaka.', link: 'https://www.iskcondesiretree.com/page/utthana-ekadasi' },
    { name: 'Padmini Ekadasi', tamil: 'பத்மினி ஏகாதசி', month: 'Purushottama (Adhika Masa)', paksha: 'Shukla', desc: 'Special Ekadasi occurring during the extra leap-year month (Purushottama Masa).', link: 'https://www.iskcondesiretree.com/page/padmini-ekadasi' },
    { name: 'Parama Ekadasi', tamil: 'பரம ஏகாதசி', month: 'Purushottama (Adhika Masa)', paksha: 'Krishna', desc: 'Story of Sumedha & Pavitra instructed by Kaundinya Muni — bestows attainment of Vishnuloka.', link: 'https://www.iskcondesiretree.com/page/parama-ekadasi' },
    { name: 'Ekadasi Summary & Science', tamil: 'ஏகாதசி விரதத்தின் அறிவியல் & சாதுர்மாஸ்யம்', month: 'All Year + Chaturmasya', paksha: 'Summary', desc: 'Scientific significance of Ekadasi fasting, special prasadam, ulcer/acidity diet guidance & Chaturmasya vows.', link: 'https://www.drikpanchang.com/vaishnava/vaishnava-ekadashi-list.html' }
  ];

  const DAMODARASTAKAM_VERSES = [
    { v: 1, title: 'Verse 1 — Baby Krishna Running From Mother Yasoda', english: 'To the Supreme Lord, whose form is the embodiment of eternal existence, knowledge, and bliss, whose shark-shaped earrings are swinging to and fro, who is beautifully shining in the divine realm of Gokula, who due to the offense of breaking the pot of yogurt was quickly running from Mother Yasoda, and who was caught from behind by her — to that Supreme Lord Sri Damodara I offer my humble obeisances.', tamil: 'பூரண அறிவும் ஆனந்தமும் நிறைந்த நித்திய ரூபத்தில் வீற்றிருக்கும் முழுமுதற் கடவுளை நான் வணங்குகின்றேன். சுரா மீனின் வடிவிலுள்ள காதணிகள் ஆட, கோகுலத்தில் ஜொலித்து, அன்னை யசோதையைக் கண்ட பயத்தால் மர உரலிலிருந்து இறங்கி வேகமாக ஓடுகிறார்.' },
    { v: 2, title: 'Verse 2 — Lotus Eyes & Pearl Necklace', english: 'Seeing the whipping stick in His mother’s hand, He is crying and rubbing His eyes again and again with His two lotus hands. His eyes are filled with fear, and the necklace of pearls around His neck, which is marked with three lines like a conchshell, is shaking because of His quick breathing due to crying. To this Supreme Lord, Sri Damodara, whose belly is bound not with ropes but with His mother’s pure love, I offer my humble obeisances.', tamil: 'அன்னையின் கரங்களில் இருந்த கோலைக் கண்ட அவர் அழுதபடி தாமரைக் கரங்களைக் கொண்டு பயம் நிறைந்த கண்களைக் கசக்குகிறார். அவரது கழுத்தில் முத்து மணி மாலை விம்மி அழுவதனால் அசைகின்றது; பக்தியால் மட்டுமே கட்டப்பட்டவர்!' },
    { v: 3, title: 'Verse 3 — Conquered Only By Pure Devotion', english: 'By such childhood pastimes as this He is drowning the inhabitants of Gokula in pools of ecstasy, and is revealing to those devotees who are absorbed in knowledge of His supreme majesty and opulence that He is only conquered by devotees whose pure love is imbued with intimacy and is free from all conceptions of awe and reverence.', tamil: 'அத்தகு பால்ய லீலைகளினால் கோகுலவாசிகளை ஆனந்தக் கடலில் மூழ்கடிக்கின்றார். மதிப்பு மரியாதையைக் கடந்த நெருக்கமான தூய பக்தர்களால் மட்டுமே தன்னை வெல்ல முடியும் என்பதை இதன் மூலம் வெளிப்படுத்துகிறார்.' },
    { v: 4, title: 'Verse 4 — Longing Only For Bala-Gopala Form', english: 'O Lord, although You are able to give all kinds of benedictions, I do not pray to You for the boon of impersonal liberation, nor the highest liberation of eternal life in Vaikuntha, nor any other boon. O Lord, I simply wish that this form of Yours as Bala-Gopala in Vrindavana may ever be manifest in my heart, for what is the use to me of any other boon besides this?', tamil: 'வரம் நல்குவோரில் சிறந்தவரான எம்பெருமானே, அரூப முக்தியோ வைகுண்ட பிராப்தியோ நான் வேண்டுவதில்லை; விருந்தாவனத்தில் உள்ள உமது பால கோபால ரூபம் என் மனதில் எப்போதும் பதிந்திருக்க வேண்டும் என்பதே எனது ஒரே விருப்பம்.' },
    { v: 5, title: 'Verse 5 — Lotus Face Kissed By Mother Yasoda', english: 'O Lord, Your lotus face, which is encircled by locks of soft black hair tinged with red, is kissed again and again by Mother Yasoda, and Your lips are reddish like the bimba fruit. May this beautiful vision of Your lotus face be ever manifest in my heart. Thousands and thousands of other benedictions are of no use to me.', tamil: 'செம்மை கலந்த மிருதுவான கருமை நிற சுருள் கூந்தலால் சூழப்பட்டுள்ள தங்களின் தாமரைத் திருமுகம் அன்னை யசோதையினால் மீண்டும் மீண்டும் முத்தமிடப்படுகிறது; இத்தாமரைத் திருமுகம் எப்போதும் என் மனதில் தோன்றுவதாக.' },
    { v: 6, title: 'Verse 6 — Deliver Us From Material Ocean', english: 'O Supreme Godhead, I offer my obeisances unto You. O Damodara! O Ananta! O Vishnu! O master! O my Lord, be pleased upon me. By showering Your glance of mercy upon me, deliver this poor ignorant fool who is immersed in an ocean of worldly sorrows, and become visible to my eyes.', tamil: 'முழுமுதற் கடவுளே! ஓ தாமோதரா! ஓ அனந்தா! ஓ விஷ்ணு! கருணை மிகுந்த தங்களது பார்வையை என்மேல் பொழிந்து, பௌதிகத் துன்பக் கடலில் மூழ்கியிருக்கும் என்னை விடுவியுங்கள்; எனது கண்களுக்குக் காட்சி தாருங்கள்.' },
    { v: 7, title: 'Verse 7 — Deliverance of Nalakuvara & Manigriva', english: 'O Lord Damodara, just as the two sons of Kuvera — Manigriva and Nalakuvara — were delivered from the curse of Narada and made into great devotees by You in Your form as a baby tied with rope to a wooden grinding mortar, in the same way, please give to me Your own prema-bhakti. I only long for this and have no desire for any kind of liberation.', tamil: 'மர உரலில் கயிற்றால் கட்டப்பட்டுள்ள தங்களால் குபேரனின் இரு மகன்களும் நாரதரின் சாபத்திலிருந்து விடுபட்டு மாபெரும் பக்தர்களாயினர். அதுபோன்ற பிரேம பக்தியை எனக்கும் கொடுங்கள்!' },
    { v: 8, title: 'Verse 8 — Obeisances to Belly, Rope & Srimati Radharani', english: 'O Lord Damodara, I first of all offer my obeisances to the brilliantly effulgent rope which binds Your belly. I then offer my obeisances to Your belly, which is the abode of the entire universe. I humbly bow down to Your most beloved Srimati Radharani, and I offer all obeisances to You, the Supreme Lord, who displays unlimited pastimes.', tamil: 'உமது வயிற்றைக் கட்டியுள்ள ஒளிவிடும் கயிற்றுக்கும், முழுப் பிரபஞ்சத்தின் இருப்பிடமான உம் வயிற்றிற்கும், உமக்கு மிகவும் பிரியமான ஸ்ரீமதி ராதாராணிக்கும், அளவில்லா லீலைகள் புரியும் தாமோதரருக்கும் எனது நமஸ்காரங்கள்.' }
  ];

  const SRAVANAM_BOOKS = [
    { title: 'Bhagavad-gita As It Is (Chapters 1–18)', tamil: 'ஸ்ரீமத் பகவத் கீதை (உண்மையுருவில்)', cat: 'gita', desc: 'Complete 18 Chapters from Arjuna Vishada Yoga to Moksha Sanyasa Yoga with purports by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada.', url: 'https://vedabase.io/en/library/bg/' },
    { title: 'Srimad-Bhagavatam (Cantos 1–10)', tamil: 'ஸ்ரீமத் பாகவதம் (10 காண்டங்கள்)', cat: 'bhagavatam', desc: 'Canto 1 Creation, Canto 2 Cosmic Manifestation, Canto 3 Status Quo, Canto 4–9, and Canto 10 The Summum Bonum (archived in the yoga).', url: 'https://vedabase.io/en/library/sb/' },
    { title: 'Sri Caitanya-caritamrta (Adi, Madhya & Antya)', tamil: 'ஸ்ரீ சைதன்ய சரிதாம்ருதம்', cat: 'cc', desc: 'Complete life and teachings of Sri Chaitanya Mahaprabhu by Srila Krishnadasa Kaviraja Goswami with Prabhupada purports.', url: 'https://vedabase.io/en/library/cc/' },
    { title: 'KRSNA: The Supreme Personality of Godhead (Vol 1 & 2)', tamil: 'கிருஷ்ணா (பாகம் 1 & 2)', cat: 'books', desc: 'Summary study of Tenth Canto of Srimad-Bhagavatam — Vrindavan, Mathura & Dvaraka pastimes.', url: 'https://vedabase.io/en/library/kb/' },
    { title: 'Sri Isopanisad', tamil: 'ஸ்ரீ ஈசோபநிஷத்', cat: 'books', desc: 'The knowledge that brings one nearer to the Supreme Personality of Godhead, Krsna.', url: 'https://vedabase.io/en/library/iso/' },
    { title: 'The Nectar of Devotion', tamil: 'பக்தி ரசாம்ருத சிந்து', cat: 'books', desc: 'Complete science of Bhakti-yoga summarized from Srila Rupa Goswami’s Bhakti-rasamrta-sindhu.', url: 'https://vedabase.io/en/library/nod/' },
    { title: 'The Nectar of Instruction (Upadesamrta)', tamil: 'உபதேசாம்ருதம்', cat: 'books', desc: '11 essential verses by Srila Rupa Goswami guiding steady spiritual advancement.', url: 'https://vedabase.io/en/library/noi/' },
    { title: 'Teachings of Lord Caitanya & Queen Kunti', tamil: 'சைதன்ய மஹாபிரபு போதனைகள்', cat: 'books', desc: 'Includes Narada-bhakti-sutra, Mukunda-mala-stotra, Science of Self Realization, Raja-Vidya, Beyond Birth and Death & 15+ titles.', url: 'https://prabhupadabooks.com/' },
    { title: 'ISKCON Tamil Gita & Jagat Sakshi Das Lectures', tamil: 'தமிழ் கீதா வகுப்புகள் & சொற்பொழிவுகள்', cat: 'classes', desc: 'Includes Advance Class (BG Ch. 2, Narada Appearance, Rama Avatar), Balabhadra Caitanya Das & Jagat Sakshi Das talks (Vrindavan-Puri-Navadwipa, Bhisma Pancaka).', url: 'https://www.youtube.com/watch?v=zhg_Es9DwKk' },
    { title: 'GitaDaily — Daily Bhagavad-gita Reflections', tamil: 'கீதா டெய்லி சிந்தனைகள்', cat: 'gita', desc: 'Daily Bhagavad-gita reflections, verse insights, and practical wisdom by H.G. Chaitanya Charan Das (gitadaily.com).', url: 'https://gitadaily.com/' },
    { title: 'The Spiritual Scientist — Vedic Wisdom & Science', tamil: 'தி ஸ்பிரிச்சுவல் சயின்டிஸ்ட்', cat: 'classes', desc: 'Bridge between modern science & spirituality, mind management, and audio Q&As by H.G. Chaitanya Charan Das (thespiritualscientist.com).', url: 'https://www.thespiritualscientist.com/' }
  ];

  const KIRTANAM_SONGS = [
    {
      title: '1. Sri Pancha-Tattva & HARE KRISHNA MAHA MANTRA',
      subtitle: 'Chanted before every Kirtan & Japa round',
      lyrics: 'jaya sri-krsna-caitanya prabhu-nityananda\nsri-advaita gadadhara srivasadi-gaura-bhakta-vrnda\n\nHare Krishna Hare Krishna Krishna Krishna Hare Hare\nHare Rama Hare Rama Rama Rama Hare Hare'
    },
    {
      title: '2. Sri Sri Gurvastakam (Mangala Arati)',
      subtitle: 'Samsara-davanala-lidha-loka — Srila Visvanatha Cakravarti Thakura',
      lyrics: 'samsara-davanala-lidha-loka-tranaya karunya-ghanaghanatvam\npraptasya kalyana-gunarnavasya vande guroh sri-caranaravindam'
    },
    {
      title: '3. Sri Guru Carana Padma',
      subtitle: 'Srila Narottama Dasa Thakura — Morning & Guru Puja',
      lyrics: 'sri-guru-carana-padma, kevala-bhakati-sadma,\nbando mui savadhana mate\njahara prasade bhai, e bhava toriya jai,\nkrsna-prapti hoy jaha ha’te'
    },
    {
      title: '4. Sri Gaura Arati (Jaya Jaya Goracander)',
      subtitle: 'Srila Bhaktivinoda Thakura — Evening Sandhya Arati',
      lyrics: 'jaya jaya goracander arotiko sobha\njahnavi-tata-vane jaga-mana-lobha\ndaksine nitaicand, bame gadadhara\nnikate advaita, srinivasa chatra-dhara'
    },
    {
      title: '5. Sri Narasimha Pranama & Prayer',
      subtitle: 'Namas te Narasimhaya — Protection of Devotees',
      lyrics: 'namas te narasimhaya prahladahlada-dayine\nhiranyakasipor vaksah-sila-tanka-nakhalaye\nito nrsimhah parato nrsimho yato yato yami tato nrsimhah'
    },
    {
      title: '6. Sri Sri Siksastaka (Verse 1)',
      subtitle: 'Lord Sri Chaitanya Mahaprabhu — The 8 Golden Instructions',
      lyrics: 'ceto-darpana-marjanam bhava-maha-davagni-nirvapanam\nsreyah-kairava-candrika-vitaranam vidya-vadhu-jivanam\nanandambudhi-vardhanam prati-padam purnamrtasvadanam\nsarvatma-snapanam param vijayate sri-krsna-sankirtanam'
    },
    {
      title: '7. Sri Madhurastakam',
      subtitle: 'Srila Vallabhacarya — Everything about Sri Krishna is Sweet',
      lyrics: 'adharam madhuram vadanam madhuram nayanam madhuram hasitam madhuram\nhrdayam madhuram gamanam madhuram madhuradhipater akhilam madhuram'
    }
  ];

  const ITG_BHAJAN_LINKS = [
    { label: 'Agnidev Das — Hare Krishna Kirtan 1', tamil: 'அக்னி தேவ் ஹரே கிருஷ்ணா 1 (Agnidev Das)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAaDUZW-JNbu7NOTg?e=bPygzG' },
    { label: 'Agnidev Das — Hare Krishna Kirtan 2', tamil: 'அக்னி தேவ் ஹரே கிருஷ்ணா 2', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAZBBVxCBorxQHptg?e=e7GoW0' },
    { label: 'Agnidev Das — Dasanama Sankirtan', tamil: 'அக்னிதேவ தசநாம சங்கீர்த்தன்', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAd9SkIk1cmImDkMA?e=BuBlEC' },
    { label: 'Sri Narasimha Arati (Audio)', tamil: 'நரசிம்ம ஆரத்தி (Narasimha Arati)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAeTqaSzD6cARMvCA?e=iaYtwj' },
    { label: 'Sri Madhurastakam (Audio)', tamil: 'மதுராஷ்டகம் (Madhurastakam)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAfr411JgaGFI6DAw?e=uTsdq5' },
    { label: 'HH Lokanath Swami — Hare Krishna Kirtan', tamil: 'லோக்நாத் சுவாமி ஹரே கிருஷ்ணா (HH Lokanath Swami)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAgkYyLsd77qWoJfQ?e=HbHMWv' },
    { label: 'Divine Hare Krishna Maha Mantra (Audio)', tamil: 'தெய்வீக ஹரே கிருஷ்ணா மஹா மந்திரம்', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAjq71VcyYfoqVGoA?e=3cC24v' },
    { label: 'Blissful Hare Krishna Maha Mantra (Audio)', tamil: 'பேரின்ப ஹரே கிருஷ்ணா மஹா மந்திரம்', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAitqyJ3lW7WFczNQ?e=pirDzk' },
    { label: 'Sri Sri Siksastakam (Audio)', tamil: 'சிக்ஷாஷ்டகம் (Siksastakam)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAcMUdfPNV-nVNZig?e=FSohkq' },
    { label: 'Sri Damodarastakam (Audio)', tamil: 'ஸ்ரீ தாமோதராஷ்டகம் (Sri Damodarastakam)', url: 'https://1drv.ms/u/s!AldMX_gQejqImaAhh5FZuBTWYzq-Rw?e=z4g4Un' }
  ];

  const DARSHAN_GALLERY = [
    { src: 'images/iskcon-chennai-temple.jpg', title: 'ISKCON Chennai Temple (Evening)', sub: 'Sri Sri Radha Krishna Mandir, Akkarai ECR' },
    { src: 'images/radha-krishna-vigraha.jpg', title: 'Sri Sri Radha Krishna Rasabihari', sub: 'ISKCON Chennai Carved Teakwood Altar' },
    { src: 'images/srila-prabhupada-chanting.jpg', title: 'Srila Prabhupada Chanting Japa', sub: 'Offering Hare Krishna Maha Mantra to the World' },
    { src: 'images/tulasi-maharani-devi.jpg', title: 'Srimati Tulasi Maharani (Vrinda Devi)', sub: 'Beloved of Lord Krishna & Bestower of Bhakti' },
    { src: 'images/tulasi-maharani-vrindavan.jpg', title: 'Sacred Tulasi Vrindavan Mancha', sub: 'Daily Tulasi Arati & Parikrama' },
    { src: 'images/srila-prabhupada-vyasasana.jpg', title: 'Srila Prabhupada on Vyasasana', sub: 'Founder-Acharya of ISKCON' },
    { src: 'images/chaitanya-mahaprabhu.jpg', title: 'Sri Chaitanya Mahaprabhu Sankirtana', sub: 'Pancha-Tattva in Navadvipa' },
    { src: 'images/gaur-nitai.jpg', title: 'Sri Sri Gaura Nitai', sub: 'Most Merciful Incarnations' },
    { src: 'images/radha-madhava-mayapur.jpg', title: 'Sri Sri Radha Madhava & Ashta Sakhis', sub: 'ISKCON Sri Mayapur Dhama' },
    { src: 'images/radha-madhava.jpg', title: 'Sri Sri Radha Madhava Darshan', sub: 'Festive Flower Decoration' },
    { src: 'images/lotus-feet.jpg', title: 'Lotus Feet of Srimati Radharani', sub: 'ISKCON NVCC Pune' },
    { src: 'images/krishna-chaitanya-lila.jpg', title: 'Radha-Krishna & Mahaprabhu Lila', sub: 'Abhinna Chaitanya-Krishna' },
    { src: 'images/bhagavad-gita.jpg', title: 'Srimad Bhagavad-gita Yatharoop', sub: 'Kurukshetra Arjuna & Sri Krishna' },
    { src: 'images/flute-krishna.jpg', title: 'Vamsi-dhara Sri Krishna', sub: 'Vrindavan Yamuna Bank' },
    { src: 'images/krishna-balarama.jpg', title: 'Sri Krishna Balarama', sub: 'Vrindavan Pastimes' },
    { src: 'images/puri-jagannath.jpg', title: 'Sri Jagannatha Baladeva Subhadra', sub: 'Jagannatha Puri Dhama' },
    { src: 'images/govardhan-lila.jpg', title: 'Sri Giriraja Govardhana Lila', sub: 'Sri Krishna Lifting Govardhan Hill' },
    { src: 'images/iskcon-chennai-facade.jpg', title: 'ISKCON Chennai Sri Sri Radha Krishna Temple', sub: 'Akkarai East Coast Road, Chennai' },
    { src: 'images/iskcon-vrindavan.jpg', title: 'ISKCON Vrindavan (Krishna Balarama Mandir)', sub: 'Sri Vrindavana Dhama' },
    { src: 'images/tulasi-japa-beads.jpg', title: '108 Tulasi Wood Chanting Beads', sub: 'Sacred Japa Mala for Hare Krishna Maha Mantra' },
    { src: 'images/tulasi-exact-plant.jpg', title: 'Sacred Tulasi Plant & Manjari Blossoms', sub: 'Srimati Tulasi Devi Leaves & Blossoms' },
    { src: 'images/hare-krishna-kirtan.jpg', title: 'Hare Krishna Maha Mantra Kirtan', sub: 'Congregational Sankirtana in Vrindavan' },
    { src: 'images/astaprahar-kirtan.jpg', title: 'Astaprahar Hare Krishna Kirtanam', sub: 'Devotees chanting with Mridanga & Kartals' }
  ];

  // =========================================================================
  // 2. SINGLE-VIEW NAVIGATION, 3D SUBPAGE DROPDOWNS, WHEEL SCROLL & THEME
  // =========================================================================
  const SECTION_SUBPAGES = {
    'home': {
      title: 'Home Subpages',
      items: [
        { title: 'Overview & Japa Player', sub: 'Main welcome banner & 108-bead quick actions', icon: 'iskcon-chennai', grad: 'drop-home', section: 'home', scrollId: 'home' },
        { title: '7-Pillar 3D Flip Hub', sub: 'Interactive 3D cards for every pillar', icon: 'fa-compass', grad: 'drop-iskcon', section: 'home', scrollId: 'home-swiggy-hub' },
        { title: 'Sacred Darshan Frame', sub: 'Daily deity Darshan showcase in ISKCON hub', icon: 'fa-images', grad: 'drop-kirtanam', section: 'iskcon', scrollId: 'darshan-gallery-grid' }
      ]
    },
    'maha-mantra': {
      title: '1. HARE KRISHNA MAHA MANTRA Subpages',
      items: [
        { title: 'Offline Tap-to-Chant Japa', sub: '108-bead mala, Srila Prabhupada audio & log', icon: 'beads', grad: 'drop-mantra', section: 'maha-mantra', scrollId: 'japa-counter-panel' },
        { title: 'Srila Prabhupada Chanting Darshan', sub: 'Sacred Srila Prabhupada chanting pictures & icons', icon: 'prabhupada', grad: 'drop-home', section: 'maha-mantra', scrollId: 'prabhupada-chanting-showcase' },
        { title: 'Mantra Glories & 10 Offenses', sub: 'Nama calculation & Dasaparadha guide', icon: 'fa-sparkles', grad: 'drop-home', section: 'maha-mantra', scrollId: 'mm-glories-card' },
        { title: 'How to Chant (Step-by-Step)', sub: '7 steps, no-mala finger chart & video links', icon: 'fa-hands-praying', grad: 'drop-tulasi', section: 'maha-mantra', mmTab: 'tamil-guide' },
        { title: 'Sri Siksastakam (8 Verses)', sub: 'English purports by Srila Prabhupada', icon: 'fa-scroll', grad: 'drop-ekadasi', section: 'maha-mantra', mmTab: 'siksastakam' },
        { title: 'Vedic Quotes (9 Slokas)', sub: 'Kali-santarana, Srimad-Bhagavatam & Gita', icon: 'fa-book-bible', grad: 'drop-vigraha', section: 'maha-mantra', mmTab: 'vedic-verses' },
        { title: 'English Japa Library (84+)', sub: 'Complete OneNote teachings & Q&A archive', icon: 'fa-newspaper', grad: 'drop-sravanam', section: 'maha-mantra', mmTab: 'english-articles' },
        { title: 'Books, Comic & Darshans (79)', sub: 'Formidable Foe, Magic Chant & Altar photos', icon: 'fa-images', grad: 'drop-kirtanam', section: 'maha-mantra', mmTab: 'posters' },
        { title: 'Japa Box (24) & Acharya Voices', sub: '24 Japa Box melodies & 6 Guru Japa voices', icon: 'beads', grad: 'drop-mantra', section: 'maha-mantra', mmTab: 'japa-box' }
      ]
    },
    'ekadasi': {
      title: '2. Ekadasi & Vaisnava Reminder Subpages',
      items: [
        { title: '27 Ekadasi Vratas & Search', sub: 'Filter by Shukla, Krishna or Summary', icon: 'fa-moon', grad: 'drop-ekadasi', section: 'ekadasi', scrollId: 'ekadasi-grid' },
        { title: 'Vaisnava Reminder: TODAY', sub: 'Live Panchanga, Tithi, Ekadasi & Parana alerts', icon: 'fa-sun', grad: 'drop-home', section: 'ekadasi', vrTab: 'today' },
        { title: 'Vaisnava Reminder: Calendar', sub: 'Monthly calendar with Ekadasis & Festivals', icon: 'fa-calendar-days', grad: 'drop-sravanam', section: 'ekadasi', vrTab: 'calendar' },
        { title: 'Vaisnava Reminder: To Do & Diary', sub: 'Devotional tasks, priorities & spiritual diary', icon: 'fa-list-check', grad: 'drop-tulasi', section: 'ekadasi', vrTab: 'todo' },
        { title: 'Vaisnava Events (186 Bios)', sub: 'Complete desclist.ini & 4,044 world cities', icon: 'fa-star', grad: 'drop-kirtanam', section: 'ekadasi', vrTab: 'events' },
        { title: 'Open Full Summary.one Reader', sub: 'Read complete fasting & science summary', icon: 'fa-book-open', grad: 'drop-mantra', section: 'ekadasi', modalFn: 'openEkadasiSummaryModal' }
      ]
    },
    'tulasi-arati': {
      title: '3. Tulasi Arati Subpages',
      items: [
        { title: 'Sri Tulasi Arati Song', sub: 'Namo Namah Tulasi Krsna-preyasi verses', icon: 'tulasi', grad: 'drop-tulasi', section: 'tulasi-arati', scrollId: 'tulasi-arati' },
        { title: 'Tulasi Maharani Pictures & Icons', sub: 'Sacred Tulasi Devi & Vrindavan Mancha Darshan', icon: 'tulasi', grad: 'drop-home', section: 'tulasi-arati', scrollId: 'tulasi-maharani-gallery' },
        { title: 'Mother Rukmini Prayers & Tilak', sub: 'SB 10.52 prayers & 12-Part Tilak body map', icon: 'fa-hands-praying', grad: 'drop-vigraha', section: 'tulasi-arati', scrollId: 'tulasi-extras-panel' },
        { title: 'Direct LMS Links & Charts', sub: 'Bhoga offerings & ISKCON guides', icon: 'fa-link', grad: 'drop-sravanam', section: 'tulasi-arati', scrollId: 'tulasi-links-grid' }
      ]
    },
    'vigraha-puja': {
      title: '4. Vigraha Puja Subpages',
      items: [
        { title: 'Naivedyam Mantras', sub: 'Srila Prabhupada, Gauranga & Pancatattva', icon: 'radha-krishna', grad: 'drop-vigraha', section: 'vigraha-puja', vgTab: 'naivedyam' },
        { title: 'Daily Deity Worship', sub: 'Home altar daily worship & Guru Pranama', icon: 'fa-bell', grad: 'drop-mantra', section: 'vigraha-puja', vgTab: 'daily-puja' },
        { title: 'Damodara Puja & Astakam', sub: 'Kartika lamp offering & 8-verse meanings', icon: 'fa-fire-flame-curved', grad: 'drop-home', section: 'vigraha-puja', vgTab: 'damodara' },
        { title: 'Temples & Nava Tirupathi', sub: 'Mayapur, Vrindavan & 9 Divya Desams', icon: 'iskcon-chennai', grad: 'drop-sravanam', section: 'vigraha-puja', vgTab: 'temples' },
        { title: 'Events, Festivals & Lotus Feet', sub: 'Vaishnava utsavas & lotus feet meditations', icon: 'fa-calendar-days', grad: 'drop-kirtanam', section: 'vigraha-puja', vgTab: 'events' },
        { title: 'Stotrams, Kavachas & Prayers (29)', sub: 'Brahma-Samhita, Narasimha & Narayana Kavacha, Sahasranamas', icon: 'fa-hands-praying', grad: 'drop-tulasi', section: 'vigraha-puja', vgTab: 'stotrams' }
      ]
    },
    'sravanam': {
      title: '5. Sravanam Subpages',
      items: [
        { title: 'Sacred Literature Catalog', sub: 'Gita (18 Ch), Bhagavatam & Caitanya-caritamrta', icon: 'gita', grad: 'drop-sravanam', section: 'sravanam', scrollId: 'books-grid' },
        { title: 'H.G. Radheshyam Das Vani (radheshyamdas.com)', sub: '12,000+ discourses, VOICE youth courses & books', icon: 'fa-graduation-cap', grad: 'drop-ekadasi', section: 'sravanam', srTab: 'radheshyam-das' },
        { title: 'GitaDaily Reflections (gitadaily.com)', sub: 'Daily Bhagavad-gita reflections & Q&As by Chaitanya Charan Das', icon: 'gita', grad: 'drop-sravanam', section: 'sravanam', srTab: 'gita-daily' },
        { title: 'The Spiritual Scientist (thespiritualscientist.com)', sub: 'Vedic wisdom, science, mind & podcasts by Chaitanya Charan Das', icon: 'fa-brain', grad: 'drop-home', section: 'sravanam', srTab: 'spiritual-scientist' },
        { title: 'Bhagavatam & Classes (6)', sub: 'ISKCON Srimad-Bhagavatam cantos & classes', icon: 'gita', grad: 'drop-tulasi', section: 'sravanam', srTab: 'tamil-cantos' },
        { title: 'Jagat Sakshi Das Videos (85)', sub: 'Searchable devotional lecture archive', icon: 'fa-circle-play', grad: 'drop-mantra', section: 'sravanam', srTab: 'jagat-sakshi' },
        { title: 'Prabhupada Nectar & Lectures', sub: 'Stories, offerings & Vedabase audio links', icon: 'prabhupada', grad: 'drop-home', section: 'sravanam', srTab: 'prabhupada-nectar' },
        { title: 'All 104 Book Chapters Index', sub: 'Complete bookshelf index across cantos', icon: 'gita', grad: 'drop-ekadasi', section: 'sravanam', srTab: 'books-index' },
        { title: '108 Gita Slokas Audio (Offline)', sub: 'Chapter-by-chapter Bhagavad-gita sloka recitations', icon: 'fa-headphones', grad: 'drop-sravanam', section: 'sravanam', srTab: 'gita-108' },
        { title: 'ISKCON FAQs (42) & Essays', sub: 'Searchable Q&A, Amrutavani & Vedic references', icon: 'fa-circle-question', grad: 'drop-home', section: 'sravanam', srTab: 'iskcon-faq' },
        { title: 'Courses, Books & Stories (500+)', sub: 'Bhakti Shastri, JOSD, Krishna Book, Chaitanya Lila', icon: 'fa-podcast', grad: 'drop-mantra', section: 'sravanam', srTab: 'audio-library' }
      ]
    },
    'kirtanam': {
      title: '6. Kirtanam Subpages',
      items: [
        { title: 'Daily Arati & Acharya Songs (40+)', sub: 'Mangala, Gaura, Narasimha & Bhajan lyrics', icon: 'kirtan', grad: 'drop-kirtanam', section: 'kirtanam', scrollId: 'kirtanam-songs-list' },
        { title: 'ISKCON Audio & Lyric Links', sub: 'Direct bhajan recordings & lyrics archive', icon: 'kirtan', grad: 'drop-vigraha', section: 'kirtanam', scrollId: 'itg-bhajan-links' },
        { title: 'Mayapur Kirtan Mela & Bhajan Mala (560+)', sub: '344 Mayapur Kirtans, 113 Bhajan Mala & Agnidev Das', icon: 'fa-headphones', grad: 'drop-home', section: 'kirtanam', scrollId: 'kirtanam-update-player' }
      ]
    },
    'iskcon': {
      title: '7. ISKCON Hub Subpages',
      items: [
        { title: '7 Purposes & Regulative Principles', sub: 'Srila Prabhupada Charter, 4 Principles & Morning Program', icon: 'iskcon-vrindavan', grad: 'drop-iskcon', section: 'iskcon', scrollId: 'iskcon-overview-panel' },
        { title: 'All Linked ISKCON Features', sub: '1-tap links to Japa, Calendar, Books, Puja & Kirtan', icon: 'fa-diagram-project', grad: 'drop-home', section: 'iskcon', scrollId: 'iskcon-linked-features-panel' },
        { title: 'Global Temples & Official Portals', sub: 'Vrindavan, Mayapur, Chennai, TOVP, Vedabase & ISKCON.org', icon: 'iskcon-vrindavan', grad: 'drop-sravanam', section: 'iskcon', scrollId: 'iskcon-global-portals-panel' },
        { title: 'Deity Darshan Gallery', sub: 'Enlargeable transcendental paintings & altarpieces', icon: 'fa-images', grad: 'drop-kirtanam', section: 'iskcon', scrollId: 'darshan-gallery-grid' },
        { title: 'Live Temple Radio & Hare Krsna TV', sub: 'ISKCON Juhu, Nasik, Radhanath Swami Radio & TV', icon: 'fa-tower-broadcast', grad: 'drop-mantra', section: 'iskcon', scrollId: 'iskcon-live-media-panel' },
        { title: 'Quotes, Paintings & Wallpapers (15)', sub: 'Prabhupada Quotes, Radhanath Quotes, Gita & Radha-Krishna', icon: 'fa-images', grad: 'drop-tulasi', section: 'iskcon', scrollId: 'iskcon-update-galleries-panel' },
        { title: 'All 98 Sacred Update Apps Library', sub: 'Browse every app from update/ with tracks, texts & photos', icon: 'fa-cubes', grad: 'drop-home', section: 'iskcon', scrollId: 'iskcon-update-apps-panel' },
        { title: 'ISKCON Archive, WhatsApp & APK', sub: 'Mayapur Calendar, WhatsApp preview & Android APK', icon: 'iskcon-vrindavan', grad: 'drop-ekadasi', section: 'iskcon', scrollId: 'iskcon-cards' }
      ]
    }
  };

  let activeDropdownSection = null;
  let activeDropdownBtn = null;

  function closeNavSubpageMenu() {
    const pop = document.getElementById('nav-subpage-popover');
    if (pop) pop.classList.add('hidden');
    if (activeDropdownBtn) activeDropdownBtn.classList.remove('is-open');
    activeDropdownSection = null;
    activeDropdownBtn = null;
  }
  window.closeNavSubpageMenu = closeNavSubpageMenu;

  window.toggleNavSubpageMenu = function (sectionId, btn, evt) {
    if (evt) {
      evt.preventDefault();
      evt.stopPropagation();
    }
    const pop = document.getElementById('nav-subpage-popover');
    const cfg = SECTION_SUBPAGES[sectionId];
    if (!pop || !cfg) return;

    if (activeDropdownSection === sectionId && !pop.classList.contains('hidden')) {
      closeNavSubpageMenu();
      return;
    }

    if (activeDropdownBtn) activeDropdownBtn.classList.remove('is-open');
    activeDropdownSection = sectionId;
    activeDropdownBtn = btn;
    btn.classList.add('is-open');

    pop.innerHTML = `
      <div class="nav-popover-header">
        <span>${tr(cfg.title)}</span>
        <button type="button" class="nav-popover-close" onclick="closeNavSubpageMenu();" aria-label="Close menu">&times;</button>
      </div>
      <div class="nav-popover-list">
        ${cfg.items.map((item, idx) => {
          const iconHtml = renderSymbolIconHtml(item.icon);
          return `
            <button type="button" class="nav-popover-item" role="menuitem" onclick="jumpToNavSubpage('${sectionId}', ${idx});">
              <span class="nav-popover-icon ${item.grad}">${iconHtml}</span>
              <span class="nav-popover-text">
                <strong>${tr(item.title)}</strong>
                <small>${tr(item.sub)}</small>
              </span>
            </button>`;
        }).join('')}
      </div>
    `;

    pop.classList.remove('hidden');
    const rect = btn.getBoundingClientRect();
    const popW = Math.min(320, window.innerWidth - 16);
    let left = rect.left - popW + rect.width + 44;
    left = Math.max(8, Math.min(left, window.innerWidth - popW - 8));
    const top = Math.min(rect.bottom + 8, window.innerHeight - 120);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  };

  window.jumpToNavSubpage = function (sectionId, idx) {
    const item = SECTION_SUBPAGES[sectionId]?.items?.[idx];
    closeNavSubpageMenu();
    if (!item) return;

    navigateToSection(item.section);
    setTimeout(() => {
      if (item.mmTab && typeof window.switchMahaMantraTab === 'function') {
        window.switchMahaMantraTab(item.mmTab);
        document.querySelector('#maha-mantra .mm-archive-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (item.vgTab && typeof window.switchVigrahaTab === 'function') {
        const vgBtn = document.querySelector(`#vigraha-puja .subtab-btn[onclick*="'${item.vgTab}'"]`);
        window.switchVigrahaTab(item.vgTab, vgBtn);
        document.querySelector('#vigraha-puja .subtab-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (item.srTab && typeof window.switchSravanamTab === 'function') {
        window.switchSravanamTab(item.srTab);
        document.querySelector('#sravanam .mm-archive-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (item.vrTab && typeof window.switchVrTab === 'function') {
        window.switchVrTab(item.vrTab);
        document.getElementById('vaisnava-reminder-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (item.modalFn && typeof window[item.modalFn] === 'function') {
        window[item.modalFn]();
      } else if (item.scrollId) {
        document.getElementById(item.scrollId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  function showAppToast(msg) {
    document.querySelectorAll('.pwa-toast').forEach((el) => el.remove());
    const t = document.createElement('div');
    t.className = 'pwa-toast';
    t.textContent = typeof tr === 'function' ? tr(msg) : msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 25);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 3200);
  }
  window.showAppToast = showAppToast;

  window.switchToDefaultEnglish = function () {
    langDialogState.selectedCode = 'en';
    try { localStorage.setItem('scm_interface_lang', 'en'); } catch (_) {}
    ekadasiFsState.lang = 'en';
    rerenderLanguageAwareViews();
    applyUiTranslations();
    showAppToast('Switched to Default English Language');
  };

  function initBrandIconDoubleTap() {
    const brandLink = document.getElementById('app-brand-identity');
    const brandIcon = document.getElementById('app-brand-icon');
    if (!brandLink) return;
    let lastTapTime = 0;
    let singleTapTimer = null;

    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastTapTime < 380) {
        if (singleTapTimer) { clearTimeout(singleTapTimer); singleTapTimer = null; }
        lastTapTime = 0;
        window.switchToDefaultEnglish();
      } else {
        lastTapTime = now;
        if (singleTapTimer) clearTimeout(singleTapTimer);
        singleTapTimer = setTimeout(() => {
          navigateToSection('home');
        }, 220);
      }
    });

    if (brandIcon) {
      let lastTouchEnd = 0;
      brandIcon.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd < 400) {
          e.preventDefault();
          e.stopPropagation();
          if (singleTapTimer) { clearTimeout(singleTapTimer); singleTapTimer = null; }
          lastTouchEnd = 0;
          window.switchToDefaultEnglish();
        } else {
          lastTouchEnd = now;
        }
      }, { passive: false });
    }
  }

  function navigateToSection(sectionId, updateHash = true) {
    const normalizedId = sectionId === 'jai-baladev' ? 'iskcon' : sectionId;
    const targetId = VIEW_SECTIONS.includes(normalizedId) ? normalizedId : 'home';
    closeNavSubpageMenu();

    VIEW_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const show = id === targetId;
      el.classList.toggle('page-section-hidden', !show);
      el.classList.toggle('page-section-active', show);
    });

    let activeTab = null;
    document.querySelectorAll('.swiggy-tab[data-section]').forEach((tab) => {
      const active = tab.dataset.section === targetId;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.closest('.nav-tab-item')?.classList.toggle('has-active-tab', active);
      if (active) activeTab = tab;
    });

    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      try {
        activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch (_) {}
    }

    if (updateHash && window.location.hash !== `#${targetId}`) {
      try {
        history.replaceState(null, '', `#${targetId}`);
      } catch (_) {}
    }

    if (typeof applyUiTranslations === 'function' && getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() !== 'en') {
      setTimeout(() => applyUiTranslations(true), 20);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.navigateToSection = navigateToSection;

  window.scrollToSubpage = function (targetId, chipBtn) {
    if (chipBtn) {
      const bar = chipBtn.closest('.section-subpages-bar');
      bar?.querySelectorAll('.subpage-jump-chip').forEach((c) => c.classList.remove('active'));
      chipBtn.classList.add('active');
    }
    const target = document.getElementById(targetId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.openMmSubpage = function (tabKey, chipBtn) {
    if (chipBtn) {
      const bar = chipBtn.closest('.section-subpages-bar');
      bar?.querySelectorAll('.subpage-jump-chip').forEach((c) => c.classList.remove('active'));
      chipBtn.classList.add('active');
    }
    if (typeof window.switchMahaMantraTab === 'function') {
      window.switchMahaMantraTab(tabKey);
    }
    document.querySelector('#maha-mantra .mm-archive-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.openSrSubpage = function (tabKey, chipBtn) {
    if (chipBtn) {
      const bar = chipBtn.closest('.section-subpages-bar');
      bar?.querySelectorAll('.subpage-jump-chip').forEach((c) => c.classList.remove('active'));
      chipBtn.classList.add('active');
    }
    if (typeof window.switchSravanamTab === 'function') {
      window.switchSravanamTab(tabKey);
    }
    document.querySelector('#sravanam .mm-archive-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function openDrawer() {
    document.getElementById('quick-nav-drawer')?.classList.add('active');
    document.getElementById('drawer-overlay')?.classList.add('active');
    document.getElementById('mobile-toggle')?.classList.add('is-active');
    if (typeof applyUiTranslations === 'function' && getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() !== 'en') {
      setTimeout(() => applyUiTranslations(true), 20);
    }
  }
  function closeDrawer() {
    document.getElementById('quick-nav-drawer')?.classList.remove('active');
    document.getElementById('drawer-overlay')?.classList.remove('active');
    document.getElementById('mobile-toggle')?.classList.remove('is-active');
  }
  window.closeDrawer = closeDrawer;

  function syncNavScrollArrows() {
    const strip = document.getElementById('nav-links');
    const leftBtn = document.getElementById('nav-scroll-left');
    const rightBtn = document.getElementById('nav-scroll-right');
    if (!strip || !leftBtn || !rightBtn) return;
    const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
    leftBtn.disabled = strip.scrollLeft <= 2;
    rightBtn.disabled = strip.scrollLeft >= maxScroll - 2 || maxScroll <= 2;
  }

  function initNavAndDrawer() {
    document.getElementById('mobile-toggle')?.addEventListener('click', openDrawer);
    document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
    document.getElementById('drawer-overlay')?.addEventListener('click', closeDrawer);

    document.querySelectorAll('.swiggy-tab[data-section], .drawer-link[data-section]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToSection(link.dataset.section);
        closeDrawer();
      });
    });

    const strip = document.getElementById('nav-links');
    const leftBtn = document.getElementById('nav-scroll-left');
    const rightBtn = document.getElementById('nav-scroll-right');

    if (leftBtn && strip) {
      leftBtn.addEventListener('click', () => {
        strip.scrollBy({ left: -240, behavior: 'smooth' });
      });
    }
    if (rightBtn && strip) {
      rightBtn.addEventListener('click', () => {
        strip.scrollBy({ left: 240, behavior: 'smooth' });
      });
    }

    // Horizontal Mouse-Wheel Scroll + Drag Scroll on Top Navigation Tabs
    if (strip) {
      strip.addEventListener('wheel', (e) => {
        if (strip.scrollWidth <= strip.clientWidth) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (delta !== 0) {
          e.preventDefault();
          strip.scrollLeft += delta;
          syncNavScrollArrows();
        }
      }, { passive: false });

      strip.addEventListener('scroll', () => {
        syncNavScrollArrows();
        closeNavSubpageMenu();
      }, { passive: true });
      window.addEventListener('resize', () => {
        syncNavScrollArrows();
        closeNavSubpageMenu();
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#nav-subpage-popover') && !e.target.closest('.nav-dropdown-3d-btn')) {
          closeNavSubpageMenu();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeNavSubpageMenu();
      });

      let down = false, startX = 0, scrollLeft = 0;
      strip.addEventListener('mousedown', (e) => {
        if (e.target.closest('button, a')) return;
        down = true;
        startX = e.pageX - strip.offsetLeft;
        scrollLeft = strip.scrollLeft;
      });
      window.addEventListener('mouseup', () => { down = false; });
      strip.addEventListener('mousemove', (e) => {
        if (!down) return;
        e.preventDefault();
        const x = e.pageX - strip.offsetLeft;
        strip.scrollLeft = scrollLeft - (x - startX);
      });

      setTimeout(syncNavScrollArrows, 120);
    }

    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '').replace(/^#/, '');
      const mapped = h === 'jai-baladev' ? 'iskcon' : h;
      if (VIEW_SECTIONS.includes(mapped)) {
        navigateToSection(mapped, false);
      }
    });
  }

  function toggleTheme() {
    const isDark = document.body.classList.toggle('theme-dark');
    document.body.classList.toggle('theme-light', !isDark);
    const icon = document.getElementById('theme-toggle-icon');
    if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('scm_theme', isDark ? 'dark' : 'light');
  }
  window.toggleTheme = toggleTheme;

  // =========================================================================
  // 3. FULL OFFLINE 108-BEAD JAPA MALA YOGA (LOCALSTORAGE + WEB AUDIO)
  // =========================================================================
  function getTodayISO() {
    const d = new Date();
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const dy = String(d.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${dy}`;
  }

  let japaState = {
    date: getTodayISO(),
    beads: 0,
    rounds: 0,
    dailyTarget: 16,
    soundMode: 'prabhupada',
    prabhupadaTrack: 'audio/prabhupada-japa-by-example.mp3',
    prabhupadaSpeed: 1.0,
    prabhupadaOnlineMode: false,
    prabhupadaVolumePercent: 90,
    vibrate: true,
    showPancha: true,
    lifetimeRounds: 0,
    lifetimeBeads: 0,
    history: {}
  };

  const PJ_TRACK_LIST = [
    {
      path: 'audio/prabhupada-japa-by-example.mp3',
      speaker: 'Srila Prabhupada',
      title: 'Srila Prabhupada Solo Japa (HARE KRISHNA MAHA MANTRA)',
      portrait: 'images/japa-portraits/prabhupada-chanting.jpg',
      online: [
        'https://audio.iskcondesiretree.com/01_-_Srila_Prabhupada/03_-_Japa/SP_02_Japa_by_Example.mp3',
        'https://www.harekrishnajapa.com/wp-content/audio/prabhupada_japa.mp3'
      ]
    },
    {
      path: 'audio/prabhupada-group-japa.mp3',
      speaker: 'Srila Prabhupada',
      title: 'Srila Prabhupada Group Japa with Devotees',
      portrait: 'images/japa-portraits/prabhupada-vyasasana.jpg',
      online: [
        'https://audio.iskcondesiretree.com/01_-_Srila_Prabhupada/03_-_Japa/SP_01_Group_Japa.mp3',
        'https://www.harekrishnajapa.com/wp-content/audio/prabhupada_japa.mp3'
      ]
    },
    {
      path: 'audio/update/japa/prabhupada-box-1.mp3',
      speaker: 'Srila Prabhupada',
      title: 'Srila Prabhupada Japa Box (Sacred Loop)',
      portrait: 'images/japa-portraits/prabhupada-chanting.jpg',
      online: [
        'https://www.harekrishnajapa.com/wp-content/audio/prabhupada_japa.mp3',
        'https://audio.iskcondesiretree.com/01_-_Srila_Prabhupada/02_-_Bhajans/Vol-04/SP_09-Hare_Krishna_Mantra.mp3'
      ]
    },
    {
      path: 'audio/update/japa/aindra-1.mp3',
      speaker: 'HG Aindra Prabhu',
      title: 'HG Aindra Prabhu Japa — Vrindavan (Track 1)',
      portrait: 'images/japa-portraits/aindra.jpg',
      online: [
        'https://www.harekrishnajapa.com/wp-content/audio/HG_Aindra_Prabhu_-_Hare_Krishna_Japa.mp3',
        'https://audio.iskcondesiretree.com/03_-_ISKCON_Prabhujis/ISKCON_Prabhujis_-_A_to_J/His_Grace_Aindra_Prabhu/Bhajans/Hare_Krishna/Aindra_Pr_Bhajans_-_Hare_Krishna-0001.mp3'
      ]
    },
    {
      path: 'audio/update/japa/aindra-2.mp3',
      speaker: 'HG Aindra Prabhu',
      title: 'HG Aindra Prabhu Japa — Vrindavan (Track 2)',
      portrait: 'images/japa-portraits/aindra.jpg',
      online: [
        'https://audio.iskcondesiretree.com/03_-_ISKCON_Prabhujis/ISKCON_Prabhujis_-_A_to_J/His_Grace_Aindra_Prabhu/Bhajans/Hare_Krishna/Aindra_Pr_Bhajans_-_Hare_Krishna-0002.mp3',
        'https://www.harekrishnajapa.com/wp-content/audio/HG_Aindra_Prabhu_-_Hare_Krishna_Japa.mp3'
      ]
    },
    {
      path: 'audio/update/japa/bhakti-vikas-1.mp3',
      speaker: 'HH Bhakti Vikas Swami',
      title: 'HH Bhakti Vikas Swami Japa (Track 1)',
      portrait: 'images/japa-portraits/bhakti-vikas.jpg',
      online: [
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Bhakti_Vikas_Swami_-_Hare_Krishna_Japa.mp3',
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_A_to_C/His_Holiness_Bhakti_Vikas_Swami/01_-_English_lectures/04_-_Various/Bhakti_Vikas_Sw_Various_-_A_temple_build_of_Kirtan_-_2011-08-31_Vellore.MP3'
      ]
    },
    {
      path: 'audio/update/japa/bhakti-vikas-2.mp3',
      speaker: 'HH Bhakti Vikas Swami',
      title: 'HH Bhakti Vikas Swami Japa (Track 2)',
      portrait: 'images/japa-portraits/bhakti-vikas.jpg',
      online: [
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_A_to_C/His_Holiness_Bhakti_Vikas_Swami/01_-_English_lectures/04_-_Various/Bhakti_Vikas_Sw_Various_-_A_temple_build_of_Kirtan_-_2011-08-31_Vellore.MP3',
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Bhakti_Vikas_Swami_-_Hare_Krishna_Japa.mp3'
      ]
    },
    {
      path: 'audio/update/japa/radhanath-1.mp3',
      speaker: 'HH Radhanath Swami',
      title: 'HH Radhanath Swami Japa (Track 1)',
      portrait: 'images/japa-portraits/radhanath.jpg',
      online: [
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Radhanath_Swami/Bhajans/Hare_Krishna_Dhun/2012-02-22_Bhajans_-_Kirtan_Mela_2012_-_Hare_Krishna_Kirtan_Day-01_-_Radhanath_Swami_ISKCON_Mayapur.mp3',
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Radhanath_Swami/Bhajans/Hare_Krishna_Dhun/2013-02-06_Bhajans_-_Hare_Krishna_Kirtan_-_Radhanath_Swami_Barsana.mp3'
      ]
    },
    {
      path: 'audio/update/japa/radhanath-2.mp3',
      speaker: 'HH Radhanath Swami',
      title: 'HH Radhanath Swami Japa (Track 2)',
      portrait: 'images/japa-portraits/radhanath.jpg',
      online: [
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Radhanath_Swami/Bhajans/Hare_Krishna_Dhun/2013-02-06_Bhajans_-_Hare_Krishna_Kirtan_-_Radhanath_Swami_Barsana.mp3',
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Radhanath_Swami/Bhajans/Hare_Krishna_Dhun/2012-02-22_Bhajans_-_Kirtan_Mela_2012_-_Hare_Krishna_Kirtan_Day-01_-_Radhanath_Swami_ISKCON_Mayapur.mp3'
      ]
    },
    {
      path: 'audio/update/japa/gopal-krishna-1.mp3',
      speaker: 'HH Gopal Krishna Goswami',
      title: 'HH Gopal Krishna Goswami Japa (Track 1)',
      portrait: 'images/japa-portraits/gopal-krishna.jpg',
      online: [
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Gopal_Krishna_Goswami_-_Hare_Krishna_Japa.mp3',
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_D_to_P/His_Holiness_Gopal_Krishna_Goswami/Bhajans/GKG_Bhajans_-_Hare_Krishna_Kirtan_-_2013-09-08_ISKCON_Mira_Road.mp3'
      ]
    },
    {
      path: 'audio/update/japa/gopal-krishna-2.mp3',
      speaker: 'HH Gopal Krishna Goswami',
      title: 'HH Gopal Krishna Goswami Japa (Track 2)',
      portrait: 'images/japa-portraits/gopal-krishna.jpg',
      online: [
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_D_to_P/His_Holiness_Gopal_Krishna_Goswami/Bhajans/GKG_Bhajans_-_Hare_Krishna_Kirtan_-_2013-09-08_ISKCON_Mira_Road.mp3',
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Gopal_Krishna_Goswami_-_Hare_Krishna_Japa.mp3'
      ]
    },
    {
      path: 'audio/update/japa/romapada-1.mp3',
      speaker: 'HH Romapada Swami',
      title: 'HH Romapada Swami Japa (Track 1)',
      portrait: 'images/japa-portraits/romapada.jpg',
      online: [
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Romapada_Swami_-_Hare_Krishna_Japa.mp3',
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Romapada_Swami/Bhajans/Romapada_Sw_Bhajans_-_Chanting_Hare_Krishna_Mahamantra.mp3'
      ]
    },
    {
      path: 'audio/update/japa/romapada-2.mp3',
      speaker: 'HH Romapada Swami',
      title: 'HH Romapada Swami Japa (Track 2)',
      portrait: 'images/japa-portraits/romapada.jpg',
      online: [
        'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_R_to_Y/His_Holiness_Romapada_Swami/Bhajans/Romapada_Sw_Bhajans_-_Hare_Krishna-01_-_08-07-06_Kishore_Kishori_Temple.mp3',
        'https://www.harekrishnajapa.com/wp-content/audio/HH_Romapada_Swami_-_Hare_Krishna_Japa.mp3'
      ]
    }
  ];

  function getPjTrackMeta(relPath) {
    const clean = normalizeLogicalAudioPath(relPath || japaState.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3');
    return PJ_TRACK_LIST.find((t) => t.path === clean) || PJ_TRACK_LIST[0];
  }

  function formatPjTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '--:--';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function getPjEffectiveSrc(relPath, onlineFallbackIdx) {
    const meta = getPjTrackMeta(relPath);
    if (japaState.prabhupadaOnlineMode && meta.online && meta.online.length > 0) {
      const idx = Math.min(Math.max(0, onlineFallbackIdx || 0), meta.online.length - 1);
      return meta.online[idx];
    }
    return resolveAudioUrl(meta.path);
  }

  let japaAudioCtx = null;
  let tanpuraNodes = null;
  let autoChantTimer = null;
  let autoChantSpeedMs = 0;
  let wakeLockSentinel = null;
  let wakeLockEnabled = false;
  let pjTapPauseTimer = null;
  let pjContinuousActive = false;

  // Source-of-truth audio resolver: works from app/ (cloudflare-deployment/audio/),
  // from cloudflare-deployment/ root (audio/), and from Android APK assets (audio/).
  function detectInitialAudioPrefix() {
    try {
      const p = String(window.location.pathname || '').replace(/\\/g, '/').toLowerCase();
      if (window.location.protocol === 'file:') {
        if (p.includes('/android_asset/') || p.includes('/cloudflare-deployment/')) return '';
        return 'cloudflare-deployment/';
      }
      if (p.includes('/cloudflare-deployment/')) return '';
    } catch (_) {}
    return '';
  }

  let audioBasePrefix = detectInitialAudioPrefix();

  function normalizeLogicalAudioPath(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
    let clean = trimmed.replace(/^\.\//, '');
    if (clean.startsWith('cloudflare-deployment/audio/')) {
      clean = clean.slice('cloudflare-deployment/'.length);
    }
    return clean;
  }

  function resolveAudioUrl(rawUrl) {
    const clean = normalizeLogicalAudioPath(rawUrl);
    if (!clean) return '';
    if (/^(https?:|data:|blob:)/i.test(clean) || clean.startsWith('../')) return clean;
    if (clean.startsWith('audio/')) return audioBasePrefix + clean;
    return clean;
  }

  function tryAudioFallbackUrl(audioEl) {
    if (!audioEl) return false;
    const rawSrc = audioEl.getAttribute('src') || '';
    const logical = normalizeLogicalAudioPath(rawSrc);
    if (!logical.startsWith('audio/') || rawSrc.includes('cloudflare-deployment/audio/')) return false;
    audioBasePrefix = 'cloudflare-deployment/';
    audioEl.src = audioBasePrefix + logical;
    return true;
  }

  function attachAudioSourceFallback(audioEl) {
    if (!audioEl || audioEl.dataset.scmAudioFallbackBound) return;
    audioEl.dataset.scmAudioFallbackBound = '1';
    audioEl.addEventListener('error', () => {
      const shouldResume = !audioEl.paused;
      if (tryAudioFallbackUrl(audioEl) && shouldResume) {
        audioEl.play().catch(() => {});
      }
    });
  }

  (function probeAudioBasePrefix() {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    if (audioBasePrefix) return;
    const probeFile = 'audio/prabhupada-japa-by-example.mp3';
    const isRealAudio = (res) => Boolean(res && res.ok && !(res.headers.get('content-type') || '').toLowerCase().includes('text/html'));
    fetch(probeFile, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        if (isRealAudio(res)) return false;
        return fetch('cloudflare-deployment/' + probeFile, { method: 'HEAD', cache: 'no-store' }).then((cfRes) => isRealAudio(cfRes));
      })
      .then((useCf) => {
        if (!useCf) return;
        audioBasePrefix = 'cloudflare-deployment/';
        const pj = getPrabhupadaAudioEl();
        if (pj && pj.paused) {
          pj.src = resolveAudioUrl(japaState.prabhupadaTrack || probeFile);
        }
      })
      .catch(() => {});
  })();

  function getPrabhupadaAudioEl() {
    return document.getElementById('prabhupada-japa-audio');
  }

  function updatePrabhupadaProgressUI() {
    const audioEl = getPrabhupadaAudioEl();
    const cur = audioEl ? Number(audioEl.currentTime) || 0 : 0;
    const dur = audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : 0;
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    const timeStr = `${formatPjTime(cur)} / ${dur > 0 ? formatPjTime(dur) : '--:--'}`;

    document.querySelectorAll('.pj-progress-sync').forEach((rng) => {
      if (document.activeElement !== rng) rng.value = String(pct.toFixed(1));
    });
    document.querySelectorAll('.pj-time-sync').forEach((el) => {
      el.textContent = timeStr;
    });
  }

  function populatePjDropdownMenus() {
    const activePath = getPjTrackMeta(japaState.prabhupadaTrack).path;
    document.querySelectorAll('.pj-dropdown-menu-sync').forEach((menu) => {
      if (!menu.dataset.built) {
        menu.innerHTML = PJ_TRACK_LIST.map((t) =>
          `<button type="button" class="pj-dd-option" role="option" data-track-path="${t.path}" onclick="selectPjDropdownTrack('${t.path}', this);">` +
          `<img src="${t.portrait}" alt="" class="pj-dd-thumb">` +
          `<span class="pj-dd-option-text">${t.title}</span>` +
          `</button>`
        ).join('');
        menu.dataset.built = '1';
      }
      menu.querySelectorAll('.pj-dd-option').forEach((opt) => {
        const selected = opt.getAttribute('data-track-path') === activePath;
        opt.classList.toggle('is-selected', selected);
        opt.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
    });
  }

  function closeAllPjDropdowns() {
    document.querySelectorAll('.pj-dropdown-sync').forEach((dd) => {
      dd.classList.remove('is-open');
      const trig = dd.querySelector('.pj-dropdown-trigger');
      const menu = dd.querySelector('.pj-dropdown-menu-sync');
      if (trig) trig.setAttribute('aria-expanded', 'false');
      if (menu) menu.classList.add('hidden');
    });
  }

  window.togglePjDropdown = function (triggerBtn, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const dd = triggerBtn ? triggerBtn.closest('.pj-dropdown-sync') : null;
    if (!dd) return;
    populatePjDropdownMenus();
    const wasOpen = dd.classList.contains('is-open');
    closeAllPjDropdowns();
    if (!wasOpen) {
      dd.classList.add('is-open');
      triggerBtn.setAttribute('aria-expanded', 'true');
      const menu = dd.querySelector('.pj-dropdown-menu-sync');
      if (menu) {
        menu.classList.remove('hidden');
        const activeOpt = menu.querySelector('.pj-dd-option.is-selected');
        if (activeOpt && activeOpt.scrollIntoView) activeOpt.scrollIntoView({ block: 'nearest' });
      }
    }
  };

  window.selectPjDropdownTrack = function (trackPath) {
    closeAllPjDropdowns();
    window.setPrabhupadaTrack(trackPath);
  };

  document.addEventListener('click', (ev) => {
    if (!ev.target || !ev.target.closest || !ev.target.closest('.pj-dropdown-sync')) {
      closeAllPjDropdowns();
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeAllPjDropdowns();
  });

  function updatePrabhupadaPlayerUI() {
    const audioEl = getPrabhupadaAudioEl();
    const meta = getPjTrackMeta(japaState.prabhupadaTrack);
    const isOnline = Boolean(japaState.prabhupadaOnlineMode);
    const volPct = Math.max(0, Math.min(100, Number.isFinite(japaState.prabhupadaVolumePercent) ? japaState.prabhupadaVolumePercent : 90));

    document.querySelectorAll('.pj-avatar-sync').forEach((img) => {
      if (img.getAttribute('src') !== meta.portrait) img.src = meta.portrait;
      img.alt = meta.speaker;
    });
    document.querySelectorAll('.pj-dd-thumb-sync').forEach((img) => {
      if (img.getAttribute('src') !== meta.portrait) img.src = meta.portrait;
      img.alt = meta.speaker;
    });
    document.querySelectorAll('.pj-dd-label-sync').forEach((el) => {
      el.textContent = meta.title;
    });
    document.querySelectorAll('.pj-speaker-name-sync').forEach((el) => {
      el.textContent = meta.speaker;
    });
    document.querySelectorAll('.pj-status-pill-sync').forEach((el) => {
      el.textContent = isOnline ? 'Online' : 'Offline';
      el.classList.toggle('is-online', isOnline);
    });
    document.querySelectorAll('.pj-source-tag-sync').forEach((el) => {
      el.textContent = isOnline ? 'Direct Stream' : 'Built-in Audio';
    });
    document.querySelectorAll('.pj-online-toggle-sync').forEach((btn) => {
      btn.classList.toggle('is-online', isOnline);
      btn.textContent = isOnline ? '🌐 Online: ON' : '🌐 Online: OFF';
    });

    document.querySelectorAll('.pj-track-select-sync').forEach((sel) => {
      if (meta.path) sel.value = meta.path;
    });
    populatePjDropdownMenus();

    const isPlayingNow = Boolean(audioEl && !audioEl.paused);
    document.querySelectorAll('.pj-play-toggle-sync').forEach((playBtn) => {
      playBtn.classList.toggle('is-playing', pjContinuousActive && isPlayingNow);
      playBtn.innerHTML = pjContinuousActive && isPlayingNow
        ? '<i class="fa-solid fa-pause"></i> <span>Pause Japa</span>'
        : '<i class="fa-solid fa-play"></i> <span>Play Continuous Japa</span>';
    });

    document.querySelectorAll('.pj-speed-btn').forEach((b) => {
      const sp = parseFloat(b.textContent);
      b.classList.toggle('active', Math.abs(sp - (japaState.prabhupadaSpeed || 1.0)) < 0.05);
    });

    document.querySelectorAll('.pj-vol-sync').forEach((rng) => {
      if (document.activeElement !== rng) rng.value = String(volPct);
    });
    document.querySelectorAll('.pj-vol-pct-sync').forEach((el) => {
      el.textContent = `${Math.round(volPct)}%`;
    });

    document.querySelectorAll('.pj-status-text-sync').forEach((statusEl) => {
      const modeWord = isOnline ? 'online' : 'offline';
      if (pjContinuousActive && isPlayingNow) {
        statusEl.textContent = `Playing ${modeWord}: ${meta.speaker} — HARE KRISHNA MAHA MANTRA.`;
      } else if (isPlayingNow) {
        statusEl.textContent = `Chanting ${meta.speaker} HARE KRISHNA MAHA MANTRA with your bead tap...`;
      } else {
        statusEl.textContent = isOnline
          ? `Ready online: Play Continuous ${meta.speaker} HARE KRISHNA MAHA MANTRA.`
          : `Ready offline: Play Continuous ${meta.speaker} HARE KRISHNA MAHA MANTRA.`;
      }
    });

    updatePrabhupadaProgressUI();
  }

  function getAudioContext() {
    if (!japaAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) japaAudioCtx = new Ctx();
    }
    if (japaAudioCtx && japaAudioCtx.state === 'suspended') {
      japaAudioCtx.resume().catch(() => {});
    }
    return japaAudioCtx;
  }

  function loadJapaState() {
    try {
      const today = getTodayISO();
      const savedV3 = JSON.parse(localStorage.getItem('scm_japa_v3') || 'null');
      const savedV2 = savedV3 || JSON.parse(localStorage.getItem('scm_japa_v2') || 'null');
      if (savedV2 && typeof savedV2 === 'object') {
        japaState.dailyTarget = Math.max(1, Number(savedV2.dailyTarget) || 16);
        japaState.soundMode = savedV3 ? (savedV2.soundMode || 'prabhupada') : (savedV2.soundMode && savedV2.soundMode !== 'kartal' ? savedV2.soundMode : 'prabhupada');
        japaState.prabhupadaTrack = savedV2.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3';
        japaState.prabhupadaSpeed = Number(savedV2.prabhupadaSpeed) || 1.0;
        japaState.prabhupadaOnlineMode = Boolean(savedV2.prabhupadaOnlineMode);
        japaState.prabhupadaVolumePercent = Number.isFinite(Number(savedV2.prabhupadaVolumePercent))
          ? Math.max(0, Math.min(100, Number(savedV2.prabhupadaVolumePercent)))
          : 90;
        japaState.vibrate = savedV2.vibrate !== false;
        japaState.showPancha = savedV2.showPancha !== false;
        japaState.lifetimeRounds = Math.max(0, Number(savedV2.lifetimeRounds) || 0);
        japaState.lifetimeBeads = Math.max(0, Number(savedV2.lifetimeBeads) || 0);
        japaState.history = (savedV2.history && typeof savedV2.history === 'object') ? savedV2.history : {};
        if (savedV2.date === today) {
          japaState.beads = Math.max(0, Math.min(107, Number(savedV2.beads) || 0));
          japaState.rounds = Math.max(0, Number(savedV2.rounds) || 0);
        } else {
          japaState.beads = 0;
          japaState.rounds = 0;
        }
        japaState.date = today;
      } else {
        const legacy = JSON.parse(localStorage.getItem('scm_japa_v1') || 'null');
        if (legacy && legacy.date === today) {
          japaState.beads = Number(legacy.beads) || 0;
          japaState.rounds = Number(legacy.rounds) || 0;
          japaState.lifetimeRounds = japaState.rounds;
          japaState.lifetimeBeads = (japaState.rounds * 108) + japaState.beads;
          if (japaState.rounds > 0) japaState.history[today] = japaState.rounds;
        }
      }
    } catch (_) {}

    const audioEl = getPrabhupadaAudioEl();
    if (audioEl) {
      attachAudioSourceFallback(audioEl);
      audioEl.src = getPjEffectiveSrc(japaState.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3', 0);
      audioEl.playbackRate = japaState.prabhupadaSpeed || 1.0;
      audioEl.volume = Math.max(0, Math.min(1, (Number.isFinite(japaState.prabhupadaVolumePercent) ? japaState.prabhupadaVolumePercent : 90) / 100));
      audioEl.addEventListener('play', updatePrabhupadaPlayerUI);
      audioEl.addEventListener('pause', updatePrabhupadaPlayerUI);
      audioEl.addEventListener('timeupdate', updatePrabhupadaProgressUI);
      audioEl.addEventListener('loadedmetadata', updatePrabhupadaProgressUI);
      audioEl.addEventListener('durationchange', updatePrabhupadaProgressUI);
      audioEl.addEventListener('error', () => {
        if (!japaState.prabhupadaOnlineMode) return;
        const meta = getPjTrackMeta(japaState.prabhupadaTrack);
        const curSrc = audioEl.getAttribute('src') || '';
        const idx = meta.online ? meta.online.indexOf(curSrc) : -1;
        if (meta.online && idx >= 0 && idx + 1 < meta.online.length) {
          audioEl.src = meta.online[idx + 1];
          if (pjContinuousActive) audioEl.play().catch(() => {});
        }
      });
    }

    buildJapaMalaDots();
    syncJapaControlsUI();
    updatePrabhupadaPlayerUI();
    renderJapaUI();
  }

  function saveJapaState() {
    const today = getTodayISO();
    japaState.date = today;
    if (!japaState.history) japaState.history = {};
    japaState.history[today] = japaState.rounds;
    try {
      localStorage.setItem('scm_japa_v3', JSON.stringify(japaState));
    } catch (_) {}
  }

  function speakOfflineMantra() {
    if (!('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(
        'Hare Krishna Hare Krishna, Krishna Krishna Hare Hare, Hare Rama Hare Rama, Rama Rama Hare Hare'
      );
      u.rate = 0.96;
      u.pitch = 1.0;
      u.volume = 0.95;
      window.speechSynthesis.speak(u);
      return true;
    } catch (_) {
      return false;
    }
  }

  function playPrabhupadaTapChant(trackUrl) {
    const audioEl = getPrabhupadaAudioEl();
    if (!audioEl) return false;
    try {
      attachAudioSourceFallback(audioEl);
      const targetTrack = resolveAudioUrl(trackUrl || japaState.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3');
      if (!audioEl.getAttribute('src') || audioEl.getAttribute('src') !== targetTrack) {
        audioEl.src = targetTrack;
      }
      audioEl.playbackRate = japaState.prabhupadaSpeed || 1.0;

      if (pjContinuousActive) {
        if (audioEl.paused) audioEl.play().catch(() => {});
        return true;
      }

      if (pjTapPauseTimer) {
        clearTimeout(pjTapPauseTimer);
        pjTapPauseTimer = null;
      }

      if (audioEl.paused) {
        audioEl.play().catch(() => {
          if (tryAudioFallbackUrl(audioEl)) {
            audioEl.play().catch(() => { speakOfflineMantra(); });
          } else {
            speakOfflineMantra();
          }
        });
      }

      const windowMs = Math.round(5200 / (japaState.prabhupadaSpeed || 1.0));
      pjTapPauseTimer = setTimeout(() => {
        if (!pjContinuousActive && !audioEl.paused) {
          audioEl.pause();
        }
      }, windowMs);
      return true;
    } catch (_) {
      return false;
    }
  }

  function buildJapaMalaDots() {
    const dotsWrap = document.getElementById('japa-mala-dots');
    if (!dotsWrap || dotsWrap.childElementCount === 54) return;
    let html = '';
    for (let i = 1; i <= 54; i++) {
      html += `<span class="japa-bead-dot" data-dot="${i}" title="Beads ${i * 2 - 1}-${i * 2}"></span>`;
    }
    dotsWrap.innerHTML = html;
  }

  const JAPA_VOICE_TRACK_MAP = {
    'prabhupada': 'audio/prabhupada-japa-by-example.mp3',
    'prabhupada-group': 'audio/prabhupada-group-japa.mp3',
    'prabhupada-box': 'audio/update/japa/prabhupada-box-1.mp3',
    'aindra': 'audio/update/japa/aindra-1.mp3',
    'bhakti-vikas': 'audio/update/japa/bhakti-vikas-1.mp3',
    'radhanath': 'audio/update/japa/radhanath-1.mp3',
    'gopal-krishna': 'audio/update/japa/gopal-krishna-1.mp3',
    'romapada': 'audio/update/japa/romapada-1.mp3'
  };

  function playOfflineBeadTone(kind) {
    const mode = japaState.soundMode || 'prabhupada';
    if (mode === 'silent') return;

    if (kind !== 'round') {
      if (JAPA_VOICE_TRACK_MAP[mode]) {
        playPrabhupadaTapChant(JAPA_VOICE_TRACK_MAP[mode]);
      } else if (mode === 'speech') {
        speakOfflineMantra();
      }
    }

    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === 'round') {
        const freqs = mode === 'gong' ? [264, 396, 528] : [1046.5, 1567.98, 2093];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.03);
          gain.gain.setValueAtTime(0.16 / (idx + 1), now + idx * 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.03);
          osc.stop(now + 1.1);
        });
        return;
      }

      const isVoiceMode = Boolean(JAPA_VOICE_TRACK_MAP[mode]) || mode === 'speech';
      if (mode === 'wood' || isVoiceMode) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(kind === 'quarter' ? 680 : 420, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.048);
        gain.gain.setValueAtTime(isVoiceMode ? (kind === 'quarter' ? 0.09 : 0.04) : (kind === 'quarter' ? 0.16 : 0.11), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
        return;
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const isGong = mode === 'gong';
      osc.type = 'sine';
      osc.frequency.setValueAtTime(
        isGong ? (kind === 'quarter' ? 528 : 396) : (kind === 'quarter' ? 1568 : 1318),
        now
      );
      gain.gain.setValueAtTime(kind === 'quarter' ? 0.12 : 0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isGong ? 0.24 : 0.11));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (isGong ? 0.26 : 0.12));
    } catch (_) {}
  }

  function syncJapaControlsUI() {
    document.querySelectorAll('.japa-sound-mode-sync').forEach((sel) => {
      sel.value = japaState.soundMode || 'prabhupada';
    });

    document.querySelectorAll('.japa-auto-speed-sync').forEach((sel) => {
      sel.value = String(autoChantSpeedMs || 0);
    });

    document.querySelectorAll('.btn-japa-vibe-sync').forEach((vibeBtn) => {
      vibeBtn.classList.toggle('active', japaState.vibrate);
      const sp = vibeBtn.querySelector('span');
      if (sp) sp.textContent = japaState.vibrate ? 'On' : 'Off';
    });

    const pBanner = document.getElementById('japa-panchatattva-banner');
    if (pBanner) pBanner.classList.toggle('hidden', !japaState.showPancha);
    document.querySelectorAll('.btn-japa-pancha-sync').forEach((pBtn) => {
      pBtn.classList.toggle('active', japaState.showPancha);
    });

    document.querySelectorAll('#japa-target-chips .japa-target-chip').forEach((chip) => {
      const val = parseInt(chip.textContent, 10);
      chip.classList.toggle('active', val === japaState.dailyTarget);
    });
  }

  function calculateStreakDays() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const rnd = (key === japaState.date) ? japaState.rounds : (japaState.history?.[key] || 0);
      if (rnd > 0) {
        streak += 1;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function renderJapaHistoryChart() {
    const wrap = document.getElementById('japa-history-bars');
    if (!wrap) return;
    const days = [];
    let maxVal = Math.max(4, japaState.dailyTarget || 16);
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const label = offset === 0 ? (typeof tr === 'function' ? tr('Today') : 'Today') : (typeof tr === 'function' ? tr(d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3)) : d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3));
      const val = key === japaState.date ? japaState.rounds : (japaState.history?.[key] || 0);
      if (val > maxVal) maxVal = val;
      days.push({ label, val });
    }
    wrap.innerHTML = days.map((dy) => {
      const h = Math.round((dy.val / maxVal) * 100);
      return `
        <div class="japa-day-col" title="${dy.label}: ${dy.val} rounds">
          <span class="japa-day-val">${dy.val}</span>
          <div class="japa-day-bar-wrap">
            <div class="japa-day-bar" style="height:${h}%;"></div>
          </div>
          <span class="japa-day-lbl">${dy.label}</span>
        </div>`;
    }).join('');
  }

  function formatIndianNumber(n) {
    return Number(n || 0).toLocaleString('en-IN');
  }

  function renderJapaUI() {
    const totalMantrasToday = (japaState.rounds * 108) + japaState.beads;
    const vishnuMerit = totalMantrasToday * 16000;
    const pct = Math.min(100, Math.round((japaState.beads / 108) * 100));
    const goalProgress = Math.min(100, Math.round(((japaState.rounds + japaState.beads / 108) / Math.max(1, japaState.dailyTarget)) * 100));

    const bEl = document.getElementById('japa-bead-count');
    const rEl = document.getElementById('japa-round-count');
    const tLbl = document.getElementById('japa-target-label');
    const lRnd = document.getElementById('japa-lifetime-rounds');
    const lBeads = document.getElementById('japa-lifetime-beads');
    const streakEl = document.getElementById('japa-streak-badge');
    const vEl = document.getElementById('japa-vishnu-merit');
    const pEl = document.getElementById('japa-progress-bar');
    const gEl = document.getElementById('japa-goal-bar');
    const gPctEl = document.getElementById('japa-goal-pct');
    const navBadge = document.getElementById('nav-japa-badge');

    if (bEl) bEl.textContent = String(japaState.beads);
    if (rEl) rEl.textContent = String(japaState.rounds);
    if (tLbl) tLbl.textContent = `/ ${japaState.dailyTarget} ${typeof tr === 'function' ? tr('Target') : 'Target'}`;
    if (lRnd) lRnd.textContent = formatIndianNumber(japaState.lifetimeRounds);
    if (lBeads) lBeads.textContent = formatIndianNumber(japaState.lifetimeBeads);
    if (streakEl) streakEl.textContent = `${calculateStreakDays()} ${typeof tr === 'function' ? tr('Day Streak') : 'Day Streak'}`;
    if (vEl) vEl.textContent = formatIndianNumber(vishnuMerit);
    if (pEl) pEl.style.width = `${pct}%`;
    if (gEl) gEl.style.width = `${goalProgress}%`;
    if (gPctEl) gPctEl.textContent = `${goalProgress}% (${japaState.rounds}/${japaState.dailyTarget})`;
    if (navBadge) navBadge.textContent = String(japaState.rounds);
    document.querySelectorAll('.home-japa-live-counts').forEach((el) => {
      el.textContent = `${japaState.beads}/108 • ${japaState.rounds} ${typeof tr === 'function' ? tr('Rnd') : 'Rnd'}`;
    });

    // Update 54 visual pairs covering 1..108 beads
    const filledDots = Math.ceil(japaState.beads / 2);
    document.querySelectorAll('#japa-mala-dots .japa-bead-dot').forEach((dot, idx) => {
      const pos = idx + 1;
      const isQuarter = pos === 14 || pos === 27 || pos === 41 || pos === 54;
      dot.classList.toggle('chanted', pos <= filledDots);
      dot.classList.toggle('milestone', pos <= filledDots && isQuarter);
      dot.classList.toggle('current', pos === filledDots && japaState.beads > 0);
    });

    renderJapaHistoryChart();
  }

  function incrementJapaBead() {
    japaState.beads += 1;
    japaState.lifetimeBeads += 1;

    const btn = document.getElementById('japa-tap-btn');
    if (btn) {
      btn.classList.remove('japa-tap-ripple');
      void btn.offsetWidth;
      btn.classList.add('japa-tap-ripple');
    }

    if (japaState.beads >= 108) {
      japaState.beads = 0;
      japaState.rounds += 1;
      japaState.lifetimeRounds += 1;
      playOfflineBeadTone('round');
      if (japaState.vibrate && navigator.vibrate) navigator.vibrate([70, 40, 90]);
    } else {
      const isQuarter = japaState.beads === 27 || japaState.beads === 54 || japaState.beads === 81;
      playOfflineBeadTone(isQuarter ? 'quarter' : 'bead');
      if (japaState.vibrate && navigator.vibrate) navigator.vibrate(isQuarter ? 28 : 14);
    }
    saveJapaState();
    renderJapaUI();
  }
  window.incrementJapaBead = incrementJapaBead;

  window.undoJapaBead = function () {
    if (japaState.beads > 0) {
      japaState.beads -= 1;
      if (japaState.lifetimeBeads > 0) japaState.lifetimeBeads -= 1;
    } else if (japaState.rounds > 0) {
      japaState.rounds -= 1;
      japaState.beads = 107;
      if (japaState.lifetimeRounds > 0) japaState.lifetimeRounds -= 1;
      if (japaState.lifetimeBeads > 0) japaState.lifetimeBeads -= 1;
    }
    saveJapaState();
    renderJapaUI();
  };

  window.completeFullRound = function () {
    const remain = 108 - japaState.beads;
    japaState.beads = 0;
    japaState.rounds += 1;
    japaState.lifetimeRounds += 1;
    japaState.lifetimeBeads += remain;
    playOfflineBeadTone('round');
    if (japaState.vibrate && navigator.vibrate) navigator.vibrate([60, 40, 80]);
    saveJapaState();
    renderJapaUI();
  };

  window.resetCurrentBeads = function () {
    japaState.beads = 0;
    saveJapaState();
    renderJapaUI();
  };

  window.resetAllJapa = function () {
    japaState.beads = 0;
    japaState.rounds = 0;
    saveJapaState();
    renderJapaUI();
  };

  window.setJapaDailyTarget = function (rounds) {
    const val = Math.max(1, Math.min(192, parseInt(rounds, 10) || 16));
    japaState.dailyTarget = val;
    saveJapaState();
    syncJapaControlsUI();
    renderJapaUI();
  };

  window.promptCustomJapaTarget = function () {
    const ans = window.prompt('Enter your Daily Japa Target Rounds (1 - 192):', String(japaState.dailyTarget));
    if (ans !== null) {
      const n = parseInt(ans, 10);
      if (n > 0) window.setJapaDailyTarget(n);
    }
  };

  window.setJapaSoundMode = function (mode) {
    japaState.soundMode = mode || 'prabhupada';
    if (japaState.soundMode === 'prabhupada') {
      japaState.prabhupadaTrack = 'audio/prabhupada-japa-by-example.mp3';
    } else if (japaState.soundMode === 'prabhupada-group') {
      japaState.prabhupadaTrack = 'audio/prabhupada-group-japa.mp3';
    }
    saveJapaState();
    syncJapaControlsUI();
    updatePrabhupadaPlayerUI();
    if (japaState.soundMode !== 'silent') playOfflineBeadTone('quarter');
  };

  window.togglePrabhupadaContinuous = function () {
    const audioEl = getPrabhupadaAudioEl();
    if (!audioEl) return;
    if (pjTapPauseTimer) {
      clearTimeout(pjTapPauseTimer);
      pjTapPauseTimer = null;
    }
    if (!pjContinuousActive || audioEl.paused) {
      attachAudioSourceFallback(audioEl);
      const src = getPjEffectiveSrc(japaState.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3', 0);
      if (!audioEl.getAttribute('src') || audioEl.getAttribute('src') !== src) {
        audioEl.src = src;
      }
      audioEl.playbackRate = japaState.prabhupadaSpeed || 1.0;
      audioEl.volume = Math.max(0, Math.min(1, (Number.isFinite(japaState.prabhupadaVolumePercent) ? japaState.prabhupadaVolumePercent : 90) / 100));
      pjContinuousActive = true;
      audioEl.play().catch(() => {
        if (!japaState.prabhupadaOnlineMode && tryAudioFallbackUrl(audioEl)) {
          audioEl.play().catch(() => {
            pjContinuousActive = false;
            speakOfflineMantra();
          });
        } else {
          const meta = getPjTrackMeta(japaState.prabhupadaTrack);
          if (meta.online && meta.online.length > 0 && audioEl.getAttribute('src') !== meta.online[0]) {
            audioEl.src = meta.online[0];
            audioEl.play().catch(() => {
              pjContinuousActive = false;
              speakOfflineMantra();
            });
          } else {
            pjContinuousActive = false;
            speakOfflineMantra();
          }
        }
      });
    } else {
      pjContinuousActive = false;
      audioEl.pause();
    }
    updatePrabhupadaPlayerUI();
  };

  window.setPrabhupadaTrack = function (src) {
    const audioEl = getPrabhupadaAudioEl();
    japaState.prabhupadaTrack = normalizeLogicalAudioPath(src) || 'audio/prabhupada-japa-by-example.mp3';
    saveJapaState();
    if (audioEl) {
      attachAudioSourceFallback(audioEl);
      const wasPlaying = !audioEl.paused && pjContinuousActive;
      audioEl.src = getPjEffectiveSrc(japaState.prabhupadaTrack, 0);
      audioEl.playbackRate = japaState.prabhupadaSpeed || 1.0;
      if (wasPlaying) audioEl.play().catch(() => {});
    }
    updatePrabhupadaPlayerUI();
  };

  window.prevPrabhupadaTrack = function () {
    const cur = normalizeLogicalAudioPath(japaState.prabhupadaTrack || PJ_TRACK_LIST[0].path);
    const idx = PJ_TRACK_LIST.findIndex((t) => t.path === cur);
    const prevIdx = idx <= 0 ? PJ_TRACK_LIST.length - 1 : idx - 1;
    window.setPrabhupadaTrack(PJ_TRACK_LIST[prevIdx].path);
  };

  window.nextPrabhupadaTrack = function () {
    const cur = normalizeLogicalAudioPath(japaState.prabhupadaTrack || PJ_TRACK_LIST[0].path);
    const idx = PJ_TRACK_LIST.findIndex((t) => t.path === cur);
    const nextIdx = (idx + 1) % PJ_TRACK_LIST.length;
    window.setPrabhupadaTrack(PJ_TRACK_LIST[nextIdx].path);
  };

  window.stopPrabhupadaJapa = function () {
    const audioEl = getPrabhupadaAudioEl();
    pjContinuousActive = false;
    if (pjTapPauseTimer) {
      clearTimeout(pjTapPauseTimer);
      pjTapPauseTimer = null;
    }
    if (audioEl) {
      audioEl.pause();
      try { audioEl.currentTime = 0; } catch (_) {}
    }
    updatePrabhupadaPlayerUI();
  };

  window.seekPrabhupadaPercent = function (pctVal) {
    const audioEl = getPrabhupadaAudioEl();
    if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
    const pct = Math.max(0, Math.min(100, parseFloat(pctVal) || 0));
    try {
      audioEl.currentTime = (pct / 100) * audioEl.duration;
    } catch (_) {}
    updatePrabhupadaProgressUI();
  };

  window.setPrabhupadaVolume = function (pctVal) {
    const pct = Math.max(0, Math.min(100, parseFloat(pctVal)));
    japaState.prabhupadaVolumePercent = Number.isFinite(pct) ? Math.round(pct) : 90;
    const audioEl = getPrabhupadaAudioEl();
    if (audioEl) audioEl.volume = japaState.prabhupadaVolumePercent / 100;
    saveJapaState();
    updatePrabhupadaPlayerUI();
  };

  window.togglePrabhupadaOnlineMode = function () {
    const audioEl = getPrabhupadaAudioEl();
    const wasPlaying = Boolean(audioEl && !audioEl.paused && pjContinuousActive);
    japaState.prabhupadaOnlineMode = !japaState.prabhupadaOnlineMode;
    saveJapaState();
    if (audioEl) {
      audioEl.src = getPjEffectiveSrc(japaState.prabhupadaTrack || 'audio/prabhupada-japa-by-example.mp3', 0);
      audioEl.playbackRate = japaState.prabhupadaSpeed || 1.0;
      if (wasPlaying) audioEl.play().catch(() => {});
    }
    updatePrabhupadaPlayerUI();
  };

  window.setPrabhupadaSpeed = function (speed, btn) {
    japaState.prabhupadaSpeed = Number(speed) || 1.0;
    const audioEl = getPrabhupadaAudioEl();
    if (audioEl) audioEl.playbackRate = japaState.prabhupadaSpeed;
    saveJapaState();
    updatePrabhupadaPlayerUI();
  };

  window.toggleJapaVibe = function () {
    japaState.vibrate = !japaState.vibrate;
    if (japaState.vibrate && navigator.vibrate) navigator.vibrate(25);
    saveJapaState();
    syncJapaControlsUI();
  };

  window.togglePanchaBanner = function () {
    japaState.showPancha = !japaState.showPancha;
    saveJapaState();
    syncJapaControlsUI();
  };

  window.setJapaAutoSpeed = function (msVal) {
    if (autoChantTimer) {
      clearInterval(autoChantTimer);
      autoChantTimer = null;
    }
    autoChantSpeedMs = parseInt(msVal, 10) || 0;
    document.querySelectorAll('.japa-auto-speed-sync').forEach((sel) => {
      sel.value = String(autoChantSpeedMs);
    });
    const hint = document.getElementById('japa-tap-hint');
    if (autoChantSpeedMs > 0) {
      autoChantTimer = setInterval(incrementJapaBead, autoChantSpeedMs);
      if (hint) hint.innerHTML = `<strong style="color:#fef08a;">Auto-Chant Active (${(autoChantSpeedMs / 1000).toFixed(1)}s / bead)</strong> &bull; Offline auto-save`;
    } else if (hint) {
      hint.innerHTML = 'Press <kbd>Space</kbd> / Tap anywhere &bull; 100% Offline Auto-Save';
    }
  };

  window.toggleJapaDrone = function () {
    const droneBtns = document.querySelectorAll('.btn-japa-drone-sync');
    if (tanpuraNodes) {
      try {
        tanpuraNodes.master.gain.exponentialRampToValueAtTime(0.0001, tanpuraNodes.ctx.currentTime + 0.25);
        setTimeout(() => {
          tanpuraNodes?.oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
          tanpuraNodes = null;
        }, 280);
      } catch (_) { tanpuraNodes = null; }
      droneBtns.forEach((b) => {
        b.classList.remove('active');
        const sp = b.querySelector('span');
        if (sp) sp.textContent = 'Off';
      });
      return;
    }
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.6);
      filter.connect(master);
      master.connect(ctx.destination);
      // Warm Sa-Pa-Sa Tanpura Drone (138.59Hz C#3, 207.65Hz G#3, 277.18Hz C#4)
      const oscs = [138.59, 207.65, 277.18].map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 2 ? 'sine' : 'sawtooth';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = idx === 1 ? 0.28 : 0.4;
        osc.connect(g);
        g.connect(filter);
        osc.start();
        return osc;
      });
      tanpuraNodes = { ctx, oscs, master };
      droneBtns.forEach((b) => {
        b.classList.add('active');
        const sp = b.querySelector('span');
        if (sp) sp.textContent = 'On';
      });
    } catch (_) {}
  };

  window.toggleJapaWakeLock = async function () {
    const wlBtns = document.querySelectorAll('.btn-japa-wakelock-sync');
    if (wakeLockEnabled && wakeLockSentinel) {
      try { await wakeLockSentinel.release(); } catch (_) {}
      wakeLockSentinel = null;
      wakeLockEnabled = false;
      wlBtns.forEach((b) => {
        b.classList.remove('active');
        const sp = b.querySelector('span');
        if (sp) sp.textContent = 'Off';
      });
      return;
    }
    if ('wakeLock' in navigator) {
      try {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockEnabled = true;
        wlBtns.forEach((b) => {
          b.classList.add('active');
          const sp = b.querySelector('span');
          if (sp) sp.textContent = 'On';
        });
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
        });
        return;
      } catch (_) {}
    }
    wakeLockEnabled = !wakeLockEnabled;
    wlBtns.forEach((b) => {
      b.classList.toggle('active', wakeLockEnabled);
      const sp = b.querySelector('span');
      if (sp) sp.textContent = wakeLockEnabled ? 'Ready' : 'Off';
    });
  };

  window.exportJapaHistory = function (format) {
    const filename = `sri-chaitanya-japa-log-${japaState.date}.${format}`;
    let content = '';
    if (format === 'json') {
      content = JSON.stringify(japaState, null, 2);
    } else {
      const lines = [
        'SRI CHAITANYA MAHAPRABHU - JAPA SADHANA LOG (OFFLINE EXPORT)',
        `Export Date: ${japaState.date}`,
        `Today: ${japaState.rounds} Rounds + ${japaState.beads} Beads (Target: ${japaState.dailyTarget})`,
        `Lifetime Total: ${japaState.lifetimeRounds} Rounds (${japaState.lifetimeBeads} Mantras)`,
        `Current Streak: ${calculateStreakDays()} Day(s)`,
        '',
        '--- Daily History ---',
        ...Object.keys(japaState.history || {}).sort().reverse().map((k) => `${k}: ${japaState.history[k]} Rounds`)
      ];
      content = lines.join('\n');
    }
    try {
      const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/plain' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    } catch (_) {}
  };

  // =========================================================================
  // 4A. SRI CHAITANYA MAHAPRABHU HERO PICTURE SLIDESHOW
  // =========================================================================
  const HERO_SLIDESHOW = [
    {
      src: 'images/chaitanya-mahaprabhu.jpg',
      pill: 'Pancha-Tattva Sankirtana',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Namo Maha-Vadanyaya Krishna-Prema-Pradaya Te'
    },
    {
      src: 'images/slideshow/sankirtana-navadvipa.jpg',
      pill: 'Navadvipa Sankirtana',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Ceto-darpana-marjanam • Sri Krishna Sankirtana'
    },
    {
      src: 'images/slideshow/pancha-tattva.jpg',
      pill: 'Sri Pancha-Tattva',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Jaya Sri Krishna Chaitanya Prabhu Nityananda'
    },
    {
      src: 'images/gaur-nitai.jpg',
      pill: 'Sri Sri Gaura-Nitai',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Most Merciful Golden Avatara & Lord Nityananda'
    },
    {
      src: 'images/slideshow/krsna-caitanya-tree.jpg',
      pill: 'Vrindavan Prema',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Sri Chaitanya Mahaprabhu & Sri Krishna'
    },
    {
      src: 'images/slideshow/radha-bhava-caitanya.jpg',
      pill: 'Radha-Bhava Dyuti-Suvalitam',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Sri Krishna Appearing as Sri Chaitanya Mahaprabhu'
    },
    {
      src: 'images/krishna-chaitanya-lila.jpg',
      pill: 'Abhinna Chaitanya-Krishna',
      title: 'SRI CHAITANYA MAHAPRABHU',
      sub: 'Click to enlarge • Radha-Krishna & Sri Chaitanya Mahaprabhu Lila'
    }
  ];

  let heroSlideIdx = 0;
  let heroSlideTimer = null;
  let heroSlidePaused = false;

  function renderHeroSlideshow() {
    const slidesWrap = document.getElementById('hero-slideshow-slides');
    const dotsWrap = document.getElementById('hero-slide-dots');
    if (!slidesWrap || !dotsWrap) return;

    slidesWrap.innerHTML = HERO_SLIDESHOW.map((s, idx) => `
      <img src="${s.src}" alt="${s.title} — ${s.pill}" class="hero-darshan-img ${idx === 0 ? 'active' : ''}" data-slide="${idx}">
    `).join('');

    dotsWrap.innerHTML = HERO_SLIDESHOW.map((s, idx) => `
      <button type="button" class="hero-slide-dot ${idx === 0 ? 'active' : ''}" onclick="goToHeroSlide(${idx}, event);" aria-label="Show slide ${idx + 1}: ${s.pill}"></button>
    `).join('');

    updateHeroSlideDisplay();
  }

  function updateHeroSlideDisplay() {
    const s = HERO_SLIDESHOW[heroSlideIdx] || HERO_SLIDESHOW[0];
    document.querySelectorAll('#hero-slideshow-slides .hero-darshan-img').forEach((img, idx) => {
      img.classList.toggle('active', idx === heroSlideIdx);
    });
    document.querySelectorAll('#hero-slide-dots .hero-slide-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === heroSlideIdx);
    });
    const counterEl = document.getElementById('hero-slide-counter');
    const pillEl = document.getElementById('hero-slide-pill');
    const titleEl = document.getElementById('hero-slide-title');
    const subEl = document.getElementById('hero-slide-sub');
    if (counterEl) counterEl.textContent = `${heroSlideIdx + 1} / ${HERO_SLIDESHOW.length}`;
    if (pillEl) {
      const pillTx = typeof tr === 'function' ? tr(s.pill) : s.pill;
      pillEl.innerHTML = `<i class="fa-solid fa-sparkles"></i> ${pillTx}`;
    }
    if (titleEl) {
      titleEl.textContent = typeof tr === 'function' ? tr(s.title) : s.title;
      if (titleEl.firstChild) titleEl.firstChild._i18nOrig = s.title;
    }
    if (subEl) {
      subEl.textContent = typeof tr === 'function' ? tr(s.sub) : s.sub;
      if (subEl.firstChild) subEl.firstChild._i18nOrig = s.sub;
    }
  }

  function startHeroSlideshowTimer() {
    if (heroSlideTimer) clearInterval(heroSlideTimer);
    if (heroSlidePaused) return;
    heroSlideTimer = setInterval(() => {
      heroSlideIdx = (heroSlideIdx + 1) % HERO_SLIDESHOW.length;
      updateHeroSlideDisplay();
    }, 4200);
  }

  function initHeroSlideshow() {
    renderHeroSlideshow();
    const frame = document.getElementById('hero-slideshow-frame');
    if (frame) {
      frame.addEventListener('mouseenter', () => {
        if (heroSlideTimer) clearInterval(heroSlideTimer);
      });
      frame.addEventListener('mouseleave', () => {
        if (!heroSlidePaused) startHeroSlideshowTimer();
      });
    }
    startHeroSlideshowTimer();
  }

  window.heroSlideStep = function (delta, evt) {
    if (evt) evt.stopPropagation();
    heroSlideIdx = (heroSlideIdx + delta + HERO_SLIDESHOW.length) % HERO_SLIDESHOW.length;
    updateHeroSlideDisplay();
    startHeroSlideshowTimer();
  };

  window.goToHeroSlide = function (idx, evt) {
    if (evt) evt.stopPropagation();
    heroSlideIdx = Math.max(0, Math.min(idx, HERO_SLIDESHOW.length - 1));
    updateHeroSlideDisplay();
    startHeroSlideshowTimer();
  };

  window.toggleHeroSlideshow = function (evt) {
    if (evt) evt.stopPropagation();
    heroSlidePaused = !heroSlidePaused;
    const btn = document.getElementById('hero-slide-playpause');
    if (btn) {
      btn.innerHTML = heroSlidePaused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
    }
    if (heroSlidePaused) {
      if (heroSlideTimer) clearInterval(heroSlideTimer);
    } else {
      startHeroSlideshowTimer();
    }
  };

  window.openHeroSlideshowLightbox = function () {
    const s = HERO_SLIDESHOW[heroSlideIdx] || HERO_SLIDESHOW[0];
    window.openLightbox(s.src, `${s.title} — ${s.pill}`, s.sub.replace('Click to enlarge • ', ''));
  };

  // =========================================================================
  // 4B. FULL-SCREEN EKADASI VRAT KATHA, LANGUAGE & ISKCON EKADASI PRASADAM
  // =========================================================================
  const ISKCON_EKADASI_PRASADAM = {
    offeringProtocol: {
      en: [
        'Cook all Ekadasi Anukalpa dishes strictly without grains, pulses/beans, mustard oil, sesame oil, onion, garlic, or store-bought spice mixes containing hing/rice flour.',
        'Place fresh Tulasi leaves on every cooked item and water before offering on Srila Prabhupada and Sri Sri Radha-Krishna\'s altar.',
        'Chant Srila Prabhupada Pranama, Sri Gauranga Pranama, Sri Krishna Pranama, Pancha-Tattva Mantra, and HARE KRISHNA MAHA MANTRA 3 times each, wait 5–10 minutes, and honor as Maha-Prasadam.',
        'Fasting Tiers: (1) Nirjala — without food or water; (2) Sajala / Phalahari — water, fruits & milk; (3) Anukalpa — single or light non-grain Ekadasi Prasadam meal.',
        'On Ekadasi, increase HARE KRISHNA MAHA MANTRA chanting (minimum 16 rounds), study Bhagavad-gita & Srimad-Bhagavatam, and avoid daytime sleeping.',
        'On Dvadasi morning, break the fast (Parana) strictly within the Vaishnava calendar window by honoring offered grain Prasadam.'
      ],
      ta: [
        'ஏகாதசி பிரசாதம் (Anukalpa) தயாரிக்கும்போது தானியங்கள், பருப்பு வகைகள், கடுகு, எள், பெருங்காயம், வெங்காயம், பூண்டு மற்றும் கடையில் வாங்கிய கலப்பட மசாலாக்களை முற்றிலும் தவிர்க்கவும்.',
        'சமைத்த அனைத்து உணவுகளிலும் நீரிலும் சுத்தமான துளசி இலைகளை வைத்து, ஸ்ரீல பிரபுபாதர் மற்றும் பகவான் ஸ்ரீ கிருஷ்ணருக்கு நைவேத்தியம் சமர்ப்பிக்கவும்.',
        'ஸ்ரீல பிரபுபாதர் பிரணாம், ஸ்ரீ கௌராங்க பிரணாம், ஸ்ரீ கிருஷ்ண பிரணாம், பஞ்சதத்வ மந்திரம் மற்றும் ஹரே கிருஷ்ண மஹாமந்திரம் ஆகியவற்றை தலா 3 முறை உச்சரித்து 5–10 நிமிடங்கள் காத்திருந்து பிரசாதமாக ஏற்கவும்.',
        'விரத நிலைகள்: (1) நிர்ஜலா — நீர் கூட அருந்தாமல்; (2) சஜலா / ஃபராலி — துளசி தீர்த்தம், பழம் மற்றும் பால் மட்டும்; (3) அனுகல்பம் — தானியம் தவிர்த்த ஏகாதசி பிரசாதம்.',
        'ஏகாதசி அன்று குறைந்தது 16 சுற்றுகள் ஹரே கிருஷ்ண மஹாமந்திரம் ஜபம் செய்து, பகவத் கீதை / பாகவதம் படித்து, பகல் உறக்கத்தைத் தவிர்க்கவும்.',
        'மறுநாள் துவாதசி அன்று வைஷ்ணவ நாட்காட்டியில் குறிப்பிட்ட பாரண நேரத்திற்குள் பகவானுக்கு நைவேத்தியம் செய்யப்பட்ட தானியப் பிரசாதம் உண்டு விரதத்தை முடிக்க வேண்டும்.'
      ]
    },
    allowedGroups: [
      {
        titleEn: 'Milk & Dairy Products',
        titleTa: 'பால் மற்றும் பால் பொருட்கள்',
        en: 'Pure cow milk, curd/yogurt, buttermilk, homemade butter, pure cow ghee, fresh paneer, chenna, homemade khoya/mawa.',
        ta: 'பால், தயிர், மோர், வெண்ணெய், சுத்தமான நெய், பன்னீர், பாலாடைக்கட்டி.'
      },
      {
        titleEn: 'Roots, Tubers & Nuts',
        titleTa: 'கிழங்கு வகைகள் & கொட்டைகள்',
        en: 'Potato, sweet potato, tapioca/cassava, elephant yam, taro root, carrot, beetroot, roasted peanuts, coconut.',
        ta: 'உருளைக்கிழங்கு, சர்க்கரை வள்ளிக்கிழங்கு, மரவள்ளிக்கிழங்கு, பனங்கிழங்கு, கேரட், பீட்ரூட், சேனைக்கிழங்கு, சேப்பங்கிழங்கு, கருணைக்கிழங்கு, வேர்க்கடலை, தேங்காய்.'
      },
      {
        titleEn: 'ISKCON Anukalpa Grain Alternatives',
        titleTa: 'அரிசி / தானியத்திற்கு மாற்று பொருட்கள்',
        en: 'Sabudana (sago pearls), Kuttu (buckwheat flour), Singhara (water chestnut flour), Rajgira (amaranth), Arrowroot, Samak/Samvat (little/barnyard millet where locally accepted), Quinoa (note: some temples restrict quinoa/samak, stick to Sabudana/Kuttu/Singhara/Rajgira for strictest standard).',
        ta: 'ஜவ்வரசி (Sabudana), ராஜ்கிரா (Amaranth), குட்டு (Buckwheat), சிங்காரா மாவு, சாமை (Samak), கின்வா (Quinoa) — (மிகக் கடுமையான இஸ்கான் வழக்கப்படி ஜவ்வரிசி, குட்டு, சிங்காரா, ராஜ்கிரா சிறந்தது).'
      },
      {
        titleEn: 'Fresh Fruits & Dry Fruits',
        titleTa: 'பழவகைகள் & உலர் பழங்கள்',
        en: 'Banana, mango, jackfruit, guava, apple, pomegranate, orange, mosambi, papaya, watermelon, cucumber, pear, sapota, grapes; cashews, almonds, pistachios, raisins, figs, walnuts, dates.',
        ta: 'வாழைப்பழம், மா, பலா, கொய்யா, ஆப்பிள், மாதுளை, ஆரஞ்சு, சாத்துக்குடி, பப்பாளி, தர்பூசணி, வெள்ளரிப்பழம், பேரிக்காய், சப்போட்டா, திராட்சை; முந்திரி, பாதாம், பிஸ்தா, உலர் திராட்சை, அத்தி, வால்நட், பேரீட்சை.'
      },
      {
        titleEn: 'Vegetables, Oils, Sweeteners & Spices',
        titleTa: 'காய்கறிகள், எண்ணெய், இனிப்பு & மசாலா',
        en: 'Pumpkin, ash gourd, raw banana, cucumber, green chilli, ginger, lemon, coriander, mint, tomato/capsicum/brinjal/okra (Summary.one lists them, though strictest ISKCON temples avoid tomato/okra/leafy greens — follow your temple authority). Oils: pure ghee, coconut oil, groundnut oil. Salt: Sendha Namak (rock salt). Spices: cumin, black pepper, cardamom, clove, cinnamon, bay leaf, dry ginger. Sweeteners: jaggery, palm jaggery, country sugar, honey.',
        ta: 'பூசணி, பரங்கி, வாழைக்காய், வெள்ளரிக்காய், பச்சைமிளகாய், இஞ்சி, எலுமிச்சை, கொத்தமல்லி, புதினா, தக்காளி, கத்தரிக்காய், வெண்டைக்காய், கேப்சிகம் (கடுமையான கோவில் நியமப்படி இந்துப்பு, சீரகம், மிளகு, இஞ்சி, சுத்தமான நெய், தேங்காய்/கடலை எண்ணெய், வெல்லம், நாட்டுச்சர்க்கரை, தேன் சிறந்தது).'
      }
    ],
    restrictedGroups: [
      {
        titleEn: 'All Grains & Flours (Strictly Prohibited)',
        titleTa: 'தானியங்கள் & மாவுப்பொருட்கள் (முற்றிலும் தவிர்க்கவும்)',
        en: 'Rice (white, brown, basmati, poha/aval), wheat, atta, maida, rava/suji, vermicelli/semiya, oats, corn/maize, barley, rye, bajra, jowar, ragi, rice flour, besan (chickpea flour).',
        ta: 'அரிசி, கோதுமை, அவல், சோளம், கம்பு, கேழ்வரகு, வரகு, திணை, குதிரைவாலி, ரவை, கோதுமை ரவை, சேமியா, ஓட்ஸ், மைதா, அரிசி மாவு, கடலை மாவு.'
      },
      {
        titleEn: 'All Pulses, Dals & Beans',
        titleTa: 'பருப்பு மற்றும் பயறு வகைகள்',
        en: 'Toor dal, chana dal, moong dal, urad dal, masoor dal, rajma, chickpeas, green peas, cowpeas, horse gram, soy, green beans, cluster beans, broad beans.',
        ta: 'துவரம்பருப்பு, கடலைப்பருப்பு, பயத்தம்பருப்பு, உளுத்தம்பருப்பு, கொண்டக்கடலை, பச்சைப்பயிறு, பட்டாணி, ராஜ்மா, காராமணி, கொள்ளு, சோயா, பீன்ஸ், அவரைக்காய், கொத்தவரங்காய்.'
      },
      {
        titleEn: 'Restricted Oils, Seasonings & Vegetables',
        titleTa: 'தவிர்க்க வேண்டிய எண்ணெய், தாளிப்பு & உணவுகள்',
        en: 'Sesame seeds (til), sesame oil, mustard seeds, mustard oil, refined/palm oils, corn oil, hing/asafoetida (contains wheat), fenugreek (methi), store-bought spice powders, white refined sugar, coffee, tea, green tea, onion, garlic, mushrooms, and leafy greens (spinach/cabbage/curry leaves in Ekadasi Mahatmya).',
        ta: 'நல்லெண்ணெய் (எள் எண்ணெய்), ரிஃபைண்ட் ஆயில், பாமாயில், கடுகு எண்ணெய், கடுகு, எள், வெந்தயம், கருஞ்சீரகம், பெருங்காயம், கடையில் வாங்கிய மசாலாப் பொடிகள், காபி, டீ, க்ரீன் டீ, வெள்ளை சீனி, காளான், பூண்டு, வெங்காயம் மற்றும் கீரை வகைகள்.'
      }
    ],
    recipes: [
      {
        titleEn: '1. Sabudana (Javvarisi) Khichdi — Classic ISKCON Ekadasi',
        titleTa: '1. ஜவ்வரிசி கிச்சடி (இஸ்கான் ஏகாதசி சிறப்பு)',
        en: 'Soak 1 cup Sabudana in water (just submerged) for 3–4 hrs until soft. Heat pure ghee, splutter cumin seeds, green chilli, grated ginger, and diced boiled potatoes. Add roasted crushed peanuts, Sendha Namak (rock salt), soaked Sabudana, lemon juice, and fresh coriander. Cook 3–4 mins until pearls turn translucent. Offer with Tulasi.',
        ta: '1 கப் ஜவ்வரிசியை 3–4 மணி நேரம் ஊறவைக்கவும். சுத்தமான நெய்யில் சீரகம், பச்சைமிளகாய், துருவிய இஞ்சி, வேகவைத்த உருளைக்கிழங்கு துண்டுகள் வதக்கி, பொடித்த வறுத்த வேர்க்கடலை, இந்துப்பு, ஊறிய ஜவ்வரிசி, எலுமிச்சை சாறு மற்றும் கொத்தமல்லி சேர்த்து கிளறி நைவேத்தியம் செய்யவும்.'
      },
      {
        titleEn: '2. Ekadasi Aloo Jeera Sabzi & Kuttu / Samak Poori',
        titleTa: '2. ஏகாதசி உருளைக்கிழங்கு சீரக கறி & சாமை பூரி/சப்பாத்தி',
        en: 'Boil and cube potatoes; saute in pure ghee with cumin, grated ginger, green chilli, Sendha Namak, and black pepper. Pair with pooris/chapatis made from mashed boiled potato + Samak/Kuttu/Singhara flour + rock salt, fried in pure ghee or peanut oil.',
        ta: 'சாமை மாவுடன் வேகவைத்த மசித்த உருளைக்கிழங்கு, இந்துப்பு சேர்த்து பிசைந்து சப்பாத்தி / பூரி செய்யலாம். நெய் அல்லது கடலை எண்ணெய் மட்டுமே பயன்படுத்தவும். சீரகம், இஞ்சி, பச்சைமிளகாய், இந்துப்பு சேர்த்த உருளைக்கிழங்கு சப்ஜியுடன் பரிமாறவும்.'
      },
      {
        titleEn: '3. Sabudana & Samak Idli with Mint-Coconut Chutney',
        titleTa: '3. ஜவ்வரிசி / சாமை இட்லி & புதினா-தேங்காய் சட்னி (Summary.one)',
        en: 'Grind 1 cup Samak & 1/4 cup Sabudana coarsely; mix with curd, rock salt (or grated potato, green chilli & coriander) to idli batter consistency, rest 30 mins, and steam. Serve with chutney ground from 2 bunches mint, green chillies, raw mango, and 3 tbsp grated coconut (or roasted peanut-coconut chutney).',
        ta: '1 கப் சாமை, 1/4 கப் ஜவ்வரிசியை தனித்தனியாக கொரகொரப்பாகப் பொடித்து தயிர், இந்துப்பு (அல்லது உருளைக்கிழங்கு, பச்சைமிளகாய், கொத்தமல்லி) சேர்த்து இட்லி மாவு பதத்தில் கரைத்து 30 நிமிடம் ஊறவைத்து இட்லி செய்யவும். புதினா, பச்சைமிளகாய், மாங்காய், தேங்காய் அல்லது வேர்க்கடலை சட்னியுடன் பரிமாறவும்.'
      },
      {
        titleEn: '4. Ekadasi Dosai & Roasted Peanut Chutney',
        titleTa: '4. ஏகாதசி தோசை & வேர்க்கடலை சட்னி (Summary.one)',
        en: 'Wash and soak 250g Samak and 2 tbsp Sabudana for 2 hours. Grind smooth with curd and rock salt, ferment/rest 2 hours, and make crispy dosais using ghee, coconut oil, or peanut oil. Grind roasted peanuts, coconut, green chilli, lemon juice, and rock salt for chutney.',
        ta: '1 டம்ளர் (250g) சாமை மற்றும் 2 ஸ்பூன் ஜவ்வரிசியை 2 மணி நேரம் ஊறவைத்து தயிர், இந்துப்பு சேர்த்து அரைத்து 2 மணி நேரம் கழித்து நெய்/கடலை எண்ணெயில் தோசை வார்க்கவும். வறுத்த வேர்க்கடலை, தேங்காய், பச்சைமிளகாய், எலுமிச்சை சாறு, உப்பு சேர்த்து சட்னி அரைக்கவும்.'
      },
      {
        titleEn: '5. Ekadasi Pulao & Potato-Curd Raita',
        titleTa: '5. ஏகாதசி புலாவ் & உருளைக்கிழங்கு தயிர் பச்சடி (Summary.one)',
        en: 'Temper cumin, cinnamon, cloves, and cardamom in ghee; saute washed Samak/Quinoa, add water and rock salt, and cook fluffy pulao. Serve with boiled potato, green chilli, ginger, coriander mixed into fresh curd.',
        ta: 'நெய்யில் சீரகம், பட்டை, கிராம்பு, ஏலக்காய் தாளித்து கழுவிய சாமை/கின்வா சேர்த்து வதக்கி தண்ணீர், இந்துப்பு சேர்த்து புலாவ் செய்யவும். வேகவைத்த உருளைக்கிழங்கு, பச்சைமிளகாய், இஞ்சி, மல்லித்தழை சேர்த்த தயிர் பச்சடியுடன் நைவேத்தியம் செய்யவும்.'
      },
      {
        titleEn: '6. Sabudana (Javvarisi) Payasam / Kheer',
        titleTa: '6. ஜவ்வரிசி பாயசம் (Summary.one)',
        en: 'Wash Sabudana well, soak 1 hour, cook in boiling water until translucent. Add warm milk, jaggery, cardamom powder, grated coconut, and ghee-roasted cashews & raisins.',
        ta: 'ஜவ்வரிசியை நன்கு கழுவி 1 மணி நேரம் ஊறவைத்து கொதிக்கும் நீரில் வேகவைக்கவும். பின் பால், வெல்லம், ஏலக்காய் பொடி, தேங்காய் துருவல் மற்றும் நெய்யில் வறுத்த முந்திரி, திராட்சை சேர்த்துப் பரிமாறவும்.'
      },
      {
        titleEn: '7. Sabudana Peanut Adai / Thalipeeth & Boiled Peanut Sundal',
        titleTa: '7. ஜவ்வரிசி வேர்க்கடலை அடை & சுண்டல் (Summary.one)',
        en: 'Soak 1 cup Sabudana in hot water 1 hr and drain; mix with crushed roasted peanuts, 1 cup grated potato, chopped green chilli, coriander, cumin powder, and rock salt; pat into flat rotis on tawa with ghee. Or boil overnight-soaked peanuts and temper with cumin, ginger, green chilli, grated carrot & coconut.',
        ta: '1 கப் ஜவ்வரிசியை வெந்நீரில் 1 மணி நேரம் ஊறவைத்து வடித்து, பொடித்த வேர்க்கடலை, துருவிய உருளைக்கிழங்கு, பச்சைமிளகாய், மல்லி இலை, சீரகத்தூள், உப்பு சேர்த்து தோசைக்கல்லில் அடையாகத் தட்டி எடுக்கவும். ஊறவைத்த வேர்க்கடலையை வேகவைத்து சீரகம், இஞ்சி, கேரட், தேங்காய் சேர்த்து சுண்டல் செய்யவும்.'
      },
      {
        titleEn: '8. Carrot Badam Milk, Ginger-Mint Drink & Lemon Panakam',
        titleTa: '8. கேரட் பால், இஞ்சி-மல்லி பானம் & எலுமிச்சை பானகம் (Summary.one)',
        en: '(a) Boil peeled carrots, blend with cardamom, simmer in milk with country sugar & ghee-fried cashews. (b) Crush ginger, cardamom, coriander seeds with mint, boil in water & sweeten with palm candy. (c) Mix 2 glasses water with juice of 1 lemon, dry ginger pinch, jaggery & cardamom.',
        ta: '(அ) வேகவைத்த கேரட்டை ஏலக்காயுடன் அரைத்து பாலில் கொதிக்கவைத்து நாட்டுச்சர்க்கரை, நெய் முந்திரி சேர்க்கவும். (ஆ) இஞ்சி, ஏலக்காய், மல்லி, புதினா கொதிக்கவைத்து பனங்கற்கண்டு சேர்க்கவும். (இ) 2 டம்ளர் நீரில் எலுமிச்சை, சுக்கு பொடி, வெல்லம், ஏலக்காய் கலந்து பருகவும்.'
      },
      {
        titleEn: '9. Dry Fruit Laddu, Honey Fruit Salad & Rajgira Halwa',
        titleTa: '9. உலர் பழ லட்டு, தேன் பழ சாலட் & ராஜ்கிரா அல்வா (Summary.one)',
        en: 'Roast almonds, cashews, dates, and peanuts lightly in ghee with cardamom powder and roll into Dry Fruit Laddus. Toss fresh seasonal fruits with pure honey, or roast Rajgira (amaranth) flour in ghee with warm milk & jaggery for Ekadasi Halwa.',
        ta: 'பாதாம், முந்திரி, பேரீச்சம்பழம், வறுத்த வேர்க்கடலையை சிறிதளவு நெய்யில் வறுத்து ஏலக்காய் சேர்த்து லட்டு பிடிக்கவும். பழங்களை தேனுடன் கலந்து உண்ணலாம்; அல்லது ராஜ்கிரா மாவை நெய்யில் வறுத்து பால், வெல்லம் சேர்த்து அல்வா செய்யலாம்.'
      }
    ],
    ulcerAndScience: {
      en: [
        'Scientific Basis (Summary.one): Refraining from grains and pulses on Ekadasi gives the digestive system vital rest, helps cleanse accumulated metabolic toxins, reduces inflammation, supports blood pressure & blood sugar balance, stimulates endorphins (mental positivity), and promotes cellular renewal.',
        'Ulcer / Acidity Friendly Ekadasi Foods: Avoid very sour/citrus fruits, chillies, heavy fried foods, and long empty-stomach gaps; take small portions frequently. Prefer curd, buttermilk, coconut milk, almond milk, tender coconut water, cucumber, sweet potato, potato, pumpkin, carrot, beetroot, papaya, banana, apple, pear, pomegranate, figs & dates.',
        'Fasting Headache Relief: Drink more pure water than usual, tender coconut water, fresh milk, or non-citrus fruit juices.'
      ],
      ta: [
        'அறிவியல் பலன்கள் (Summary.one): ஏகாதசி அன்று தானியங்கள் & பருப்புகள் தவிர்ப்பதால் செரிமான அமைப்புக்கு ஓய்வு கிடைக்கிறது; உடலின் நச்சுக்கள் (Toxins) நீங்கி இரத்தம் சுத்திகரிக்கப்படுகிறது; அழற்சி குறைகிறது; இரத்த அழுத்தம் & சர்க்கரை சீராகிறது; நல்ல ஹார்மோன்கள் (Endorphins) சுரந்து மன உறுதி பிறக்கிறது; நோய் எதிர்ப்பு சக்தி அதிகரிக்கிறது.',
        'அல்சர் / அசிடிட்டிக்கான ஏகாதசி உணவு: அதிக புளிப்பு, காரம் (மிளகாய்/மசாலா), எண்ணெயில் பொரித்த உணவு, காபி/தேநீர் மற்றும் நீண்ட நேர பட்டினி தவிர்க்கவும். சிறிய உணவுகளை அடிக்கடி எடுக்கவும்: ஜவ்வரிசி இட்லி/தோசை, தயிர், மோர், தேங்காய்/பாதாம் பால், இளநீர், வெள்ளரிக்காய், சர்க்கரைவள்ளி கிழங்கு, உருளைக்கிழங்கு, பூசணி, கேரட், பப்பாளி, வாழைப்பழம், ஆப்பிள், மாதுளை, அத்தி, பேரீட்சை சிறந்தது.',
        'விரதத் தலைவலி நீங்க: வழக்கத்தை விட அதிகமாகத் தண்ணீர், இளநீர், பால் மற்றும் பழச்சாறுகள் பருகவும்.'
      ]
    }
  };

  let ekadasiFsState = {
    mode: 'katha',
    ekadasiIdx: 0,
    activeTab: 'katha',
    lang: 'en'
  };

  function formatKathaParagraphs(rawText) {
    if (!rawText) return '';
    return rawText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p class="ekadasi-fs-para">${p.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function findTamilKathaExcerpts(item) {
    const sumLines = window.NOTEBOOK_ARCHIVE?.ekadasiSummaryTamil || [];
    if (!sumLines.length) return [];
    const baseTamil = (item.tamil || '').split('(')[0].replace('ஏகாதசி', '').trim();
    const engWord = (item.name || '').split(/[\s(]+/)[0].toLowerCase();
    // Map English names to specific Tamil story anchors in Summary.one
    const storyKeywords = {
      utpanna: ['ஏகாதசி பிறந்த கதை', 'முரா'],
      saphala: ['லும்பாகா', 'சபலா', 'சம்பாவதி'],
      putrada: ['சுகேதுமான்', 'புத்ரதா'],
      'sat-tila': ['ஷட்தில', 'தல்பிய'],
      bhaimi: ['மால்யவான்', 'புஷ்பவதி', 'ஜய ஏகாதசி'],
      vijaya: ['பகதல்பிய', 'விஜய ஏகாதசி'],
      amalaki: ['மந்தாதா', 'சித்ரரதா', 'அமலகி'],
      papamocani: ['மஞ்சுகோஷா', 'மேதாவி', 'பாபமோசினி']
    };
    const keys = storyKeywords[engWord] || [baseTamil].filter(Boolean);
    const matches = [];
    sumLines.forEach((line) => {
      if (line.startsWith('HYPERLINK')) return;
      if (keys.some((k) => k && line.includes(k))) matches.push(line);
    });
    return matches;
  }

  function buildPrasadamSectionHtml(langMode) {
    const showEn = langMode === 'en' || langMode === 'both';
    const showTa = langMode === 'ta' || langMode === 'both';
    const pr = ISKCON_EKADASI_PRASADAM;

    const protocolHtml = `
      <div class="ekadasi-fs-card prasadam-hero-card">
        <div class="ekadasi-fs-card-head" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:0.6rem;">
          <div>
            <span class="ekadasi-fs-pill"><i class="fa-solid fa-hands-praying"></i> ${tr('ISKCON Ekadasi Prasadam Standard')}</span>
            <h3>${showTa && !showEn ? 'இஸ்கான் ஏகாதசி பிரசாதம் & நைவேத்திய விதிகள்' : 'ISKCON Ekadasi Prasadam Offering & Fasting Protocol'}</h3>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="shareEkadasiPrasadamProtocol();"><i class="fa-solid fa-share-nodes"></i> ${tr('Share')}</button>
        </div>
        ${showEn ? `<ul class="ekadasi-fs-ul">${pr.offeringProtocol.en.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
        ${showTa ? `<ul class="ekadasi-fs-ul tamil-text" style="${showEn ? 'margin-top:0.85rem;padding-top:0.85rem;border-top:1px dashed var(--border-card);' : ''}">${pr.offeringProtocol.ta.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
      </div>
    `;

    const recipesHtml = `
      <div class="ekadasi-fs-section-heading" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
        <div>
          <h3><i class="fa-solid fa-utensils text-amber"></i> ${showTa && !showEn ? 'இஸ்கான் ஏகாதசி பிரசாத சமையல் குறிப்புகள் (Recipes)' : 'ISKCON Ekadasi Prasadam Recipes (Anukalpa)'}</h3>
          <p>${showTa && !showEn ? 'Summary.one மற்றும் இஸ்கான் ஏகாதசி சிறப்பு பிரசாத செய்முறைகள்' : 'Complete recipes from 2.EKADASI\\Summary.one & classic ISKCON Ekadasi Anukalpa Prasadam'}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="shareAllEkadasiRecipes();"><i class="fa-solid fa-share-nodes"></i> Share All Recipes</button>
      </div>
      <div class="ekadasi-fs-grid-2">
        ${pr.recipes.map((r, rIdx) => `
          <article class="ekadasi-fs-card recipe-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <h4>${showTa && !showEn ? r.titleTa : r.titleEn}</h4>
              <button type="button" class="btn btn-outline btn-sm" style="padding:0.25rem 0.55rem;font-size:0.74rem;flex-shrink:0;" onclick="shareEkadasiRecipe(${rIdx});"><i class="fa-solid fa-share-nodes"></i> ${tr('Share')}</button>
            </div>
            ${showEn && showTa ? `<p class="tamil-text ekadasi-sub-ta">${r.titleTa}</p>` : ''}
            ${showEn ? `<p class="ekadasi-fs-text">${r.en}</p>` : ''}
            ${showTa ? `<p class="ekadasi-fs-text tamil-text" style="${showEn ? 'margin-top:0.5rem;padding-top:0.5rem;border-top:1px dashed var(--border-card);' : ''}">${r.ta}</p>` : ''}
          </article>
        `).join('')}
      </div>
    `;

    return protocolHtml + recipesHtml;
  }

  function buildRulesSectionHtml(langMode) {
    const showEn = langMode === 'en' || langMode === 'both';
    const showTa = langMode === 'ta' || langMode === 'both';
    const pr = ISKCON_EKADASI_PRASADAM;

    return `
      <div class="ekadasi-fs-section-heading">
        <h3><i class="fa-solid fa-leaf text-amber"></i> ${showTa && !showEn ? 'ஏகாதசி அன்று அனுமதிக்கப்பட்ட & தவிர்க்க வேண்டிய உணவுகள்' : 'Permitted Ekadasi Ingredients & Restricted Foods'}</h3>
      </div>
      <div class="ekadasi-fs-grid-2">
        <div class="ekadasi-fs-card rule-card-allow">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <h4><i class="fa-solid fa-circle-check" style="color:#16a34a;"></i> ${showTa && !showEn ? 'பயன்படுத்தக்கூடிய பொருட்கள் (Allowed)' : 'Permitted on Ekadasi (Allowed)'}</h4>
            <button type="button" class="btn btn-outline btn-sm" onclick="shareEkadasiRuleCard('allow');"><i class="fa-solid fa-share-nodes"></i> ${tr('Share')}</button>
          </div>
          <div class="ekadasi-fs-group-stack">
            ${pr.allowedGroups.map((g) => `
              <div class="ekadasi-food-group">
                <strong>${showTa && !showEn ? g.titleTa : g.titleEn}${showEn && showTa ? ` • <span class="tamil-text">${g.titleTa}</span>` : ''}</strong>
                ${showEn ? `<p>${g.en}</p>` : ''}
                ${showTa ? `<p class="tamil-text">${g.ta}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ekadasi-fs-card rule-card-avoid">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <h4><i class="fa-solid fa-ban" style="color:#dc2626;"></i> ${showTa && !showEn ? 'தவிர்க்கப்படவேண்டியவை (Strictly Avoid)' : 'Strictly Restricted on Ekadasi (Avoid)'}</h4>
            <button type="button" class="btn btn-outline btn-sm" onclick="shareEkadasiRuleCard('avoid');"><i class="fa-solid fa-share-nodes"></i> ${tr('Share')}</button>
          </div>
          <div class="ekadasi-fs-group-stack">
            ${pr.restrictedGroups.map((g) => `
              <div class="ekadasi-food-group">
                <strong>${showTa && !showEn ? g.titleTa : g.titleEn}${showEn && showTa ? ` • <span class="tamil-text">${g.titleTa}</span>` : ''}</strong>
                ${showEn ? `<p>${g.en}</p>` : ''}
                ${showTa ? `<p class="tamil-text">${g.ta}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function buildParanaScienceHtml(langMode) {
    const showEn = langMode === 'en' || langMode === 'both';
    const showTa = langMode === 'ta' || langMode === 'both';
    const us = ISKCON_EKADASI_PRASADAM.ulcerAndScience;

    return `
      <div class="ekadasi-fs-card">
        <div class="ekadasi-fs-card-head">
          <span class="ekadasi-fs-pill"><i class="fa-solid fa-flask"></i> Science, Ulcer Diet &amp; Chaturmasya</span>
          <h3>${showTa && !showEn ? 'ஏகாதசி அறிவியல் பலன்கள், அல்சர் உணவு & சாதுர்மாஸ்யம்' : 'Scientific Benefits, Ulcer/Acidity Diet & Vaishnava Calendar'}</h3>
        </div>
        ${showEn ? `<ul class="ekadasi-fs-ul">${us.en.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
        ${showTa ? `<ul class="ekadasi-fs-ul tamil-text" style="${showEn ? 'margin-top:0.85rem;padding-top:0.85rem;border-top:1px dashed var(--border-card);' : ''}">${us.ta.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
        <div class="resource-btn-row" style="margin-top:1.1rem;">
          <a href="https://www.drikpanchang.com/vaishnava/vaishnava-ekadashi-list.html" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-calendar-days"></i> DrikPanchang Ekadasi Timings</a>
          <a href="https://www.purebhakti.com/resources/vaisnava-calendar-mainmenu-71.html" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-clock"></i> Vaishnava Calendar &amp; Parana</a>
          <button type="button" class="btn btn-outline btn-sm" onclick="shareEkadasiParanaScience();"><i class="fa-solid fa-share-nodes"></i> ${tr('Share')}</button>
        </div>
      </div>
    `;
  }

  function renderEkadasiFullscreen() {
    const bodyEl = document.getElementById('ekadasi-fs-body');
    const badgeEl = document.getElementById('ekadasi-fs-badge');
    const titleEl = document.getElementById('ekadasi-fs-title');
    const sourceEl = document.getElementById('ekadasi-fs-source');
    if (!bodyEl) return;

    const langMode = ekadasiFsState.lang || 'en';
    const showEn = langMode === 'en' || langMode === 'both';
    const showTa = langMode === 'ta' || langMode === 'both';

    // Update active tab & language pill UI
    document.querySelectorAll('.ekadasi-fs-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fsTab === ekadasiFsState.activeTab);
    });
    document.querySelectorAll('.ekadasi-lang-chip[data-ek-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ekLang === langMode);
    });

    const activeLangOpt = getSelectedLanguageOption();
    const langBtnLbl = document.getElementById('ekadasi-fs-lang-label');
    if (langBtnLbl) {
      langBtnLbl.textContent = activeLangOpt ? activeLangOpt.nativeName : tr('Language');
    }

    let kathaHtml = '';
    if (ekadasiFsState.mode === 'summary') {
      const sumLines = (window.NOTEBOOK_ARCHIVE?.ekadasiSummaryTamil || []).filter((l) => !l.startsWith('HYPERLINK'));
      if (badgeEl) badgeEl.textContent = '2.EKADASI • Summary.one';
      if (titleEl) titleEl.textContent = showTa && !showEn ? 'ஏகாதசி முழுச் சுருக்கம் & ISKCON Ekadasi Prasadam' : 'Complete Ekadasi Summary & ISKCON Ekadasi Prasadam';
      if (sourceEl) sourceEl.textContent = 'Source: 2.EKADASI Archive • Summary.one';

      const enSummaryHtml = `
        <div class="ekadasi-fs-katha-content">
          <h4><i class="fa-solid fa-scroll text-amber"></i> Origin of Sri Ekadasi Devi &amp; Demon Mura</h4>
          <p class="ekadasi-fs-para">During Satya-yuga, the fearsome demon Mura defeated even the demigods. Lord Vishnu battled Mura for a thousand years and then rested in the Simhavati cave in Badarikasrama. When Mura attempted to attack the sleeping Lord, a radiant, powerful Goddess manifested from Lord Vishnu's transcendental body and slew the demon. Pleased, Lord Vishnu named Her <strong>Ekadasi</strong> and blessed Her that whoever fasts on the 11th lunar day (Ekadasi) with devotion is freed from all sins and attains the Supreme Abode.</p>
          <h4><i class="fa-solid fa-calendar-check text-amber"></i> Key Vrata Stories &amp; Chaturmasya Highlights</h4>
          <p class="ekadasi-fs-para"><strong>Saphala Ekadasi:</strong> Prince Lumpaka attained liberation through accidental fasting and keeping vigil. <strong>Putrada Ekadasi:</strong> King Suketuman received a virtuous son. <strong>Sat-tila Ekadasi:</strong> Six auspicious uses of sesame seeds in charity and worship. <strong>Pandava Nirjala Ekadasi:</strong> Bhimasena's single complete fast grants the merit of all 24 Ekadasis. <strong>Chaturmasya:</strong> Four sacred monsoon months (Asadha to Kartika) emphasizing simple sattvic living, extra Japa rounds, and Srimad-Bhagavatam hearing.</p>
        </div>
      `;

      kathaHtml = `
        <div class="ekadasi-fs-card">
          <div class="ekadasi-fs-card-head">
            <span class="ekadasi-fs-pill"><i class="fa-solid fa-scroll"></i> Summary.one Full Archive</span>
            <h3>${showTa && !showEn ? 'ஏகாதசி பிறந்த கதை, விரத முறைகள் &amp; சபலா/புத்ரதா/ஷட்திலா/ஜய/விஜய/அமலகி/பாபமோசினி கதைகள்' : 'Origin of Ekadasi Devi, Fasting Rules, Science &amp; Chaturmasya Summary'}</h3>
          </div>
          ${showEn ? enSummaryHtml : ''}
          ${showTa ? `<div class="ekadasi-fs-katha-content tamil-text" style="${showEn ? 'margin-top:1rem;padding-top:1rem;border-top:1px dashed var(--border-card);' : ''}">${sumLines.map((l) => `<p class="ekadasi-fs-para">${l}</p>`).join('')}</div>` : ''}
        </div>
      `;
    } else {
      const item = EKADASI_LIST[ekadasiFsState.ekadasiIdx] || EKADASI_LIST[0];
      const kathas = window.NOTEBOOK_ARCHIVE?.ekadasiKathas || {};
      const firstWord = item.name.split(/[\s(]+/)[0].toLowerCase();
      const key = Object.keys(kathas).find((k) => {
        const kl = k.toLowerCase();
        return kl === firstWord || kl.startsWith(firstWord) || (firstWord === 'mokshada' && kl === 'moksada') || (firstWord === 'pandava' && kl.includes('nirjala'));
      });
      const kData = key ? kathas[key] : null;
      const engBody = kData && kData.katha ? kData.katha : item.desc;
      const url = kData?.links?.[0]?.url || item.link;
      const tamilExcerpts = findTamilKathaExcerpts(item);

      if (badgeEl) badgeEl.textContent = `${item.paksha} • ${item.month}`;
      if (titleEl) titleEl.textContent = showTa ? `${item.name} (${item.tamil})` : item.name;
      if (sourceEl) sourceEl.textContent = `Source: 2.EKADASI\\${kData?.file || 'EKADASI Archive'}`;

      kathaHtml = `
        <div class="ekadasi-fs-card">
          <div class="ekadasi-fs-card-head">
            <span class="ekadasi-fs-pill"><i class="fa-solid fa-moon"></i> ${item.paksha} Paksha &bull; ${item.month}</span>
            <h3>${item.name}${showTa ? ` &mdash; <span class="tamil-text">${item.tamil}</span>` : ''}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0.3rem;">${item.desc}</p>
          </div>
          ${showTa ? `
            <div class="ekadasi-fs-tamil-box tamil-text">
              <h4><i class="fa-solid fa-language text-amber"></i> தமிழ் விரத சுருக்கம் &amp; கதை (${item.tamil})</h4>
              ${tamilExcerpts.length
                ? tamilExcerpts.map((p) => `<p class="ekadasi-fs-para">${p}</p>`).join('')
                : `<p class="ekadasi-fs-para"><strong>${item.tamil} (${item.month}):</strong> ${item.desc} ஏகாதசி அன்று தானியங்கள், பருப்பு வகைகள் தவிர்த்து, குறைந்தது 16 சுற்றுகள் ஹரே கிருஷ்ண மஹாமந்திரம் ஜபம் செய்து பகவான் ஸ்ரீ கிருஷ்ணரை வழிபட வேண்டும்.</p>`}
            </div>
          ` : ''}
          ${showEn ? `
            <div class="ekadasi-fs-katha-content">
              <h4><i class="fa-solid fa-book-open text-amber"></i> Full English Vrat Katha</h4>
              ${formatKathaParagraphs(engBody)}
            </div>
          ` : ''}
          <div class="resource-btn-row" style="margin-top:1rem;">
            ${url ? `<a href="${url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Original Source</a>` : ''}
            <button type="button" class="btn btn-primary btn-sm" onclick="shareCurrentEkadasiFs();"><i class="fa-solid fa-share-nodes"></i> Share This Vrat Katha</button>
          </div>
        </div>
      `;
    }

    const prasadamHtml = buildPrasadamSectionHtml(langMode);
    const rulesHtml = buildRulesSectionHtml(langMode);
    const paranaHtml = buildParanaScienceHtml(langMode);

    if (ekadasiFsState.activeTab === 'prasadam') {
      bodyEl.innerHTML = `<div class="ekadasi-fs-container">${prasadamHtml}${rulesHtml}</div>`;
    } else if (ekadasiFsState.activeTab === 'rules') {
      bodyEl.innerHTML = `<div class="ekadasi-fs-container">${rulesHtml}</div>`;
    } else if (ekadasiFsState.activeTab === 'parana') {
      bodyEl.innerHTML = `<div class="ekadasi-fs-container">${paranaHtml}</div>`;
    } else {
      // 'katha' tab shows Full Vrat Katha PLUS all ISKCON Ekadasi Prasadam right below so everything is immediately accessible!
      bodyEl.innerHTML = `
        <div class="ekadasi-fs-container">
          ${kathaHtml}
          <div class="ekadasi-fs-divider"><span><i class="fa-solid fa-utensils"></i> ISKCON EKADASI PRASADAM &bull; COMPLETE GUIDE &amp; RECIPES</span></div>
          ${prasadamHtml}
          ${rulesHtml}
          ${paranaHtml}
        </div>
      `;
    }
    bodyEl.scrollTop = 0;
  }

  // --- TRANSCEND E-BOOK READER THEME, FONT SIZE, BOOKMARKS & NOTES ---
  const READER_PREF_KEY = 'scm_reader_prefs_v1';
  let currentReaderDoc = { id: '', title: '' };
  let readerPrefs = { theme: 'default', fontSize: 15, bookmarks: [], notes: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(READER_PREF_KEY) || 'null');
    if (saved) readerPrefs = { theme: saved.theme || 'default', fontSize: Number(saved.fontSize) || 15, bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [], notes: saved.notes || {} };
  } catch (_) {}

  function saveReaderPrefs() {
    try { localStorage.setItem(READER_PREF_KEY, JSON.stringify(readerPrefs)); } catch (_) {}
  }

  function applyReaderVisualPrefs() {
    const card = document.getElementById('reader-modal-card');
    const bodyEl = document.getElementById('reader-modal-body');
    const bmBtn = document.getElementById('reader-bookmark-btn');
    if (card) {
      card.classList.remove('reader-theme-sepia', 'reader-theme-night');
      if (readerPrefs.theme === 'sepia') card.classList.add('reader-theme-sepia');
      else if (readerPrefs.theme === 'night') card.classList.add('reader-theme-night');
    }
    if (bodyEl) bodyEl.style.fontSize = `${Math.max(12, Math.min(24, readerPrefs.fontSize || 15))}px`;
    const isBm = readerPrefs.bookmarks.includes(currentReaderDoc.id);
    if (bmBtn) {
      bmBtn.innerHTML = isBm ? '<i class="fa-solid fa-bookmark text-amber"></i> Bookmarked' : '<i class="fa-regular fa-bookmark"></i> Bookmark';
    }
  }

  window.setReaderTheme = function (theme) {
    readerPrefs.theme = theme || 'default';
    saveReaderPrefs();
    applyReaderVisualPrefs();
  };

  window.stepReaderFontSize = function (delta) {
    readerPrefs.fontSize = Math.max(12, Math.min(24, (readerPrefs.fontSize || 15) + delta * 1.5));
    saveReaderPrefs();
    applyReaderVisualPrefs();
  };

  window.toggleCurrentReaderBookmark = function () {
    const id = currentReaderDoc.id;
    if (!id) return;
    if (readerPrefs.bookmarks.includes(id)) {
      readerPrefs.bookmarks = readerPrefs.bookmarks.filter((x) => x !== id);
      showAppToast('Removed reader bookmark');
    } else {
      readerPrefs.bookmarks.unshift(id);
      showAppToast('Saved to Transcend Bookmarks');
    }
    saveReaderPrefs();
    applyReaderVisualPrefs();
  };

  window.saveReaderNote = function () {
    const inp = document.getElementById('reader-note-input');
    if (!inp || !currentReaderDoc.id) return;
    readerPrefs.notes[currentReaderDoc.id] = inp.value.trim();
    saveReaderPrefs();
    showAppToast('Personal realization / study note saved!');
  };

  window.toggleReaderNoteBox = function () {
    const drawer = document.getElementById('reader-note-drawer');
    if (!drawer) return;
    drawer.classList.toggle('hidden');
    if (!drawer.classList.contains('hidden')) {
      const existing = readerPrefs.notes[currentReaderDoc.id] || '';
      drawer.innerHTML = `
        <strong style="font-size:0.8rem;"><i class="fa-solid fa-pen-to-square text-amber"></i> Personal Study Note (${readerPrefs.bookmarks.length} Bookmarked Readings)</strong>
        <textarea id="reader-note-input" rows="2" placeholder="Write a highlight or contemplation on this reading..." style="width:100%;margin:0.4rem 0;padding:0.45rem;border-radius:8px;border:1px solid var(--border-card);font-family:inherit;font-size:0.82rem;">${escHtml(existing)}</textarea>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="saveReaderNote();">Save Note</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('reader-note-drawer').classList.add('hidden');">Close</button>
        </div>`;
    }
  };

  function openNotebookReader(badge, title, source, body, url = '') {
    const modal = document.getElementById('article-reader-modal');
    if (!modal) return;
    currentReaderDoc = { id: `${badge}::${title}`, title: title || '' };
    document.getElementById('reader-modal-badge').textContent = badge || 'SRI CHAITANYA MAHAPRABHU';
    document.getElementById('reader-modal-title').textContent = title || '';
    document.getElementById('reader-modal-source').textContent = source || '';
    document.getElementById('reader-modal-body').textContent = body || '';
    document.getElementById('reader-note-drawer')?.classList.add('hidden');
    applyReaderVisualPrefs();
    const actionsEl = document.getElementById('reader-modal-actions');
    if (actionsEl) {
      const html = url
        ? `<a href="${url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Original Source</a>`
        : '';
      actionsEl.innerHTML = html;
      actionsEl.classList.toggle('hidden', !html);
    }
    modal.classList.remove('hidden');
  }
  window.openNotebookReader = openNotebookReader;

  window.openEkadasiModal = function (idx) {
    const item = EKADASI_LIST[idx];
    if (!item) return;
    if (item.name.startsWith('Ekadasi Summary')) {
      window.openEkadasiSummaryModal();
      return;
    }
    ekadasiFsState.mode = 'katha';
    ekadasiFsState.ekadasiIdx = idx;
    ekadasiFsState.activeTab = 'katha';
    const overlay = document.getElementById('ekadasi-fullscreen-view');
    if (overlay) {
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    renderEkadasiFullscreen();
  };

  window.openEkadasiSummaryModal = function () {
    ekadasiFsState.mode = 'summary';
    ekadasiFsState.activeTab = 'katha';
    const overlay = document.getElementById('ekadasi-fullscreen-view');
    if (overlay) {
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    renderEkadasiFullscreen();
  };

  window.closeEkadasiFullscreen = function () {
    const overlay = document.getElementById('ekadasi-fullscreen-view');
    if (overlay) overlay.classList.add('hidden');
    document.body.style.overflow = '';
  };

  window.switchEkadasiFsTab = function (tab, btn) {
    ekadasiFsState.activeTab = tab || 'katha';
    renderEkadasiFullscreen();
  };

  window.setEkadasiContentLang = function (langMode, btn) {
    ekadasiFsState.lang = langMode || 'en';
    renderEkadasiFullscreen();
  };

  // =========================================================================
  // 4C. UNIVERSAL OUTLOOK EXACT INTERFACE LANGUAGE DIALOG & I18N ENGINE
  // =========================================================================
  const APP_I18N = {
    en: {
      '108-Bead Japa Counter': '108-Bead Japa Counter',
      'Back': 'Back',
      'Close': 'Close',
      'Language': 'Language',
      'Full Vrat Katha': 'Full Vrat Katha',
      'ISKCON Ekadasi Prasadam': 'ISKCON Ekadasi Prasadam & Recipes',
      'Allowed & Restricted Foods': 'Allowed & Restricted Foods',
      'Fasting, Parana & Science': 'Fasting, Parana & Science'
    },
    ta: {
      'Menu': 'பட்டியல்',
      'Home': 'முகப்பு',
      '1. HARE KRISHNA MAHA MANTRA': '1. ஹரே கிருஷ்ண மஹா மந்திரம்',
      '2. Ekadasi': '2. ஏகாதசி',
      '3. Tulasi Arati': '3. துளசி ஆரத்தி',
      '4. Vigraha Puja': '4. விக்ரஹ வழிபாடு',
      '5. Sravanam': '5. சிரவணம்',
      '6. Kirtanam': '6. கீர்த்தனம்',
      '7. ISKCON': '7. இஸ்கான் (ISKCON)',
      'Bhakti Yoga': 'பக்தி யோகம்',
      'SRILA PRABHUPADA & His Disciples': 'ஸ்ரீல பிரபுபாதர் & அவரது சீடர்கள்',
      'Start Japa Counter': 'ஜபம் தொடங்கு',
      'Share Card': 'பகிர் அட்டை',
      'DAILY DARSHAN': 'தினசரி தரிசனம்',
      'All Darshan': 'அனைத்து தரிசனம்',
      'Sankirtana & Bhakti Yoga': 'சங்கீர்த்தனம் & பக்தி யோகம்',
      '108-Bead Japa Counter': '108 மணி ஜப மாலை',
      'Offline 108-Bead Japa Mala': 'ஆஃப்லைன் 108 மணி ஜப மாலை',
      'Play Continuous Japa': 'தொடர்ந்து ஜபம் இயக்கு',
      'Current Bead': 'தற்போதைய மணி',
      'Rounds Today': 'இன்றைய சுற்றுகள்',
      'Lifetime Rounds': 'மொத்த சுற்றுகள்',
      'Vishnu Merit': 'விஷ்ணு நாம பலன்',
      'TAP TO CHANT (+1 BEAD)': 'ஜபிக்க தட்டவும் (+1 மணி)',
      'Reset Beads': 'மணிகளை மீட்டமை',
      'Reset Today': 'இன்றையதை மீட்டமை',
      'TODAY': 'இன்று',
      'Upcoming': 'வரவிருக்கும்',
      'Calendar': 'நாட்காட்டி',
      'To Do': 'செய்ய வேண்டியவை',
      'Events (186)': 'நிகழ்வுகள் (186)',
      'Diary': 'நாட்குறிப்பு',
      'Options (4,044 Cities)': 'விருப்பங்கள் (4,044 நகரங்கள்)',
      'Auto GPS Location': 'தானியங்கி GPS இடம்',
      'Change City': 'நகரம் மாற்று',
      'Alerts': 'எச்சரிக்கைகள்',
      'Export': 'ஏற்றுமதி',
      'Explore All Sacred Pillars': 'இணைக்கப்பட்ட அனைத்து தூண்களும்',
      'QUICK ACTIONS': 'விரைவு செயல்கள்',
      'SACRED PILLARS (1 – 7)': 'புனிதத் தூண்கள் (1 – 7)',
      'Back': 'பின்செல்',
      'Close': 'மூடு',
      'Language': 'மொழி',
      'Interface Language': 'இடைமுக மொழி',
      'All Languages': 'அனைத்து மொழிகள்',
      'By Region': 'பிராந்திய வாரியாக',
      'Done': 'முடிந்தது',
      'System Language': 'கணினி மொழி',
      'Follow device setting': 'சாதன அமைப்பைப் பின்தொடரவும்',
      'Supported Languages': 'ஆதரிக்கப்படும் மொழிகள்',
      'Other Languages': 'பிற மொழிகள்',
      'Matching Languages': 'பொருந்தும் மொழிகள்',
      'Default': 'இயல்புநிலை',
      'Full Vrat Katha': 'முழு விரத கதை',
      'ISKCON Ekadasi Prasadam': 'இஸ்கான் ஏகாதசி பிரசாதம் & சமையல்',
      'Allowed & Restricted Foods': 'அனுமதிக்கப்பட்ட & தவிர்க்க வேண்டிய உணவுகள்',
      'Fasting, Parana & Science': 'விரதம், பாரணம் & அறிவியல்',
      'Share': 'பகிர்',
      'Theme': 'தீம்',
      'Install': 'நிறுவு',
      'App': 'செயலி',
      '7 Sacred Linked Pillars': '7 புனிதத் தூண்கள்',
      'Install as App (Chrome)': 'செயலியாக நிறுவு (Chrome)',
      'Add to Home Screen & Offline Mode': 'முகப்புத் திரையில் சேர் & ஆஃப்லைன்',
      'Share on WhatsApp': 'WhatsApp-இல் பகிர்',
      'Sends link with picture preview': 'பட முன்னோட்டத்துடன் இணைப்பை அனுப்பும்',
      'WhatsApp Share': 'WhatsApp பகிர்வு',
      'Vaisnava Reminder • Live Gaurabda Panchanga': 'வைஷ்ணவ நினைவூட்டி • நேரடி கௌராப்த பஞ்சாங்கம்',
      "Today's Vaisnava Reminder, Ekadasi & Panchanga": 'இன்றைய வைஷ்ணவ நினைவூட்டி, ஏகாதசி & பஞ்சாங்கம்',
      'Sri Chaitanya Mahaprabhu • Gaudiya Vaishnava Archive': 'ஸ்ரீ சைதன்ய மஹாபிரபு • கௌடிய வைஷ்ணவ காப்பகம்',
      'SRI CHAITANYA MAHAPRABHU': 'ஸ்ரீ சைதன்ய மஹாபிரபு',
      'SRI CHAITANYA MAHAPRABHU • Gaudiya Vaishnava Bhakti Yoga': 'ஸ்ரீ சைதன்ய மஹாபிரபு • கௌடிய வைஷ்ணவ பக்தி யோகம்',
      '7-Pillar Spiritual Hub': '7-தூண் ஆன்மீக மையம்',
      'Hover or tap any 3D tile to preview and open that sacred pillar': 'ஒவ்வொரு புனிதத் தூணையும் முன்னோட்டமிட்டு திறக்க 3D அட்டையைத் தட்டவும்',
      'Srila Prabhupada HARE KRISHNA MAHA MANTRA Player (Offline)': 'ஸ்ரீல பிரபுபாதர் ஹரே கிருஷ்ண மஹா மந்திர இசைப்பி (ஆஃப்லைன்)',
      'Tap-to-Chant Voice / Sound': 'தட்டி ஜபிக்க குரல் / ஒலி',
      'Auto-Chant Pacemaker': 'தானியங்கி ஜப வேகம்',
      'Tanpura Drone:': 'தம்புரா ஒலி:',
      'Vibrate:': 'அதிர்வு:',
      'Awake:': 'திரை விழிப்பு:',
      'Pancha-Tattva': 'பஞ்ச-தத்வம்',
      '+1 Bead': '+1 மணி',
      '-1 Bead': '-1 மணி',
      '+1 Round': '+1 சுற்று',
      'Install App': 'செயலியை நிறுவு'
    },
    hi: {
      'Menu': 'मेनू',
      'Home': 'होम',
      '1. HARE KRISHNA MAHA MANTRA': '1. हरे कृष्ण महामंत्र',
      '2. Ekadasi': '2. एकादशी',
      '3. Tulasi Arati': '3. तुलसी आरती',
      '4. Vigraha Puja': '4. विग्रह पूजा',
      '5. Sravanam': '5. श्रवणम्',
      '6. Kirtanam': '6. कीर्तनम्',
      '7. ISKCON': '7. इस्कॉन (ISKCON)',
      'Bhakti Yoga': 'भक्ति योग',
      'SRILA PRABHUPADA & His Disciples': 'श्रील प्रभुपाद और उनके शिष्य',
      'Start Japa Counter': 'जप शुरू करें',
      'Share Card': 'कार्ड साझा करें',
      'DAILY DARSHAN': 'दैनिक दर्शन',
      'All Darshan': 'सभी दर्शन',
      'Sankirtana & Bhakti Yoga': 'संकीर्तन और भक्ति योग',
      '108-Bead Japa Counter': '108-मनका जप काउंटर',
      'Offline 108-Bead Japa Mala': 'ऑफ़लाइन 108-मनका जप माला',
      'Play Continuous Japa': 'निरंतर जप चलाएं',
      'Current Bead': 'वर्तमान मनका',
      'Rounds Today': 'आज की मालाएं',
      'Lifetime Rounds': 'कुल मालाएं',
      'Vishnu Merit': 'विष्णु नाम पुण्य',
      'TAP TO CHANT (+1 BEAD)': 'जप करने के लिए टैप करें (+1 मनका)',
      'Reset Beads': 'मनके रीसेट करें',
      'Reset Today': 'आज रीसेट करें',
      'TODAY': 'आज',
      'Upcoming': 'आगामी',
      'Calendar': 'पंचांग / कैलेंडर',
      'To Do': 'कार्य सूची',
      'Events (186)': 'उत्सव (186)',
      'Diary': 'डायरी',
      'Options (4,044 Cities)': 'विकल्प (4,044 शहर)',
      'Auto GPS Location': 'ऑटो GPS स्थान',
      'Change City': 'शहर बदलें',
      'Alerts': 'सूचनाएं',
      'Export': 'निर्यात',
      'Explore All Sacred Pillars': 'सभी पवित्र स्तंभ देखें',
      'QUICK ACTIONS': 'त्वरित कार्य',
      'SACRED PILLARS (1 – 7)': 'पवित्र स्तंभ (1 – 7)',
      'Back': 'वापस',
      'Close': 'बंद करें',
      'Language': 'भाषा',
      'Interface Language': 'इंटरफ़ेस भाषा',
      'All Languages': 'सभी भाषाएँ',
      'By Region': 'क्षेत्र के अनुसार',
      'Done': 'पूर्ण',
      'System Language': 'सिस्टम भाषा',
      'Follow device setting': 'डिवाइस सेटिंग का पालन करें',
      'Supported Languages': 'समर्थित भाषाएँ',
      'Other Languages': 'अन्य भाषाएँ',
      'Matching Languages': 'मिलती-जुलती भाषाएँ',
      'Default': 'डिफ़ॉल्ट',
      'Full Vrat Katha': 'संपूर्ण व्रत कथा',
      'ISKCON Ekadasi Prasadam': 'इस्कॉन एकादशी प्रसादम और व्यंजन',
      'Allowed & Restricted Foods': 'स्वीकार्य एवं वर्जित आहार',
      'Fasting, Parana & Science': 'व्रत, पारण और विज्ञान',
      'Share': 'साझा करें',
      'Theme': 'थीम',
      'Install': 'इंस्टॉल',
      'App': 'ऐप',
      'Install App': 'ऐप इंस्टॉल करें'
    },
    te: {
      'Menu': 'మెను',
      'Home': 'హోమ్',
      '1. HARE KRISHNA MAHA MANTRA': '1. హరే కృష్ణ మహా మంత్రం',
      '2. Ekadasi': '2. ఏకాదశి',
      '3. Tulasi Arati': '3. తులసి ఆరతి',
      '4. Vigraha Puja': '4. విగ్రహ పూజ',
      '5. Sravanam': '5. శ్రవణం',
      '6. Kirtanam': '6. కీర్తనం',
      '7. ISKCON': '7. ఇస్కాన్ (ISKCON)',
      'Bhakti Yoga': 'భక్తి యోగ',
      'SRILA PRABHUPADA & His Disciples': 'శ్రీల ప్రభుపాదులు & వారి శిష్యులు',
      '108-Bead Japa Counter': '108 పూసల జప కౌంటర్',
      'Back': 'వెనుకకు',
      'Close': 'మూసివేయి',
      'Language': 'భాష',
      'Share': 'భాగస్వామ్యం',
      'Theme': 'థీమ్',
      'Full Vrat Katha': 'పూర్తి వ్రత కథ',
      'ISKCON Ekadasi Prasadam': 'ఇస్కాన్ ఏకాదశి ప్రసాదం & వంటకాలు'
    },
    kn: {
      'Menu': 'ಮೆನು',
      'Home': 'ಮುಖಪುಟ',
      '1. HARE KRISHNA MAHA MANTRA': '1. ಹರೇ ಕೃಷ್ಣ ಮಹಾಮಂತ್ರ',
      '2. Ekadasi': '2. ಏಕಾದಶಿ',
      '3. Tulasi Arati': '3. ತುಳಸಿ ಆರತಿ',
      '4. Vigraha Puja': '4. ವಿಗ್ರಹ ಪೂಜೆ',
      '5. Sravanam': '5. ಶ್ರವಣಂ',
      '6. Kirtanam': '6. ಕೀರ್ತನಂ',
      '7. ISKCON': '7. ಇಸ್ಕಾನ್ (ISKCON)',
      'Bhakti Yoga': 'ಭಕ್ತಿ ಯೋಗ',
      'SRILA PRABHUPADA & His Disciples': 'ಶ್ರೀಲ ಪ್ರಭುಪಾದರು ಮತ್ತು ಅವರ ಶಿಷ್ಯರು',
      '108-Bead Japa Counter': '108 ಮಣಿ ಜಪ ಕೌಂಟರ್',
      'Back': 'ಹಿಂದೆ',
      'Close': 'ಮುಚ್ಚಿ',
      'Language': 'ಭಾಷೆ',
      'Share': 'ಹಂಚಿಕೊಳ್ಳಿ',
      'Theme': 'ಥೀಮ್',
      'Full Vrat Katha': 'ಸಂಪೂರ್ಣ ವ್ರತ ಕಥೆ',
      'ISKCON Ekadasi Prasadam': 'ಇಸ್ಕಾನ್ ಏಕಾದಶಿ ಪ್ರಸಾದ ಮತ್ತು ಪಾಕವಿಧಾನಗಳು'
    },
    ml: {
      'Menu': 'മെനു',
      'Home': 'ഹോം',
      '1. HARE KRISHNA MAHA MANTRA': '1. ഹരേ കൃഷ്ണ മഹാമന്ത്രം',
      '2. Ekadasi': '2. ഏകാദശി',
      '3. Tulasi Arati': '3. തുളസി ആരതി',
      '4. Vigraha Puja': '4. വിഗ്രഹ പൂജ',
      '5. Sravanam': '5. ശ്രവണം',
      '6. Kirtanam': '6. കീർത്തനം',
      '7. ISKCON': '7. ഇസ്‌കോൺ (ISKCON)',
      'Bhakti Yoga': 'ഭക്തി യോഗ',
      'SRILA PRABHUPADA & His Disciples': 'ശ്രീല പ്രഭുപാദരും ശിഷ്യന്മാരും',
      '108-Bead Japa Counter': '108 മുത്ത് ജപ കൗണ്ടർ',
      'Back': 'തിരികെ',
      'Close': 'അടയ്ക്കുക',
      'Language': 'ഭാഷ',
      'Share': 'പങ്കിടുക',
      'Theme': 'തീം',
      'Full Vrat Katha': 'പൂർണ്ണ വ്രത കഥ',
      'ISKCON Ekadasi Prasadam': 'ഇസ്‌കോൺ ഏകാദശി പ്രസാദം & വിഭവങ്ങൾ'
    },
    bn: {
      'Menu': 'মেনু',
      'Home': 'হোম',
      '1. HARE KRISHNA MAHA MANTRA': '১. হরে কৃষ্ণ মহামন্ত্র',
      '2. Ekadasi': '২. একাদশী',
      '3. Tulasi Arati': '৩. তুলসী আরতি',
      '4. Vigraha Puja': '৪. বিগ্রহ পূজা',
      '5. Sravanam': '৫. শ্রবণম্',
      '6. Kirtanam': '৬. কীর্তনম্',
      '7. ISKCON': '৭. ইসকন (ISKCON)',
      'Bhakti Yoga': 'ভক্তি যোগ',
      'SRILA PRABHUPADA & His Disciples': 'শ্রীল প্রভুপাদ ও তাঁর শিষ্যগণ',
      '108-Bead Japa Counter': '১০৮-গুটি জপ কাউন্টার',
      'Back': 'পিছনে',
      'Close': 'বন্ধ করুন',
      'Language': 'ভাষা',
      'Share': 'শেয়ার',
      'Theme': 'থিম',
      'Full Vrat Katha': 'সম্পূর্ণ ব্রত কথা',
      'ISKCON Ekadasi Prasadam': 'ইসকন একাদশী প্রসাদম ও রেসিপি'
    },
    es: {
      'Menu': 'Menú',
      'Home': 'Inicio',
      '1. HARE KRISHNA MAHA MANTRA': '1. MAHA MANTRA HARE KRISHNA',
      '2. Ekadasi': '2. Ekadasi',
      '3. Tulasi Arati': '3. Tulasi Arati',
      '4. Vigraha Puja': '4. Vigraha Puja',
      '5. Sravanam': '5. Sravanam',
      '6. Kirtanam': '6. Kirtanam',
      '7. ISKCON': '7. ISKCON',
      'Bhakti Yoga': 'Bhakti Yoga',
      'SRILA PRABHUPADA & His Disciples': 'SRILA PRABHUPADA y Sus Discípulos',
      '108-Bead Japa Counter': 'Contador de Japa de 108 Cuentas',
      'Back': 'Atrás',
      'Close': 'Cerrar',
      'Language': 'Idioma',
      'By Region': 'Por Región',
      'Share': 'Compartir',
      'Theme': 'Tema',
      'Full Vrat Katha': 'Vrat Katha Completo',
      'ISKCON Ekadasi Prasadam': 'Prasadam de Ekadasi ISKCON y Recetas'
    },
    fr: {
      'Menu': 'Menu',
      'Home': 'Accueil',
      '1. HARE KRISHNA MAHA MANTRA': '1. MAHA MANTRA HARE KRISHNA',
      '2. Ekadasi': '2. Ekadasi',
      '3. Tulasi Arati': '3. Tulasi Arati',
      '4. Vigraha Puja': '4. Vigraha Puja',
      '5. Sravanam': '5. Sravanam',
      '6. Kirtanam': '6. Kirtanam',
      '7. ISKCON': '7. ISKCON',
      'Bhakti Yoga': 'Bhakti Yoga',
      'SRILA PRABHUPADA & His Disciples': 'SRILA PRABHUPADA et Ses Disciples',
      '108-Bead Japa Counter': 'Compteur Japa 108 Perles',
      'Back': 'Retour',
      'Close': 'Fermer',
      'Language': 'Langue',
      'By Region': 'Par Région',
      'Share': 'Partager',
      'Theme': 'Thème',
      'Full Vrat Katha': 'Vrat Katha Complet',
      'ISKCON Ekadasi Prasadam': 'Prasadam Ekadasi ISKCON et Recettes'
    },
    de: {
      'Menu': 'Menü',
      'Home': 'Startseite',
      '1. HARE KRISHNA MAHA MANTRA': '1. HARE KRISHNA MAHA MANTRA',
      '2. Ekadasi': '2. Ekadasi',
      '3. Tulasi Arati': '3. Tulasi Arati',
      '4. Vigraha Puja': '4. Vigraha Puja',
      '5. Sravanam': '5. Sravanam',
      '6. Kirtanam': '6. Kirtanam',
      '7. ISKCON': '7. ISKCON',
      'Bhakti Yoga': 'Bhakti Yoga',
      'SRILA PRABHUPADA & His Disciples': 'SRILA PRABHUPADA & Seine Schüler',
      '108-Bead Japa Counter': '108-Perlen Japa-Zähler',
      'Back': 'Zurück',
      'Close': 'Schließen',
      'Language': 'Sprache',
      'By Region': 'Nach Region',
      'Share': 'Teilen',
      'Theme': 'Design',
      'Full Vrat Katha': 'Vollständiges Vrat Katha',
      'ISKCON Ekadasi Prasadam': 'ISKCON Ekadasi Prasadam & Rezepte'
    },
    ru: {
      'Menu': 'Меню',
      'Home': 'Главная',
      '1. HARE KRISHNA MAHA MANTRA': '1. ХАРЕ КРИШНА МАХА МАНТРА',
      '2. Ekadasi': '2. Экадаши',
      '3. Tulasi Arati': '3. Туласи Арати',
      '4. Vigraha Puja': '4. Виграха Пуджа',
      '5. Sravanam': '5. Шраванам',
      '6. Kirtanam': '6. Киртанам',
      '7. ISKCON': '7. ИСККОН (ISKCON)',
      'Bhakti Yoga': 'Бхакти Йога',
      'SRILA PRABHUPADA & His Disciples': 'ШРИЛА ПРАБХУПАДА и Его Ученики',
      '108-Bead Japa Counter': 'Счетчик Джапы (108 бусин)',
      'Back': 'Назад',
      'Close': 'Закрыть',
      'Language': 'Язык',
      'By Region': 'По регионам',
      'Share': 'Поделиться',
      'Theme': 'Тема',
      'Full Vrat Katha': 'Полная Врат Катха',
      'ISKCON Ekadasi Prasadam': 'ИСККОН Экадаши Прасадам и рецепты'
    },
    pt: {
      'Menu': 'Menu',
      'Home': 'Início',
      '108-Bead Japa Counter': 'Contador Japa 108 Contas',
      'Back': 'Voltar',
      'Close': 'Fechar',
      'Language': 'Idioma',
      'By Region': 'Por Região',
      'Share': 'Compartilhar',
      'Theme': 'Tema'
    },
    ja: {
      'Menu': 'メニュー',
      'Home': 'ホーム',
      '108-Bead Japa Counter': '108珠 ジャパ・カウンター',
      'Back': '戻る',
      'Close': '閉じる',
      'Language': '言語',
      'By Region': '地域別',
      'Share': '共有',
      'Theme': 'テーマ'
    },
    zh: {
      'Menu': '菜单',
      'Home': '首页',
      '108-Bead Japa Counter': '108珠 念珠计数器',
      'Back': '返回',
      'Close': '关闭',
      'Language': '语言',
      'By Region': '按地区',
      'Share': '分享',
      'Theme': '主题'
    },
    ar: {
      'Menu': 'القائمة',
      'Home': 'الرئيسية',
      '108-Bead Japa Counter': 'عداد جابا 108 خرزة',
      'Back': 'رجوع',
      'Close': 'إغلاق',
      'Language': 'اللغة',
      'By Region': 'حسب المنطقة',
      'Share': 'مشاركة',
      'Theme': 'السمة'
    }
  };

  let langDialogState = {
    selectedCode: localStorage.getItem('scm_interface_lang') || 'en',
    searchQuery: '',
    viewMode: 'ALL',
    expandedContinent: null,
    expandedCountry: null,
    callerContext: 'app'
  };

  const RTL_LANG_BASES = new Set(['ar', 'he', 'iw', 'ur', 'fa', 'ps', 'sd', 'yi', 'dv', 'ckb', 'ku']);
  const SKIP_I18N_IDS = new Set([
    'uo-lang-list-box', 'nav-lang-label', 'japa-bead-count', 'japa-round-count',
    'japa-lifetime-rounds', 'japa-vishnu-merit', 'japa-goal-pct', 'nav-japa-badge',
    'hero-slide-counter', 'japa-lifetime-beads', 'ekadasi-fs-lang-label'
  ]);
  const txMemoryCache = {};
  const trackedI18nTextNodes = new Set();
  const trackedI18nAttrs = new Map();
  let txRunGeneration = 0;
  let isApplyingDomI18n = false;
  let domI18nObserver = null;
  let domI18nDebounceTimer = null;

  function loadTxCache(base) {
    if (txMemoryCache[base]) return txMemoryCache[base];
    try {
      const raw = localStorage.getItem(`scm_tx_cache_${base}`);
      txMemoryCache[base] = raw ? JSON.parse(raw) : {};
    } catch (_) {
      txMemoryCache[base] = {};
    }
    return txMemoryCache[base];
  }

  function saveTxCache(base) {
    try {
      const cache = txMemoryCache[base];
      if (cache) localStorage.setItem(`scm_tx_cache_${base}`, JSON.stringify(cache));
    } catch (_) {}
  }

  function getGoogleTranslateTargetCode(eff, base) {
    const lower = (eff || base || 'en').toLowerCase();
    if (lower === 'zh-cn' || lower === 'zh-hans') return 'zh-CN';
    if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-hant' || lower === 'yue') return 'zh-TW';
    if (lower === 'fil') return 'tl';
    if (lower === 'in') return 'id';
    if (lower === 'iw') return 'he';
    if (lower === 'jv') return 'jw';
    if (lower.startsWith('en-')) return 'en';
    return base || lower;
  }

  function getSystemBrowserLangCode() {
    const raw = (navigator.language || 'en').trim();
    return raw || 'en';
  }

  function getSystemBrowserLangName() {
    const code = getSystemBrowserLangCode();
    const list = window.UNIVERSAL_LANGUAGES?.allLanguages || [];
    const base = code.split(/[-_]/)[0].toLowerCase();
    const found = list.find((l) => l.code.toLowerCase() === code.toLowerCase())
      || list.find((l) => l.code.toLowerCase() === base);
    if (found) return found.nativeName;
    try {
      const dn = new Intl.DisplayNames([code], { type: 'language' }).of(code);
      if (dn) return dn.charAt(0).toUpperCase() + dn.slice(1);
    } catch (_) {}
    return 'English';
  }

  function getEffectiveLangCode() {
    const saved = langDialogState.selectedCode || 'en';
    if (saved === 'system' || !saved) {
      return getSystemBrowserLangCode().split(/[-_]/)[0].toLowerCase();
    }
    return saved;
  }

  function getSelectedLanguageOption() {
    const saved = langDialogState.selectedCode || 'en';
    if (saved === 'system') {
      return { code: 'system', nativeName: tr('Language'), localizedName: 'System Language' };
    }
    const list = window.UNIVERSAL_LANGUAGES?.allLanguages || [];
    const base = saved.split(/[-_]/)[0].toLowerCase();
    return list.find((l) => l.code.toLowerCase() === saved.toLowerCase())
      || list.find((l) => l.code.toLowerCase() === base)
      || { code: saved, nativeName: saved.toUpperCase(), localizedName: saved };
  }

  function lookupRawDict(trimmed, eff, base) {
    if (!trimmed) return null;
    const fullAll = window.APP_FULL_TRANSLATIONS || {};
    const fullDict = fullAll[eff] || fullAll[base];
    if (fullDict && fullDict[trimmed]) return fullDict[trimmed];

    const appDict = APP_I18N[eff] || APP_I18N[base];
    if (appDict && appDict[trimmed]) return appDict[trimmed];

    const uoAll = window.UNIVERSAL_LANGUAGES?.uiTranslations || {};
    const uoDict = uoAll[eff] || uoAll[base];
    if (uoDict && uoDict[trimmed]) return uoDict[trimmed];

    const cache = loadTxCache(base);
    if (cache[trimmed]) return cache[trimmed];

    const lower = trimmed.toLowerCase();
    for (const dict of [fullDict, appDict, uoDict]) {
      if (!dict) continue;
      for (const k in dict) {
        if (k.toLowerCase() === lower) return dict[k];
      }
    }
    return null;
  }

  function translateDynamicPattern(trimmed, eff, base) {
    const t = (s) => lookupRawDict(s, eff, base) || s;
    let m;
    if ((m = trimmed.match(/^(\d+\/108)\s*•\s*(\d+)\s*Rnd$/i))) {
      return `${m[1]} • ${m[2]} ${t('Rnd')}`;
    }
    if ((m = trimmed.match(/^\/\s*(\d+)\s*Target$/i))) {
      return `/ ${m[1]} ${t('Target')}`;
    }
    if ((m = trimmed.match(/^(\d+)\s*Day Streak$/i))) {
      return `${m[1]} ${t('Day Streak')}`;
    }
    if ((m = trimmed.match(/^Gaurabda Year\s+(\d+)$/i))) {
      return `${t('Gaurabda Year')} ${m[1]}`;
    }
    if ((m = trimmed.match(/^Gaurabda Panchanga\s*\(([^)]+)\)$/i))) {
      return `${t('Gaurabda Panchanga')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Today's Vaishnava Events\s*\((\d+)\)$/i))) {
      return `${t("Today's Vaishnava Events")} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Today's To-Do\s*\((\d+)\)$/i))) {
      return `${t("Today's To-Do")} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Events\s*\((\d+)\)$/i))) {
      return `${t('Events')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Options\s*\(([\d,]+)\s*Cities\)$/i))) {
      return `${t('Options')} (${m[1]} ${t('Cities')})`;
    }
    if ((m = trimmed.match(/^All Languages\s*\((\d+)\)$/i))) {
      return `${t('All Languages')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^All\s*\((\d+)\)$/i))) {
      return `${t('All')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Verse\s+(\d+)$/i))) {
      return `${t('Verse')} ${m[1]}`;
    }
    if ((m = trimmed.match(/^Altar Darshan\s*#(\d+)$/i))) {
      return `${t('Altar Darshan')} #${m[1]}`;
    }
    if ((m = trimmed.match(/^Spread\s+(\d+)\s+of\s+(\d+)$/i))) {
      return `${t('Spread')} ${m[1]} ${t('of')} ${m[2]}`;
    }
    if ((m = trimmed.match(/^(\d+)\+\s+languages available$/i))) {
      return `${m[1]}+ ${t('languages available')}`;
    }
    if ((m = trimmed.match(/^Section\s+(\d+)\s*•\s*(.+)$/i))) {
      return `${lookupDictTranslation(m[2].trim(), eff, base) || m[2].trim()}`;
    }
    if ((m = trimmed.match(/^Location:\s*(.+)$/i))) {
      const rest = m[1].split(/\s*•\s*/).map((seg) => lookupDictTranslation(seg.trim(), eff, base) || seg.trim()).join(' • ');
      return `${t('Location')}: ${rest}`;
    }
    if ((m = trimmed.match(/^Active:\s*(.+)$/i))) {
      const rest = m[1].split(/\s*•\s*/).map((seg) => lookupDictTranslation(seg.trim(), eff, base) || seg.trim()).join(' • ');
      return `${t('Active') || 'Active'}: ${rest}`;
    }
    if ((m = trimmed.match(/^Click to enlarge\s*•\s*(.+)$/i))) {
      const subTx = lookupRawDict(m[1].trim(), eff, base) || m[1].trim();
      return `${t('Click to enlarge')} • ${subTx}`;
    }
    if ((m = trimmed.match(/^(Shukla|Krishna|Summary)\s*•\s*(.+)$/i))) {
      return `${t(m[1])} • ${lookupDictTranslation(m[2].trim(), eff, base) || m[2].trim()}`;
    }
    if ((m = trimmed.match(/^Read Excerpts\s*\((\d+)\)$/i))) {
      return `${t('Read Excerpts')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^7-Day Offline Sadhana History\s*\((\d+)\s+total mantras\)$/i))) {
      return `${t('7-Day Offline Sadhana History')} (${m[1]} ${t('total mantras')})`;
    }
    if ((m = trimmed.match(/^English Library\s*\((\d+)\s+Pages\)$/i))) {
      return `${t('English Library')} (${m[1]} ${t('Pages')})`;
    }
    if ((m = trimmed.match(/^Sacred ISKCON Deity Darshan Gallery\s*\((\d+)\)$/i))) {
      return `${t('Sacred ISKCON Deity Darshan Gallery')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^Complete Catalog of All\s+(\d+)\s+Book (?:Sections|Chapters) under$/i))) {
      return `${t('Complete Catalog of All Book Chapters under')} (${m[1]})`;
    }
    if ((m = trimmed.match(/^(\S+)\s+Masa$/i))) {
      return `${t(m[1])} ${t('Masa')}`;
    }
    if ((m = trimmed.match(/^(Shukla|Krishna)\s+(.+)$/i))) {
      return `${t(m[1])} ${t(m[2].trim())}`;
    }
    if ((m = trimmed.match(/^Fasting for\s+(.+)$/i))) {
      return `${t('Fasting for')} ${lookupDictTranslation(m[1].trim(), eff, base) || m[1].trim()}`;
    }
    return null;
  }

  function lookupDictTranslation(trimmed, eff, base) {
    if (!trimmed) return null;
    const direct = lookupRawDict(trimmed, eff, base);
    if (direct) return direct;

    // Try stripping single trailing punctuation (colon / period)
    if (/[:.]$/.test(trimmed) && trimmed.length > 2) {
      const baseNoPunct = trimmed.slice(0, -1).trim();
      const hit = lookupRawDict(baseNoPunct, eff, base);
      if (hit) return `${hit}${trimmed.slice(-1)}`;
    }

    const dyn = translateDynamicPattern(trimmed, eff, base);
    if (dyn) return dyn;

    // Compound strings separated by ' • ' or ' — '
    if (trimmed.includes(' • ')) {
      const segs = trimmed.split(' • ');
      const mapped = segs.map((s) => lookupDictTranslation(s.trim(), eff, base));
      if (mapped.some(Boolean)) {
        return mapped.map((v, i) => v || segs[i]).join(' • ');
      }
    }
    if (trimmed.includes(' — ')) {
      const segs = trimmed.split(' — ');
      const mapped = segs.map((s) => lookupDictTranslation(s.trim(), eff, base));
      if (mapped.some(Boolean)) {
        return mapped.map((v, i) => v || segs[i]).join(' — ');
      }
    }

    return null;
  }

  function tr(text) {
    if (!text) return '';
    const eff = getEffectiveLangCode();
    const base = eff.split(/[-_]/)[0].toLowerCase();
    if (base === 'en') return APP_I18N.en[text] || text;

    const hit = lookupDictTranslation(text, eff, base);
    if (hit) return hit;

    return APP_I18N.en[text] || text;
  }

  function isTranslatableText(str) {
    const s = (str || '').trim();
    if (!s || s.length < 2) return false;
    if (!/[A-Za-z]/.test(s)) return false;
    if (/^(https?:\/\/|www\.|mailto:|audio\/|images\/)/i.test(s)) return false;
    if (/^\d+(\.\d+)?x$/i.test(s)) return false;
    if (/^\d+\/\d+$/i.test(s)) return false;
    return true;
  }

  function shouldSkipElementForI18n(el, skipHidden = false) {
    if (!el || el.nodeType !== 1) return true;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'SVG' || tag === 'PATH' || tag === 'TEXTAREA' || tag === 'INPUT') {
      return true;
    }
    if (el.closest('.no-i18n, #uo-lang-list-box, .japa-sanskrit, .pwa-toast')) {
      return true;
    }
    if (skipHidden && el.closest('.page-section-hidden, .mm-panel.hidden, .sr-panel.hidden, .vigraha-panel.hidden, .vr-tab-panel.hidden, .modal-backdrop.hidden, .ekadasi-fs-overlay.hidden, .uo-lang-overlay.hidden, #nav-subpage-popover.hidden, #pwa-install-banner.hidden, .quick-nav-drawer:not(.active)')) {
      return true;
    }
    if (SKIP_I18N_IDS.has(el.id)) return true;
    return false;
  }

  function collectTranslatableNodes() {
    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || shouldSkipElementForI18n(parent, false)) return NodeFilter.FILTER_REJECT;
        const val = node._i18nOrig !== undefined ? node._i18nOrig : node.nodeValue;
        if (!isTranslatableText(val)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      if (n._i18nOrig === undefined) n._i18nOrig = n.nodeValue;
      trackedI18nTextNodes.add(n);
      textNodes.push(n);
    }

    const attrTargets = [];
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (el.closest('.no-i18n, #uo-lang-list-box')) return;
      if (el._i18nOrigPh === undefined) el._i18nOrigPh = el.getAttribute('placeholder') || '';
      if (isTranslatableText(el._i18nOrigPh)) {
        const entry = trackedI18nAttrs.get(el) || {};
        entry.placeholder = el._i18nOrigPh;
        trackedI18nAttrs.set(el, entry);
        attrTargets.push({ el, attr: 'placeholder', orig: el._i18nOrigPh });
      }
    });
    document.querySelectorAll('[title]').forEach((el) => {
      if (el.closest('.no-i18n, #uo-lang-list-box')) return;
      if (el._i18nOrigTitle === undefined) el._i18nOrigTitle = el.getAttribute('title') || '';
      if (isTranslatableText(el._i18nOrigTitle)) {
        const entry = trackedI18nAttrs.get(el) || {};
        entry.title = el._i18nOrigTitle;
        trackedI18nAttrs.set(el, entry);
        attrTargets.push({ el, attr: 'title', orig: el._i18nOrigTitle });
      }
    });

    return { textNodes, attrTargets };
  }

  function applyDomTranslationsSync(eff, base) {
    if (base === 'en') {
      isApplyingDomI18n = true;
      try {
        collectTranslatableNodes();
        trackedI18nTextNodes.forEach((node) => {
          if (!node.isConnected) { trackedI18nTextNodes.delete(node); return; }
          if (node._i18nOrig !== undefined && node.nodeValue !== node._i18nOrig) {
            node.nodeValue = node._i18nOrig;
          }
        });
        trackedI18nAttrs.forEach((entry, el) => {
          if (!el.isConnected) { trackedI18nAttrs.delete(el); return; }
          if (entry.placeholder !== undefined && el.getAttribute('placeholder') !== entry.placeholder) {
            el.setAttribute('placeholder', entry.placeholder);
          }
          if (entry.title !== undefined && el.getAttribute('title') !== entry.title) {
            el.setAttribute('title', entry.title);
          }
        });
      } finally {
        isApplyingDomI18n = false;
      }
      return { missing: [] };
    }

    const { textNodes, attrTargets } = collectTranslatableNodes();
    const missingPriority = [];
    const missingRest = [];
    const seen = new Set();

    isApplyingDomI18n = true;
    try {
      const addMissing = (trimmed, el) => {
        if (!trimmed || seen.has(trimmed)) return;
        seen.add(trimmed);
        const isPriority = el && !shouldSkipElementForI18n(el, true);
        if (isPriority) missingPriority.push(trimmed);
        else missingRest.push(trimmed);
      };

      textNodes.forEach((node) => {
        const orig = node._i18nOrig;
        const m = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
        const lead = m ? m[1] : '';
        const core = m ? m[2] : orig.trim();
        const trail = m ? m[3] : '';
        const translated = lookupDictTranslation(core, eff, base);
        if (translated) {
          const nextVal = `${lead}${translated}${trail}`;
          if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
        } else {
          if (node.nodeValue !== orig) node.nodeValue = orig;
          addMissing(core, node.parentElement);
        }
      });

      attrTargets.forEach(({ el, attr, orig }) => {
        const trimmed = orig.trim();
        const translated = lookupDictTranslation(trimmed, eff, base);
        if (translated) {
          if (el.getAttribute(attr) !== translated) el.setAttribute(attr, translated);
        } else {
          if (el.getAttribute(attr) !== orig) el.setAttribute(attr, orig);
          addMissing(trimmed, el);
        }
      });
    } finally {
      isApplyingDomI18n = false;
    }

    return { missing: [...missingPriority, ...missingRest] };
  }

  function isTxApiCooledDown() {
    try {
      const until = Number(localStorage.getItem('scm_tx_api_cooldown_v2') || '0');
      return Date.now() < until;
    } catch (_) {
      return false;
    }
  }

  function setTxApiCooldown(ms = 3 * 60 * 1000) {
    try {
      localStorage.setItem('scm_tx_api_cooldown_v2', String(Date.now() + ms));
    } catch (_) {}
  }

  function normalizeTxQuery(orig) {
    let clean = (orig || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    if (/^(ISKCON|GPS|PWA|APK|LMS|DNA|ICS|YY\.MM\.DD|YYYY-MM-DD|MM\.DD\.YY|DD\.MM\.YY|NRIs?|OK|ID)$/.test(clean)) {
      return clean;
    }
    if (clean.length > 3 && clean === clean.toUpperCase() && /[A-Z]/.test(clean)) {
      clean = clean.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
    }
    if (/[A-Za-z]/.test(clean) && /\bHare\s+(Krishna|Rama)\b/i.test(clean)) {
      // Preserve sacred "Hare" when translating into Latin or Korean scripts so it isn't literalized as rabbit/hare
    }
    return clean;
  }

  function postProcessLiveTx(orig, tx, targetCode) {
    let out = (tx || '').trim();
    if (!out) return out;
    if (/\bHare\b/i.test(orig)) {
      out = out.replace(/\bLiebres?\b/g, 'Hare').replace(/\bliebres?\b/g, 'Hare')
               .replace(/\bLièvres?\b/g, 'Hare').replace(/\blièvres?\b/g, 'Hare')
               .replace(/\bHasen?\b/g, 'Hare').replace(/\bLebres?\b/g, 'Hare')
               .replace(/토끼/g, '하레');
    }
    if (orig === 'Rnd' && /^Rnd$/i.test(out) && targetCode === 'ko') return '회';
    return out;
  }

  async function fetchClients5Single(orig, targetCode) {
    if (isTxApiCooledDown() || !navigator.onLine) return null;
    try {
      const clean = normalizeTxQuery(orig);
      if (!clean || clean.length > 950) return null;
      const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(targetCode)}&q=${encodeURIComponent(clean)}`;
      const r = await fetch(url);
      if (r.status === 429 || r.status >= 400) {
        setTxApiCooldown();
        return null;
      }
      const d = await r.json();
      if (Array.isArray(d) && d.length >= 1) {
        const rawVal = Array.isArray(d[0]) ? d[0][0] : d[0];
        const txt = postProcessLiveTx(orig, String(rawVal || ''), targetCode);
        if (txt) return txt;
      }
      return null;
    } catch (_) {
      setTxApiCooldown();
      return null;
    }
  }

  async function fetchTranslationBatch(strings, targetCode) {
    if (!strings.length || isTxApiCooledDown() || !navigator.onLine) return {};
    if (strings.length === 1) {
      const val = await fetchClients5Single(strings[0], targetCode);
      return val ? { [strings[0]]: val } : {};
    }
    const clean = strings.map(normalizeTxQuery);
    const qs = clean.map((c) => `q=${encodeURIComponent(c)}`).join('&');
    if (qs.length > 1550) {
      const mid = Math.ceil(strings.length / 2);
      const left = await fetchTranslationBatch(strings.slice(0, mid), targetCode);
      if (isTxApiCooledDown()) return left;
      await new Promise((r) => setTimeout(r, 70));
      const right = await fetchTranslationBatch(strings.slice(mid), targetCode);
      return { ...left, ...right };
    }
    try {
      const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(targetCode)}&${qs}`;
      const res = await fetch(url);
      if (!res.ok) {
        setTxApiCooldown();
        return {};
      }
      const data = await res.json();
      if (Array.isArray(data) && data.length === clean.length) {
        const out = {};
        clean.forEach((src, i) => {
          const item = data[i];
          const val = postProcessLiveTx(strings[i], String(Array.isArray(item) ? item[0] : (item || '')), targetCode);
          if (val) out[strings[i]] = val;
        });
        return out;
      }
      const mid = Math.ceil(strings.length / 2);
      const left = await fetchTranslationBatch(strings.slice(0, mid), targetCode);
      if (isTxApiCooledDown()) return left;
      await new Promise((r) => setTimeout(r, 70));
      const right = await fetchTranslationBatch(strings.slice(mid), targetCode);
      return { ...left, ...right };
    } catch (_) {
      setTxApiCooldown();
      return {};
    }
  }

  const inFlightTxKeys = new Set();

  async function translateMissingStringsAsync(missing, eff, base, gen) {
    if (!missing.length || base === 'en') return;
    const targetCode = getGoogleTranslateTargetCode(eff, base);
    const cache = loadTxCache(base);
    const pending = missing.filter((s) => !cache[s] && s.length <= 950 && !inFlightTxKeys.has(`${base}::${s}`));
    if (!pending.length) return;
    pending.forEach((s) => inFlightTxKeys.add(`${base}::${s}`));

    const batches = [];
    let current = [];
    let urlChars = 0;
    for (const s of pending) {
      const estLen = encodeURIComponent(normalizeTxQuery(s)).length + 3;
      if (estLen > 1400) {
        if (current.length) { batches.push(current); current = []; urlChars = 0; }
        batches.push([s]);
        continue;
      }
      if (current.length >= 12 || (urlChars + estLen > 1450 && current.length > 0)) {
        batches.push(current);
        current = [];
        urlChars = 0;
      }
      current.push(s);
      urlChars += estLen;
    }
    if (current.length) batches.push(current);

    let appliedAny = false;
    try {
      for (let i = 0; i < batches.length; i++) {
        if (gen !== txRunGeneration || isTxApiCooledDown()) return;
        try {
          const mapObj = await fetchTranslationBatch(batches[i], targetCode).catch(() => ({}));
          if (gen !== txRunGeneration) return;
          let gotNew = false;
          Object.keys(mapObj).forEach((k) => {
            if (mapObj[k]) {
              cache[k] = mapObj[k];
              gotNew = true;
              appliedAny = true;
            }
          });
          if (gotNew) {
            saveTxCache(base);
            applyDomTranslationsSync(eff, base);
            updateLanguageDialogChrome();
          }
        } catch (_) {}
        if (i < batches.length - 1) {
          await new Promise((r) => setTimeout(r, 80));
        }
      }
    } finally {
      pending.forEach((s) => inFlightTxKeys.delete(`${base}::${s}`));
    }

    if (appliedAny && gen === txRunGeneration) {
      const opt = getSelectedLanguageOption();
      showAppToast(`Translated interface to ${opt.nativeName}`);
    }
  }

  function updateLanguageDialogChrome() {
    const navLbl = document.getElementById('nav-lang-label');
    if (navLbl) {
      if (langDialogState.selectedCode === 'system') {
        navLbl.textContent = tr('Language');
      } else if (langDialogState.selectedCode === 'en') {
        navLbl.textContent = 'English';
      } else {
        const opt = getSelectedLanguageOption();
        navLbl.textContent = opt.nativeName.length > 10 ? opt.code.toUpperCase() : opt.nativeName;
      }
    }

    const uoTitle = document.getElementById('uo-lang-title');
    const uoSearch = document.getElementById('uo-lang-search');
    const uoDone = document.getElementById('uo-done-btn-text');
    const uoAllLbl = document.getElementById('uo-tab-all-label');
    const uoRegLbl = document.getElementById('uo-tab-region-label');
    const totalCount = (window.UNIVERSAL_LANGUAGES?.allLanguages || []).length;

    if (uoTitle) {
      uoTitle.textContent = tr('Interface Language');
      if (uoTitle.firstChild) uoTitle.firstChild._i18nOrig = 'Interface Language';
    }
    if (uoSearch) {
      uoSearch._i18nOrigPh = 'Search language, country, state...';
      uoSearch.placeholder = tr('Search language, country, state...');
    }
    if (uoDone) {
      uoDone.textContent = tr('Done');
      if (uoDone.firstChild) uoDone.firstChild._i18nOrig = 'Done';
    }
    if (uoAllLbl) {
      uoAllLbl.textContent = `${tr('All Languages')} (${totalCount})`;
      if (uoAllLbl.firstChild) uoAllLbl.firstChild._i18nOrig = `All Languages (${totalCount})`;
    }
    if (uoRegLbl) {
      uoRegLbl.textContent = tr('By Region');
      if (uoRegLbl.firstChild) uoRegLbl.firstChild._i18nOrig = 'By Region';
    }
  }

  function rerenderLanguageAwareViews() {
    renderJapaUI();
    renderEkadasis();
    renderBooks();
    renderDamodarastakam();
    renderKirtanam();
    renderTulasiArchive();
    renderVigrahaArchive();
    renderSravanamArchive();
    renderIskconHub();
    if (typeof renderAllVrViews === 'function') renderAllVrViews();
    renderMahaMantraArchive();
    const ekFs = document.getElementById('ekadasi-fullscreen-view');
    if (ekFs && !ekFs.classList.contains('hidden')) {
      renderEkadasiFullscreen();
    }
  }

  let origDocTitle = null;

  function applyUiTranslations(triggerLiveFetch = true) {
    const eff = getEffectiveLangCode();
    const base = eff.split(/[-_]/)[0].toLowerCase();
    document.documentElement.lang = base || 'en';
    document.documentElement.dir = RTL_LANG_BASES.has(base) ? 'rtl' : 'ltr';

    if (origDocTitle === null) origDocTitle = document.title;
    document.title = base === 'en' ? origDocTitle : tr(origDocTitle);

    isApplyingDomI18n = true;
    try {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        const val = tr(key);
        el.textContent = val;
        if (el.firstChild && el.firstChild.nodeType === 3) {
          el.firstChild._i18nOrig = key;
        }
      });
    } finally {
      isApplyingDomI18n = false;
    }

    updateLanguageDialogChrome();

    const { missing } = applyDomTranslationsSync(eff, base);
    if (triggerLiveFetch && base !== 'en' && missing.length && !isTxApiCooledDown()) {
      const gen = ++txRunGeneration;
      translateMissingStringsAsync(missing, eff, base, gen);
    } else if (base === 'en') {
      txRunGeneration++;
    }
  }

  function initDomI18nObserver() {
    if (domI18nObserver || !document.body) return;
    domI18nObserver = new MutationObserver(() => {
      if (isApplyingDomI18n) return;
      const eff = getEffectiveLangCode();
      const base = eff.split(/[-_]/)[0].toLowerCase();
      if (base === 'en') return;
      clearTimeout(domI18nDebounceTimer);
      domI18nDebounceTimer = setTimeout(() => {
        const latestEff = getEffectiveLangCode();
        const latestBase = latestEff.split(/[-_]/)[0].toLowerCase();
        if (latestBase === 'en') return;
        const { missing } = applyDomTranslationsSync(latestEff, latestBase);
        if (missing.length) {
          translateMissingStringsAsync(missing, latestEff, latestBase, txRunGeneration);
        }
      }, 60);
    });
    domI18nObserver.observe(document.body, { childList: true, subtree: true });
  }

  function renderLanguageList() {
    const box = document.getElementById('uo-lang-list-box');
    const data = window.UNIVERSAL_LANGUAGES;
    if (!box || !data) return;

    const allLanguages = data.allLanguages || [];
    const regionItems = data.regionHierarchy || [];
    const q = (langDialogState.searchQuery || '').trim().toLowerCase();
    const sysName = getSystemBrowserLangName();

    const subEl = document.getElementById('uo-lang-subtitle');
    if (subEl) subEl.textContent = `${allLanguages.length}+ languages available`;

    const uoAllLbl = document.getElementById('uo-tab-all-label');
    if (uoAllLbl) uoAllLbl.textContent = `${tr('All Languages')} (${allLanguages.length})`;

    document.getElementById('uo-tab-all')?.classList.toggle('active', langDialogState.viewMode === 'ALL');
    document.getElementById('uo-tab-region')?.classList.toggle('active', langDialogState.viewMode === 'BY_REGION');

    if (langDialogState.viewMode === 'ALL') {
      const supported = allLanguages.filter((l) => l.supported);
      const other = allLanguages.filter((l) => !l.supported);

      const filterFn = (l) => !q
        || l.localizedName.toLowerCase().includes(q)
        || l.nativeName.toLowerCase().includes(q)
        || l.code.toLowerCase().includes(q);

      const filteredSup = supported.filter(filterFn);
      const filteredOth = other.filter(filterFn);
      const showSystem = !q || 'system language'.includes(q) || sysName.toLowerCase().includes(q);

      let html = '';
      if (showSystem) {
        const isSel = !langDialogState.selectedCode || langDialogState.selectedCode === 'system';
        html += `
          <button type="button" class="uo-lang-row ${isSel ? 'selected' : ''}" onclick="applyInterfaceLanguage('system');">
            <div class="uo-lang-row-text">
              <div class="uo-lang-row-title">
                <span>${tr('System Language')}</span>
                <span class="uo-default-pill">${tr('Default')}</span>
              </div>
              <div class="uo-lang-row-sub">${tr('Follow device setting')} (${sysName})</div>
            </div>
            ${isSel ? '<i class="fa-solid fa-check uo-lang-check"></i>' : ''}
          </button>
          <div class="uo-lang-divider"></div>
        `;
      }

      if (filteredSup.length) {
        html += `
          <div class="uo-lang-section-header">
            <span>${tr('Supported Languages')}</span>
            <small>${filteredSup.length}</small>
          </div>
          ${filteredSup.map((l) => {
            const isSel = langDialogState.selectedCode === l.code;
            const showSub = l.nativeName.toLowerCase() !== l.localizedName.toLowerCase();
            return `
              <button type="button" class="uo-lang-row ${isSel ? 'selected' : ''}" onclick="applyInterfaceLanguage('${l.code}');">
                <div class="uo-lang-row-text">
                  <div class="uo-lang-row-title"><span>${l.nativeName}</span></div>
                  ${showSub ? `<div class="uo-lang-row-sub">${l.localizedName}</div>` : ''}
                </div>
                ${isSel ? '<i class="fa-solid fa-check uo-lang-check"></i>' : ''}
              </button>`;
          }).join('')}
        `;
      }

      if (filteredOth.length) {
        html += `
          <div class="uo-lang-section-header">
            <span>${q ? tr('Matching Languages') : tr('Other Languages')}</span>
            <small>${filteredOth.length}</small>
          </div>
          ${filteredOth.map((l) => {
            const isSel = langDialogState.selectedCode === l.code;
            const showSub = l.nativeName.toLowerCase() !== l.localizedName.toLowerCase();
            return `
              <button type="button" class="uo-lang-row ${isSel ? 'selected' : ''}" onclick="applyInterfaceLanguage('${l.code}');">
                <div class="uo-lang-row-text">
                  <div class="uo-lang-row-title"><span>${l.nativeName}</span></div>
                  ${showSub ? `<div class="uo-lang-row-sub">${l.localizedName}</div>` : ''}
                </div>
                ${isSel ? '<i class="fa-solid fa-check uo-lang-check"></i>' : ''}
              </button>`;
          }).join('')}
        `;
      }

      if (!html) {
        html = `<div class="uo-lang-empty">No languages match "${langDialogState.searchQuery}"</div>`;
      }
      box.innerHTML = `<div class="uo-lang-list-inner">${html}</div>`;
    } else {
      // BY_REGION: Continent -> Country -> State / Region -> Language
      const filteredItems = !q ? regionItems : regionItems.filter((it) =>
        it.continent.toLowerCase().includes(q)
        || it.country.toLowerCase().includes(q)
        || it.stateOrRegion.toLowerCase().includes(q)
        || it.languageName.toLowerCase().includes(q)
        || it.nativeName.toLowerCase().includes(q)
        || it.languageCode.toLowerCase().includes(q)
      );

      const continents = [...new Set(filteredItems.map((it) => it.continent))];
      if (!continents.length) {
        box.innerHTML = `<div class="uo-lang-empty">No regional languages match "${langDialogState.searchQuery}"</div>`;
        return;
      }

      const html = continents.map((cont) => {
        const isContOpen = langDialogState.expandedContinent === cont || Boolean(q);
        const contItems = filteredItems.filter((it) => it.continent === cont);
        const countries = [...new Set(contItems.map((it) => it.country))];

        let countriesHtml = '';
        if (isContOpen) {
          countriesHtml = countries.map((ctry) => {
            const isCtryOpen = (langDialogState.expandedCountry === ctry && langDialogState.expandedContinent === cont) || Boolean(q);
            const ctryItems = contItems.filter((it) => it.country === ctry);

            let itemsHtml = '';
            if (isCtryOpen) {
              itemsHtml = ctryItems.map((it) => {
                const isSel = langDialogState.selectedCode === it.languageCode;
                return `
                  <button type="button" class="uo-region-lang-card ${isSel ? 'selected' : ''}" onclick="applyInterfaceLanguage('${it.languageCode}');">
                    <div>
                      <strong>${it.languageName} (${it.nativeName})</strong>
                      <small>State / Region: ${it.stateOrRegion} &bull; [${it.languageCode}]</small>
                    </div>
                    ${isSel ? '<i class="fa-solid fa-check uo-lang-check"></i>' : ''}
                  </button>`;
              }).join('');
            }

            return `
              <div class="uo-country-group">
                <button type="button" class="uo-country-card" onclick="toggleRegionCountry('${ctry.replace(/'/g, "\\'")}');">
                  <span class="uo-country-name">&#127987; ${ctry}</span>
                  <span class="uo-country-meta">
                    <small>${ctryItems.length} regional</small>
                    <i class="fa-solid ${isCtryOpen ? 'fa-chevron-down' : 'fa-chevron-right'}"></i>
                  </span>
                </button>
                ${itemsHtml ? `<div class="uo-region-lang-list">${itemsHtml}</div>` : ''}
              </div>`;
          }).join('');
        }

        return `
          <div class="uo-continent-group">
            <button type="button" class="uo-continent-card" onclick="toggleRegionContinent('${cont.replace(/'/g, "\\'")}');">
              <i class="fa-solid fa-earth-americas uo-continent-icon"></i>
              <div class="uo-continent-text">
                <strong>${cont}</strong>
                <small>${countries.length} countries &bull; ${contItems.length} languages</small>
              </div>
              <i class="fa-solid ${isContOpen ? 'fa-chevron-down' : 'fa-chevron-right'} uo-continent-chevron"></i>
            </button>
            ${countriesHtml ? `<div class="uo-country-list">${countriesHtml}</div>` : ''}
          </div>`;
      }).join('');

      box.innerHTML = `<div class="uo-region-wrap">${html}</div>`;
    }
  }

  window.openLanguageDialog = function (caller = 'app') {
    langDialogState.callerContext = caller;
    const screen = document.getElementById('interface-language-screen');
    if (screen) {
      screen.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    renderLanguageList();
  };

  window.closeLanguageDialog = function () {
    const screen = document.getElementById('interface-language-screen');
    if (screen) screen.classList.add('hidden');
    const ekFs = document.getElementById('ekadasi-fullscreen-view');
    if (!ekFs || ekFs.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  };

  window.setLanguageViewMode = function (mode) {
    langDialogState.viewMode = mode === 'BY_REGION' ? 'BY_REGION' : 'ALL';
    if (langDialogState.viewMode === 'BY_REGION') {
      langDialogState.expandedContinent = null;
      langDialogState.expandedCountry = null;
    }
    renderLanguageList();
  };

  window.toggleRegionContinent = function (cont) {
    langDialogState.expandedContinent = langDialogState.expandedContinent === cont ? null : cont;
    langDialogState.expandedCountry = null;
    renderLanguageList();
  };

  window.toggleRegionCountry = function (ctry) {
    langDialogState.expandedCountry = langDialogState.expandedCountry === ctry ? null : ctry;
    renderLanguageList();
  };

  window.applyInterfaceLanguage = function (code) {
    langDialogState.selectedCode = code || 'en';
    try {
      localStorage.setItem('scm_interface_lang', langDialogState.selectedCode);
    } catch (_) {}

    const base = (code === 'system' ? getSystemBrowserLangCode() : code).split(/[-_]/)[0].toLowerCase();
    if (langDialogState.callerContext === 'ekadasi') {
      if (base === 'ta') ekadasiFsState.lang = 'ta';
      else ekadasiFsState.lang = 'en';
    }

    closeLanguageDialog();
    rerenderLanguageAwareViews();
    applyUiTranslations(true);
    const opt = getSelectedLanguageOption();
    showAppToast(base === 'en' ? 'Language set to English' : `Applying ${opt.nativeName} across app...`);
  };

  // =========================================================================
  // 4D. UNIVERSAL ALL-SOCIAL SHARE SHEET (EKADASI & VAISNAVA REMINDER)
  // =========================================================================
  let currentSharePayload = { title: '', text: '', url: PORTAL_URL };

  function getPortalShareUrl(hashSection = 'ekadasi') {
    if (window.location.protocol.startsWith('http') && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1')) {
      return `${window.location.origin}${window.location.pathname}#${hashSection}`;
    }
    return `${PORTAL_URL}#${hashSection}`;
  }

  window.openEkadasiShareSheet = function (title, text, hashSection = 'ekadasi') {
    const modal = document.getElementById('ekadasi-share-modal');
    const titleEl = document.getElementById('share-sheet-title');
    const prevEl = document.getElementById('share-sheet-preview');
    const gridEl = document.getElementById('share-sheet-grid');
    if (!modal || !gridEl) return;

    const url = getPortalShareUrl(hashSection);
    currentSharePayload = {
      title: title || 'SRI CHAITANYA MAHAPRABHU — Ekadasi Guide',
      text: text || 'Hare Krishna! Explore 27 Ekadasi Vrat Kathas, ISKCON Ekadasi Prasadam & Vaisnava Reminder.',
      url
    };

    const fullMsg = `${currentSharePayload.title}\n\n${currentSharePayload.text}\n\n${url}`;
    const encText = encodeURIComponent(fullMsg);
    const encShort = encodeURIComponent(`${currentSharePayload.title} — ${currentSharePayload.text.slice(0, 180)}...`);
    const encTitle = encodeURIComponent(currentSharePayload.title);
    const encUrl = encodeURIComponent(url);

    if (titleEl) titleEl.textContent = currentSharePayload.title;
    if (prevEl) prevEl.textContent = currentSharePayload.text.slice(0, 220) + (currentSharePayload.text.length > 220 ? '...' : '');

    const platforms = [
      { id: 'native', label: 'Device Share', icon: 'fa-solid fa-share-from-square', color: 'share-native', fn: 'triggerNativeShare()' },
      { id: 'whatsapp', label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', color: 'share-wa', href: `https://wa.me/?text=${encText}` },
      { id: 'telegram', label: 'Telegram', icon: 'fa-brands fa-telegram', color: 'share-tg', href: `https://t.me/share/url?url=${encUrl}&text=${encShort}` },
      { id: 'facebook', label: 'Facebook', icon: 'fa-brands fa-facebook-f', color: 'share-fb', href: `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encText}` },
      { id: 'x', label: 'X / Twitter', icon: 'fa-brands fa-x-twitter', color: 'share-x', href: `https://twitter.com/intent/tweet?text=${encShort}&url=${encUrl}` },
      { id: 'linkedin', label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', color: 'share-li', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}` },
      { id: 'reddit', label: 'Reddit', icon: 'fa-brands fa-reddit-alien', color: 'share-rd', href: `https://www.reddit.com/submit?url=${encUrl}&title=${encTitle}` },
      { id: 'pinterest', label: 'Pinterest', icon: 'fa-brands fa-pinterest-p', color: 'share-pi', href: `https://pinterest.com/pin/create/button/?url=${encUrl}&description=${encShort}` },
      { id: 'threads', label: 'Threads', icon: 'fa-brands fa-threads', color: 'share-th', href: `https://www.threads.net/intent/post?text=${encText}` },
      { id: 'bluesky', label: 'Bluesky', icon: 'fa-solid fa-cloud', color: 'share-bs', href: `https://bsky.app/intent/compose?text=${encText}` },
      { id: 'tumblr', label: 'Tumblr', icon: 'fa-brands fa-tumblr', color: 'share-tb', href: `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${encUrl}&title=${encTitle}&caption=${encShort}` },
      { id: 'email', label: 'Email', icon: 'fa-solid fa-envelope', color: 'share-em', href: `mailto:?subject=${encTitle}&body=${encText}` },
      { id: 'sms', label: 'SMS', icon: 'fa-solid fa-comment-sms', color: 'share-sm', href: `sms:?body=${encText}` },
      { id: 'copy-text', label: 'Copy Text', icon: 'fa-solid fa-copy', color: 'share-cp', fn: 'copySharePayload("text")' },
      { id: 'copy-link', label: 'Copy Link', icon: 'fa-solid fa-link', color: 'share-lk', fn: 'copySharePayload("url")' }
    ];

    gridEl.innerHTML = platforms.map((p) => {
      if (p.fn) {
        return `
          <button type="button" class="share-platform-btn ${p.color}" onclick="${p.fn}">
            <span class="share-platform-icon"><i class="${p.icon}"></i></span>
            <span>${p.label}</span>
          </button>`;
      }
      return `
        <a class="share-platform-btn ${p.color}" href="${p.href}" target="_blank" rel="noopener">
          <span class="share-platform-icon"><i class="${p.icon}"></i></span>
          <span>${p.label}</span>
        </a>`;
    }).join('');

    modal.classList.remove('hidden');
  };

  window.closeEkadasiShareSheet = function () {
    document.getElementById('ekadasi-share-modal')?.classList.add('hidden');
  };

  window.triggerNativeShare = function () {
    if (navigator.share) {
      navigator.share({
        title: currentSharePayload.title,
        text: `${currentSharePayload.title}\n\n${currentSharePayload.text}`,
        url: currentSharePayload.url
      }).catch(() => {});
    } else {
      window.copySharePayload('text');
    }
  };

  window.copySharePayload = function (kind) {
    const val = kind === 'url'
      ? currentSharePayload.url
      : `${currentSharePayload.title}\n\n${currentSharePayload.text}\n\n${currentSharePayload.url}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => {
        showAppToast(kind === 'url' ? 'Ekadasi Link Copied!' : 'Ekadasi Text Copied to Clipboard!');
      }).catch(() => {
        showAppToast('Copied!');
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      showAppToast(kind === 'url' ? 'Ekadasi Link Copied!' : 'Ekadasi Text Copied!');
    }
  };

  window.shareEkadasiCard = function (idx) {
    const item = EKADASI_LIST[idx];
    if (!item) return;
    window.openEkadasiShareSheet(
      `${item.name} (${item.tamil}) — ${item.paksha} • ${item.month}`,
      `${item.desc}\n\nRead full Vrat Katha, ISKCON Ekadasi Prasadam recipes, and Parana timings in SRI CHAITANYA MAHAPRABHU.`,
      'ekadasi'
    );
  };

  window.shareEkadasiPortal = function () {
    window.openEkadasiShareSheet(
      'Sri Ekadasi Mahatmya, Vaisnava Reminder & ISKCON Ekadasi Prasadam',
      'All 27 Ekadasi Vrat Kathas, live Gaurabda Panchanga (4,044 cities), ISKCON Ekadasi Prasadam recipes, and Fasting/Parana alerts.',
      'ekadasi'
    );
  };

  window.shareEkadasiSummary = function () {
    window.openEkadasiShareSheet(
      'ஏகாதசி முழுச் சுருக்கம் & அறிவியல் (Summary.one)',
      'Ekadasi Devi & Demon Mura origin story, scientific fasting benefits, Ulcer/Acidity diet, and 4 Chaturmasya months from SRI CHAITANYA MAHAPRABHU.',
      'ekadasi'
    );
  };

  window.shareEkadasiRuleCard = function (kind) {
    if (kind === 'avoid') {
      const lines = ISKCON_EKADASI_PRASADAM.restrictedGroups.map((g) => `• ${g.titleEn}: ${g.en}`).join('\n');
      window.openEkadasiShareSheet('Foods Restricted on Ekadasi (ISKCON Standard)', lines, 'ekadasi');
    } else {
      const lines = ISKCON_EKADASI_PRASADAM.allowedGroups.map((g) => `• ${g.titleEn}: ${g.en}`).join('\n');
      window.openEkadasiShareSheet('Permitted Ekadasi Prasadam Ingredients', lines, 'ekadasi');
    }
  };

  window.shareEkadasiPrasadamProtocol = function () {
    const text = ISKCON_EKADASI_PRASADAM.offeringProtocol.en.map((x, i) => `${i + 1}. ${x}`).join('\n');
    window.openEkadasiShareSheet('ISKCON Ekadasi Prasadam Offering & Fasting Protocol', text, 'ekadasi');
  };

  window.shareEkadasiRecipe = function (rIdx) {
    const r = ISKCON_EKADASI_PRASADAM.recipes[rIdx];
    if (!r) return;
    window.openEkadasiShareSheet(
      `ISKCON Ekadasi Prasadam Recipe: ${r.titleEn}`,
      `${r.en}\n\n${r.titleTa}\n${r.ta}`,
      'ekadasi'
    );
  };

  window.shareAllEkadasiRecipes = function () {
    const text = ISKCON_EKADASI_PRASADAM.recipes.map((r) => `• ${r.titleEn}: ${r.en}`).join('\n\n');
    window.openEkadasiShareSheet('All ISKCON Ekadasi Prasadam Recipes (Anukalpa)', text, 'ekadasi');
  };

  window.shareEkadasiParanaScience = function () {
    const text = ISKCON_EKADASI_PRASADAM.ulcerAndScience.en.join('\n\n');
    window.openEkadasiShareSheet('Ekadasi Fasting Science, Ulcer Diet & Parana Guide', text, 'ekadasi');
  };

  window.shareCurrentEkadasiFs = function () {
    if (ekadasiFsState.mode === 'summary') {
      window.shareEkadasiSummary();
      return;
    }
    const item = EKADASI_LIST[ekadasiFsState.ekadasiIdx] || EKADASI_LIST[0];
    const kathas = window.NOTEBOOK_ARCHIVE?.ekadasiKathas || {};
    const firstWord = item.name.split(/[\s(]+/)[0].toLowerCase();
    const key = Object.keys(kathas).find((k) => {
      const kl = k.toLowerCase();
      return kl === firstWord || kl.startsWith(firstWord) || (firstWord === 'mokshada' && kl === 'moksada') || (firstWord === 'pandava' && kl.includes('nirjala'));
    });
    const kData = key ? kathas[key] : null;
    const snippet = (kData?.katha || item.desc).slice(0, 650);
    window.openEkadasiShareSheet(
      `${item.name} (${item.tamil}) — Full Vrat Katha`,
      `${item.paksha} • ${item.month}\n\n${snippet}`,
      'ekadasi'
    );
  };

  // =========================================================================
  // 4E. VAISNAVA REMINDER ENGINE (HOME + 2.EKADASI, GPS, EXPORT & ALL OPTIONS)
  // =========================================================================
  const VR_TITHIS = [
    '', 'Pratipat', 'Dvitiya', 'Tritiya', 'Caturthi', 'Pancami',
    'Sasti', 'Saptami', 'Astami', 'Navami', 'Dasami',
    'Ekadasi', 'Dvadasi', 'Trayodasi', 'Caturdasi', 'Purnima',
    'Pratipat', 'Dvitiya', 'Tritiya', 'Caturthi', 'Pancami',
    'Sasti', 'Saptami', 'Astami', 'Navami', 'Dasami',
    'Ekadasi', 'Dvadasi', 'Trayodasi', 'Caturdasi', 'Amavasya'
  ];
  const VR_MASAS = [
    'Visnu', 'Madhusudana', 'Trivikrama', 'Vamana',
    'Sridhara', 'Hrsikesa', 'Padmanabha', 'Damodara',
    'Kesava', 'Narayana', 'Madhava', 'Govinda', 'Purusottama'
  ];
  const VR_VARAS = ['Ravi', 'Soma', 'Mangala', 'Budha', 'Brhaspati', 'Sukra', 'Sani'];
  const VR_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const VR_WEEKDAYS_SHORT = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const VR_MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const VR_NAKSHATRAS = [
    'Asvini', 'Bharani', 'Krittika', 'Rohini', 'Mrigasira', 'Ardra', 'Punarvasu', 'Pusyami', 'Aslesa',
    'Magha', 'P.Phalguni', 'U.Phalguni', 'Hasta', 'Citra', 'Swati', 'Visakha', 'Anuradha', 'Jyestha',
    'Mula', 'P.Asadha', 'U.Asadha', 'Sravana', 'Dhanista', 'Satabhisa', 'P.Bhadra', 'U.Bhadra', 'Revati'
  ];
  const VR_YOGAS = [
    'Vishkambha', 'Prithi', 'Ayushman', 'Saubhagya', 'Sobhana', 'Atiganda', 'Sukarman', 'Dhrithi', 'Soola',
    'Ganda', 'Vridhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
    'Parigha', 'Siva', 'Siddha', 'Sadhya', 'Subha', 'Sukla', 'Brahma', 'Indra', 'Vaidhruthi'
  ];
  const VR_KARANAS = ['Bava', 'Balava', 'Kaulava', 'Taitula', 'Garija', 'Vanija', 'Visti', 'Sakuna', 'Chatuspada', 'Naga', 'Kimstughna'];
  const VR_EKADASI_BY_MASA = {
    0: { Krsna: 'Papamocani', Gaura: 'Kamada' },
    1: { Krsna: 'Varuthini', Gaura: 'Mohini' },
    2: { Krsna: 'Apara', Gaura: 'Pandava Nirjala' },
    3: { Krsna: 'Yogini', Gaura: 'Sayana' },
    4: { Krsna: 'Kamika', Gaura: 'Pavitropana' },
    5: { Krsna: 'Annada', Gaura: 'Parsva' },
    6: { Krsna: 'Indira', Gaura: 'Papankusa' },
    7: { Krsna: 'Rama', Gaura: 'Utthana' },
    8: { Krsna: 'Utpanna', Gaura: 'Moksada' },
    9: { Krsna: 'Saphala', Gaura: 'Putrada' },
    10: { Krsna: 'Sat-tila', Gaura: 'Bhaimi' },
    11: { Krsna: 'Vijaya', Gaura: 'Amalaki vrata' },
    12: { Krsna: 'Parama', Gaura: 'Padmini' }
  };
  const VR_SPECIAL_FASTS = {
    'Sri Krsna Janmastami: Appearance of Lord Sri Krsna': '(Fasting till midnight)',
    'Gaura Purnima: Appearance of Sri Gauranga Mahaprabhu': '(Fasting till moonrise)',
    'Nrsimha Caturdasi: Appearance of Lord Nrsimhadeva': '(Fasting till dusk)',
    'Rama Navami: Appearance of Lord Sri Ramacandra': '(Fasting till sunset)',
    'Nityananda Trayodasi: Appearance of Sri Nityananda Prabhu': '(Fasting till noon)',
    'Sri Advaita Acarya - Appearance': '(Fasting till noon)',
    'Lord Balarama - Appearance': '(Fasting till noon)',
    'Radhastami: Appearance of Srimati Radharani': '(Fasting till noon)',
    'Sri Vamana Dvadasi: Appearance of Lord Vamanadeva': '(Fasting till noon)',
    'Varaha Dvadasi: Appearance of Lord Varahadeva': '(Fasting till noon)',
    'Srila Bhaktisiddhanta Sarasvati Thakura - Appearance': '(Fasting till noon)',
    'Srila Bhaktivinoda Thakura - Appearance': '(Fasting till noon)',
    'Srila Gaura Kisora Dasa Babaji - Disappearance': '(Fasting till noon)',
    'Srila Prabhupada - Appearance': '(Fast till noon. Feasting tomorrow)',
    'Budha Astami': '(Total fast if broken Ekadasi)'
  };
  const VR_DST_RULES = [
    { id: 'none', label: 'none (Standard Time)' },
    { id: 'manual', label: 'Manual (+1 hr always)' },
    { id: 'europe', label: 'for Europe (Last Sun Mar - Last Sun Oct)' },
    { id: 'north-america', label: 'for North America (2nd Sun Mar - 1st Sun Nov)' },
    { id: 'australia', label: 'for Australia (1st Sun Oct - 1st Sun Apr)' },
    { id: 'new-zealand', label: 'for New Zealand (Last Sun Sep - 1st Sun Apr)' },
    { id: 'brazil', label: 'for Brazil (Nov - Feb)' },
    { id: 'chile', label: 'for Chile (Sep - Apr)' },
    { id: 'israel', label: 'for Israel (Mar - Oct)' }
  ];

  function mod360(x) {
    const r = x % 360;
    return r < 0 ? r + 360 : r;
  }

  function julianDayUT(y, m, d, utHours = 0) {
    let yy = y;
    let mm = m;
    if (mm <= 2) { yy -= 1; mm += 12; }
    const A = Math.floor(yy / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + (utHours / 24) + B - 1524.5;
  }

  function sunLonDeg(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L0 = mod360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = (mod360(357.52911 + 35999.05029 * T - 0.0001537 * T * T) * Math.PI) / 180;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
      + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
      + 0.000289 * Math.sin(3 * M);
    const omega = ((125.04 - 1934.136 * T) * Math.PI) / 180;
    return mod360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
  }

  function moonLonDeg(jd, cfg = null) {
    const T = (jd - 2451545.0) / 36525.0;
    const L1 = mod360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    const D = (mod360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T) * Math.PI) / 180;
    const M = (mod360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T) * Math.PI) / 180;
    const M1 = (mod360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T) * Math.PI) / 180;
    const F = (mod360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T) * Math.PI) / 180;
    const dL = 6.288774 * Math.sin(M1)
      + 1.274027 * Math.sin(2 * D - M1)
      + 0.658314 * Math.sin(2 * D)
      + 0.213618 * Math.sin(2 * M1)
      - 0.185116 * Math.sin(M)
      - 0.114332 * Math.sin(2 * F)
      + 0.058793 * Math.sin(2 * D - 2 * M1)
      + 0.057066 * Math.sin(2 * D - M - M1)
      + 0.053322 * Math.sin(2 * D + M1)
      + 0.045758 * Math.sin(2 * D - M)
      - 0.040923 * Math.sin(M - M1)
      - 0.034720 * Math.sin(D)
      - 0.030383 * Math.sin(M + M1)
      + 0.015327 * Math.sin(2 * D - 2 * F)
      - 0.012528 * Math.sin(M1 + 2 * F)
      + 0.010980 * Math.sin(M1 - 2 * F);
    let lonDeg = mod360(L1 + dL);
    if (cfg && cfg.method === 'topocentric') {
      // Topocentric horizontal parallax adjustment at local sidereal hour angle
      const gmstDeg = mod360(280.46061837 + 360.98564736629 * (jd - 2451545.0));
      const lstDeg = mod360(gmstDeg + Number(cfg.lon || 0));
      const haRad = ((lstDeg - lonDeg) * Math.PI) / 180;
      const latRad = (Number(cfg.lat || 0) * Math.PI) / 180;
      const parallaxDeg = -0.9507 * Math.cos(latRad) * Math.sin(haRad);
      lonDeg = mod360(lonDeg + parallaxDeg);
    }
    return lonDeg;
  }

  function ayanamsaDeg(jd, mode = 'lahiri') {
    const rate = 50.29 / 3600;
    const base = mode === 'fagan-bradley' ? 24.74004 : 23.853056;
    return base + ((jd - 2451545.0) / 365.25) * rate;
  }

  function isDstActiveForDate(y, m, d, rule) {
    if (!rule || rule === 'none') return false;
    if (rule === 'manual') return true;
    const dow = new Date(y, m - 1, d).getDay();
    const nthSunday = (month, n) => {
      const first = new Date(y, month - 1, 1).getDay();
      return 1 + ((7 - first) % 7) + (n - 1) * 7;
    };
    const lastSunday = (month) => {
      const lastDay = new Date(y, month, 0).getDate();
      const lastDow = new Date(y, month - 1, lastDay).getDay();
      return lastDay - lastDow;
    };
    if (rule === 'europe' || rule === 'israel') {
      const start = lastSunday(3);
      const end = lastSunday(10);
      if (m > 3 && m < 10) return true;
      if (m === 3) return d >= start;
      if (m === 10) return d < end;
      return false;
    }
    if (rule === 'north-america') {
      const start = nthSunday(3, 2);
      const end = nthSunday(11, 1);
      if (m > 3 && m < 11) return true;
      if (m === 3) return d >= start;
      if (m === 11) return d < end;
      return false;
    }
    if (rule === 'australia') {
      const start = nthSunday(10, 1);
      const end = nthSunday(4, 1);
      if (m > 10 || m < 4) return true;
      if (m === 10) return d >= start;
      if (m === 4) return d < end;
      return false;
    }
    if (rule === 'new-zealand') {
      const start = lastSunday(9);
      const end = nthSunday(4, 1);
      if (m > 9 || m < 4) return true;
      if (m === 9) return d >= start;
      if (m === 4) return d < end;
      return false;
    }
    if (rule === 'brazil') return m >= 11 || m <= 2;
    if (rule === 'chile') return m >= 9 || m <= 3 || (m === 4 && dow >= 0 && d <= 7);
    return false;
  }

  function formatMinutesHHMM(mins) {
    let m = Math.round(mins);
    while (m < 0) m += 1440;
    while (m >= 1440) m -= 1440;
    const hh = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function formatVrDateStr(y, m, d) {
    const yy = String(y).slice(-2);
    const mm = String(m).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    const fmt = vrState.dateFormat || 'YYYY-MM-DD';
    if (fmt === 'DD.MM.YY') return `${dd}.${mm}.${yy}`;
    if (fmt === 'MM.DD.YY') return `${mm}.${dd}.${yy}`;
    if (fmt === 'YY.MM.DD') return `${yy}.${mm}.${dd}`;
    return `${y}-${mm}-${dd}`;
  }

  function computeSunTimes(y, m, d, lat, lon, tzEff) {
    const jdNoon = julianDayUT(y, m, d, 12 - tzEff);
    const n = jdNoon - 2451545.0;
    const L = mod360(280.460 + 0.9856474 * n);
    const g = (mod360(357.528 + 0.9856003 * n) * Math.PI) / 180;
    const lambda = (mod360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * Math.PI) / 180;
    const eps = ((23.439 - 0.0000004 * n) * Math.PI) / 180;
    const decl = Math.asin(Math.sin(eps) * Math.sin(lambda));
    const eqTimeMin = -1.915 * Math.sin(g) - 0.020 * Math.sin(2 * g)
      + 2.466 * Math.sin(2 * lambda) - 0.053 * Math.sin(4 * lambda);
    const solarNoonMin = 720 - 4 * lon - eqTimeMin * 4 + tzEff * 60;
    const latRad = (lat * Math.PI) / 180;
    const cosH = (Math.cos((90.833 * Math.PI) / 180) - Math.sin(latRad) * Math.sin(decl))
      / (Math.cos(latRad) * Math.cos(decl));
    if (cosH > 1 || cosH < -1) return { sunriseMin: 360, sunsetMin: 1080, arunodayaMin: 264, noonMin: solarNoonMin };
    const haMin = ((Math.acos(cosH) * 180) / Math.PI) * 4;
    const sunriseMin = solarNoonMin - haMin;
    const sunsetMin = solarNoonMin + haMin;
    return { sunriseMin, sunsetMin, arunodayaMin: sunriseMin - 96, noonMin: solarNoonMin };
  }

  function computeMoonTimes(y, m, d, lat, lon, tzEff) {
    // Search altitude crossing across 24 hours in 30-min intervals
    const latRad = (lat * Math.PI) / 180;
    const altAtMin = (mins) => {
      const jd = julianDayUT(y, m, d, mins / 60 - tzEff);
      const ml = (moonLonDeg(jd) * Math.PI) / 180;
      const eps = (23.439 * Math.PI) / 180;
      const ra = Math.atan2(Math.sin(ml) * Math.cos(eps), Math.cos(ml));
      const dec = Math.asin(Math.sin(eps) * Math.sin(ml));
      const gmstDeg = mod360(280.46061837 + 360.98564736629 * (jd - 2451545.0));
      const lstRad = (mod360(gmstDeg + lon) * Math.PI) / 180;
      const ha = lstRad - ra;
      return Math.asin(Math.sin(latRad) * Math.sin(dec) + Math.cos(latRad) * Math.cos(dec) * Math.cos(ha));
    };
    const thresh = (0.125 * Math.PI) / 180;
    let riseStr = '--:--';
    let setStr = '--:--';
    let prev = altAtMin(0) - thresh;
    for (let min = 20; min <= 1440; min += 20) {
      const cur = altAtMin(min) - thresh;
      if (prev < 0 && cur >= 0 && riseStr === '--:--') {
        const frac = -prev / (cur - prev || 1);
        riseStr = formatMinutesHHMM((min - 20) + frac * 20);
      }
      if (prev >= 0 && cur < 0 && setStr === '--:--') {
        const frac = prev / (prev - cur || 1);
        setStr = formatMinutesHHMM((min - 20) + frac * 20);
      }
      prev = cur;
    }
    return { riseStr, setStr };
  }

  function findAmavasyaJD(jdStart, dir) {
    let jd = jdStart;
    for (let i = 0; i < 34; i++) {
      const a = dir > 0 ? jd : jd - 1;
      const b = dir > 0 ? jd + 1 : jd;
      const d1 = mod360(moonLonDeg(a) - sunLonDeg(a));
      const d2 = mod360(moonLonDeg(b) - sunLonDeg(b));
      if (d2 < d1 && d1 > 300) {
        let lo = a;
        let hi = b;
        for (let k = 0; k < 20; k++) {
          const mid = (lo + hi) / 2;
          if (mod360(moonLonDeg(mid) - sunLonDeg(mid)) > 180) lo = mid;
          else hi = mid;
        }
        return (lo + hi) / 2;
      }
      jd += dir;
    }
    return jdStart + dir * 29.53;
  }

  function getTithiNumAtJD(jd, cfg = null) {
    return Math.floor(mod360(moonLonDeg(jd, cfg) - sunLonDeg(jd)) / 12.0) + 1;
  }

  function getKaranaNameAtJD(jd, cfg = null) {
    const idx0 = Math.floor(mod360(moonLonDeg(jd, cfg) - sunLonDeg(jd)) / 6.0);
    if (idx0 === 0) return VR_KARANAS[10];
    if (idx0 >= 57) return VR_KARANAS[7 + (idx0 - 57)];
    return VR_KARANAS[(idx0 - 1) % 7];
  }

  function getMasaAtJD(jd, ayaMode = 'lahiri') {
    const t = getTithiNumAtJD(jd);
    const ref = t <= 15 ? jd : jd + 15.0;
    const aStart = findAmavasyaJD(ref, -1);
    const aEnd = findAmavasyaJD(ref, 1);
    const s1 = Math.floor(mod360(sunLonDeg(aStart) - ayanamsaDeg(aStart, ayaMode)) / 30);
    const s2 = Math.floor(mod360(sunLonDeg(aEnd) - ayanamsaDeg(aEnd, ayaMode)) / 30);
    if (s1 === s2) return 12;
    return s2 % 12;
  }

  function findTithiEndJD(jdStart, targetTithi, cfg = null) {
    let jd = jdStart;
    for (let i = 0; i < 60; i++) {
      const next = jd + 1 / 24;
      const t1 = getTithiNumAtJD(jd, cfg);
      const t2 = getTithiNumAtJD(next, cfg);
      if (t1 === targetTithi && t2 !== targetTithi) {
        let lo = jd;
        let hi = next;
        for (let k = 0; k < 14; k++) {
          const mid = (lo + hi) / 2;
          if (getTithiNumAtJD(mid, cfg) === targetTithi) lo = mid;
          else hi = mid;
        }
        return (lo + hi) / 2;
      }
      jd = next;
    }
    return jdStart + 1.0;
  }

  function computeRawDayInfo(y, m, d, cfg) {
    const dstOn = isDstActiveForDate(y, m, d, cfg.dstRule || (cfg.dst ? 'manual' : 'none'));
    const tzEff = Number(cfg.tz) + (dstOn ? 1 : 0);
    const sun = computeSunTimes(y, m, d, Number(cfg.lat), Number(cfg.lon), tzEff);
    const jdRise = julianDayUT(y, m, d, sun.sunriseMin / 60 - tzEff);
    const jdArun = jdRise - 96 / 1440;
    const ayaMode = cfg.ayanamsa || 'lahiri';
    const ayaVal = ayanamsaDeg(jdRise, ayaMode);
    const tithi = getTithiNumAtJD(jdRise, cfg);
    const tithiArun = getTithiNumAtJD(jdArun, cfg);
    const masa = getMasaAtJD(jdRise, ayaMode);
    const paksha = tithi <= 15 ? 'Gaura' : 'Krsna';
    const sunTrop = sunLonDeg(jdRise);
    const moonTrop = moonLonDeg(jdRise, cfg);
    const sunSid = mod360(sunTrop - ayaVal);
    const moonSid = mod360(moonTrop - ayaVal);
    const nakIdx = Math.floor(moonSid / (360 / 27)) % 27;
    const yogaIdx = Math.floor(mod360(sunSid + moonSid) / (360 / 27)) % 27;
    const karana = getKaranaNameAtJD(jdRise, cfg);
    const dtObj = new Date(y, m - 1, d);
    const dow = dtObj.getDay();
    const gaurabda = (m < 3 || (m === 3 && masa >= 10)) ? (y - 1487) : (y - 1486);
    const illum = Math.round(((1 - Math.cos((mod360(moonTrop - sunTrop) * Math.PI) / 180)) / 2) * 100);
    return {
      y, m, d, dstOn, tzEff, sun, jdRise, jdArun,
      tithi, tithiArun,
      tithiName: VR_TITHIS[tithi],
      paksha, masa, masaName: VR_MASAS[masa],
      gaurabda,
      dow, weekday: VR_WEEKDAYS[dow], vara: VR_VARAS[dow],
      nakshatra: VR_NAKSHATRAS[nakIdx],
      yoga: VR_YOGAS[yogaIdx],
      karana, illum, sunSid, moonSid, sunTrop, moonTrop, ayaVal
    };
  }

  function computeFullDayPanchanga(y, m, d, cfg, withMoon = false) {
    const today = computeRawDayInfo(y, m, d, cfg);
    const yestDate = new Date(y, m - 1, d - 1);
    const tomDate = new Date(y, m - 1, d + 1);
    const yest = computeRawDayInfo(yestDate.getFullYear(), yestDate.getMonth() + 1, yestDate.getDate(), cfg);
    const tom = computeRawDayInfo(tomDate.getFullYear(), tomDate.getMonth() + 1, tomDate.getDate(), cfg);

    function isFastingDay(cur, prev, next) {
      const ekT = cur.paksha === 'Gaura' ? 11 : 26;
      const dvT = ekT + 1;
      const daT = ekT - 1;
      const prevWasEk = prev.tithiArun === ekT && prev.tithi === ekT;
      if (cur.tithiArun === ekT && cur.tithi === ekT && !prevWasEk) {
        if (next.tithi === dvT && next.tithiArun === dvT) {
          return { fast: true, type: 'Unmilani Mahadvadasi' };
        }
        return { fast: true, type: 'Suddha Ekadasi' };
      }
      if (prev.tithiArun === daT && prev.tithi === ekT && cur.tithi === dvT) {
        return { fast: true, type: 'Vyanjuli Mahadvadasi' };
      }
      if (prev.tithi === daT && cur.tithi === dvT) {
        return { fast: true, type: 'Trisprsa Mahadvadasi' };
      }
      return { fast: false, type: '' };
    }

    const todayFast = isFastingDay(today, yest, tom);
    const yestDate2 = new Date(y, m - 1, d - 2);
    const yest2 = computeRawDayInfo(yestDate2.getFullYear(), yestDate2.getMonth() + 1, yestDate2.getDate(), cfg);
    const yestFast = isFastingDay(yest, yest2, today);
    const tomDate2 = new Date(y, m - 1, d + 2);
    const tom2 = computeRawDayInfo(tomDate2.getFullYear(), tomDate2.getMonth() + 1, tomDate2.getDate(), cfg);
    const tomFast = isFastingDay(tom, today, tom2);

    let ekadasiTitle = '';
    if (todayFast.fast) {
      const ekNames = VR_EKADASI_BY_MASA[today.masa] || VR_EKADASI_BY_MASA[0];
      const baseName = today.paksha === 'Gaura' ? ekNames.Gaura : ekNames.Krsna;
      ekadasiTitle = todayFast.type === 'Suddha Ekadasi' ? `${baseName} Ekadasi` : `${baseName} (${todayFast.type})`;
    }

    let tomEkadasiTitle = '';
    if (tomFast.fast) {
      const ekNames = VR_EKADASI_BY_MASA[tom.masa] || VR_EKADASI_BY_MASA[0];
      const baseName = tom.paksha === 'Gaura' ? ekNames.Gaura : ekNames.Krsna;
      tomEkadasiTitle = tomFast.type === 'Suddha Ekadasi' ? `${baseName} Ekadasi` : `${baseName} (${tomFast.type})`;
    }

    let paranaText = '';
    if (yestFast.fast) {
      const dvTarget = yest.paksha === 'Gaura' ? 12 : 27;
      const dvEndJD = findTithiEndJD(today.jdRise - 0.5, dvTarget, cfg);
      const dvEndMin = today.sun.sunriseMin + (dvEndJD - today.jdRise) * 1440;
      const oneThirdDay = today.sun.sunriseMin + (today.sun.sunsetMin - today.sun.sunriseMin) / 3;
      const paranaStart = today.sun.sunriseMin;
      const paranaEnd = Math.max(paranaStart + 25, Math.min(oneThirdDay, dvEndMin > paranaStart ? dvEndMin : oneThirdDay));
      paranaText = `${formatMinutesHHMM(paranaStart)} to ${formatMinutesHHMM(paranaEnd)}`;
    }

    const events = [];
    if (today.masa !== yest.masa) events.push(`${today.masaName} Masa begins`);
    if (ekadasiTitle) events.push(`Fasting for ${ekadasiTitle}`);

    const recList = window.VAISNAVA_REMINDER_DATA?.recurringEvents || [];
    const activeTithis = [today.tithi];
    if (today.tithi !== yest.tithi) {
      const skipped = (yest.tithi % 30) + 1;
      if (skipped !== today.tithi) activeTithis.push(skipped);
    }
    recList.forEach((ev) => {
      if (ev.title === 'Ganga Sagara Mela') {
        if (today.sunSid >= 270 && yest.sunSid < 270) events.push(ev.title);
        return;
      }
      if (ev.masa === today.masa && activeTithis.includes(ev.tithi)) {
        const fastRule = VR_SPECIAL_FASTS[ev.title] || '';
        events.push(fastRule ? `${ev.title} ${fastRule}` : ev.title);
      }
    });

    let chaturmasyaNote = '';
    if (today.masa === 4) chaturmasyaNote = 'Fast from sak, green leafy vegetables, for one month';
    else if (today.masa === 5) chaturmasyaNote = 'Fast from yogurt for one month';
    else if (today.masa === 6) chaturmasyaNote = 'Fast from milk for one month';
    else if (today.masa === 7) chaturmasyaNote = 'Fast from urad dahl for one month';

    const iso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const displayDate = formatVrDateStr(y, m, d);
    (vrState.customEvents || []).forEach((ce) => {
      const matchesRepeat = (ce.repeat === 'every day')
        || (ce.repeat === 'every month' && ce.date?.slice(8) === iso.slice(8))
        || (ce.repeat === 'every year' && ce.date?.slice(5) === iso.slice(5));
      if (ce.date === iso || matchesRepeat) events.push(ce.title);
    });

    const moon = withMoon ? computeMoonTimes(y, m, d, Number(cfg.lat), Number(cfg.lon), today.tzEff) : null;

    return {
      ...today,
      iso,
      displayDate,
      moon,
      isEkadasiFast: todayFast.fast,
      fastType: todayFast.type,
      ekadasiTitle,
      tomEkadasiTitle,
      paranaText,
      chaturmasyaNote,
      events: [...new Set(events)]
    };
  }

  let vrState = {
    locationConfigured: false,
    activeTab: 'today',
    homeTab: 'today',
    calViewMode: 'month',
    city: { place: 'Mayapur', country: 'IN', lat: 23.4667, lon: 88.3667, tz: 5.5 },
    dstRule: 'none',
    dst: false,
    ayanamsa: 'lahiri',
    eclAyanamsa: true,
    method: 'geocentric',
    mondayFirst: false,
    workWeek: [false, true, true, true, true, true, true],
    dateFormat: 'DD.MM.YY',
    calcYears: 2,
    alertTodo: true,
    alertOnlyUrgent: false,
    alertExpireHrs: 24,
    todoRemindLead: 30,
    alertEvents: true,
    alertFastPrev: true,
    showStartupAlert: true,
    startMinimized: false,
    mutedAlertDate: '',
    autoSync: false,
    lastSync: '',
    clockOffsetMs: 0,
    autoBackupDaily: false,
    lastBackup: '',
    selectedDate: getTodayISO(),
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth() + 1,
    todos: [],
    diary: {},
    customEvents: [],
    customCities: [],
    citySearchQuery: '',
    eventSearchQuery: '',
    eventFilter: 'all',
    showCompletedTodos: true,
    todoFilter: 'all',
    editingTodoId: null,
    upcomingDays: 90
  };

  function loadVrState() {
    try {
      const saved = JSON.parse(localStorage.getItem('scm_vr_state_v1') || 'null');
      if (saved && typeof saved === 'object') {
        vrState.locationConfigured = Boolean(saved.locationConfigured);
        if (saved.city) vrState.city = saved.city;
        vrState.dstRule = saved.dstRule || (saved.dst ? 'manual' : 'none');
        vrState.dst = Boolean(saved.dst);
        vrState.ayanamsa = saved.ayanamsa || 'lahiri';
        vrState.eclAyanamsa = saved.eclAyanamsa !== false;
        vrState.method = saved.method || 'geocentric';
        vrState.mondayFirst = Boolean(saved.mondayFirst);
        if (Array.isArray(saved.workWeek) && saved.workWeek.length === 7) vrState.workWeek = saved.workWeek;
        vrState.dateFormat = saved.dateFormat || 'DD.MM.YY';
        vrState.calcYears = Math.min(5, Math.max(1, parseInt(saved.calcYears || 2, 10)));
        vrState.alertTodo = saved.alertTodo !== false;
        vrState.alertOnlyUrgent = Boolean(saved.alertOnlyUrgent);
        vrState.alertExpireHrs = Number(saved.alertExpireHrs || 24);
        vrState.todoRemindLead = Number(saved.todoRemindLead || 30);
        vrState.alertEvents = saved.alertEvents !== false;
        vrState.alertFastPrev = saved.alertFastPrev !== false;
        vrState.showStartupAlert = saved.showStartupAlert !== false;
        vrState.startMinimized = Boolean(saved.startMinimized);
        vrState.mutedAlertDate = saved.mutedAlertDate || '';
        vrState.autoSync = Boolean(saved.autoSync);
        vrState.lastSync = saved.lastSync || '';
        vrState.clockOffsetMs = Number(saved.clockOffsetMs || 0);
        vrState.autoBackupDaily = Boolean(saved.autoBackupDaily);
        vrState.lastBackup = saved.lastBackup || '';
        vrState.todos = Array.isArray(saved.todos) ? saved.todos : [];
        vrState.diary = (saved.diary && typeof saved.diary === 'object') ? saved.diary : {};
        vrState.customEvents = Array.isArray(saved.customEvents) ? saved.customEvents : [];
        vrState.customCities = Array.isArray(saved.customCities) ? saved.customCities : [];
      } else {
        vrState.todos = [
          { id: 't1', topic: 'Chant 16 Rounds HARE KRISHNA MAHA MANTRA', note: 'Complete morning Japa before breakfast.', date: getTodayISO(), time: '05:30', priority: 'important urgent', repeat: 'every day', done: false },
          { id: 't2', topic: 'Tulasi Arati & Parikrama', note: 'Offer incense, ghee lamp, flowers & water.', date: getTodayISO(), time: '07:00', priority: 'important', repeat: 'every day', done: false },
          { id: 't3', topic: 'Prepare Ekadasi Anukalpa Prasadam', note: 'No grains, beans, mustard or sesame oil.', date: getTodayISO(), time: '11:00', priority: 'usual', repeat: 'none', done: false }
        ];
      }
    } catch (_) {}
  }

  function saveVrState() {
    try {
      const toSave = {
        locationConfigured: vrState.locationConfigured,
        city: vrState.city,
        dstRule: vrState.dstRule,
        dst: vrState.dst,
        ayanamsa: vrState.ayanamsa,
        eclAyanamsa: vrState.eclAyanamsa,
        method: vrState.method,
        mondayFirst: vrState.mondayFirst,
        workWeek: vrState.workWeek,
        dateFormat: vrState.dateFormat,
        calcYears: vrState.calcYears,
        alertTodo: vrState.alertTodo,
        alertOnlyUrgent: vrState.alertOnlyUrgent,
        alertExpireHrs: vrState.alertExpireHrs,
        todoRemindLead: vrState.todoRemindLead,
        alertEvents: vrState.alertEvents,
        alertFastPrev: vrState.alertFastPrev,
        showStartupAlert: vrState.showStartupAlert,
        startMinimized: vrState.startMinimized,
        mutedAlertDate: vrState.mutedAlertDate,
        autoSync: vrState.autoSync,
        lastSync: vrState.lastSync,
        clockOffsetMs: vrState.clockOffsetMs,
        autoBackupDaily: vrState.autoBackupDaily,
        lastBackup: vrState.lastBackup,
        todos: vrState.todos,
        diary: vrState.diary,
        customEvents: vrState.customEvents,
        customCities: vrState.customCities
      };
      localStorage.setItem('scm_vr_state_v1', JSON.stringify(toSave));
    } catch (_) {}
  }

  window.playVrSound = function (name = 'ekadasi') {
    const allowed = ['ekadasi', 'events', 'fasting', 'special', 'todo', 'vaisnava'];
    const key = allowed.includes(name) ? name : 'ekadasi';
    try {
      const audio = new Audio(resolveAudioUrl(`audio/vr/${key}.wav`));
      attachAudioSourceFallback(audio);
      audio.volume = 0.85;
      audio.play().catch(() => {});
      showAppToast(`Playing Vaisnava Reminder sound: ${key}.wav`);
    } catch (_) {}
  };

  function findVrDescription(eventTitle) {
    const descs = window.VAISNAVA_REMINDER_DATA?.descriptions || [];
    if (!descs.length || !eventTitle) return null;
    const clean = eventTitle
      .replace(/^Fasting for\s+/i, '')
      .replace(/\s*\(Fasting till[^)]+\)\s*/gi, '')
      .replace(/\s*\(Fast till[^)]+\)\s*/gi, '')
      .replace(/\s*\(Total fast[^)]+\)\s*/gi, '')
      .replace(/\s*\([^)]*Mahadvadasi[^)]*\)\s*/gi, '')
      .replace(/\s+Ekadasi$/i, '')
      .trim()
      .toLowerCase();
    return descs.find((d) => d.title.toLowerCase() === eventTitle.toLowerCase())
      || descs.find((d) => d.title.toLowerCase() === clean)
      || descs.find((d) => d.title.toLowerCase().includes(clean) && clean.length >= 4)
      || null;
  }

  window.openVrDescription = function (title) {
    const found = findVrDescription(title);
    if (!found) {
      window.openEkadasiShareSheet(title, `Vaishnava Reminder Event: ${title}`, 'ekadasi');
      return;
    }
    const plain = found.body
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .trim();
    openNotebookReader('Vaisnava Reminder • desclist.ini', found.title, 'Source: Vaisnava Reminder\\desclist.ini', plain, '');
    const actionsEl = document.getElementById('reader-modal-actions');
    if (actionsEl) {
      actionsEl.innerHTML = `<button type="button" class="btn btn-primary btn-sm" onclick="openEkadasiShareSheet('${found.title.replace(/'/g, "\\'")}', \`${plain.slice(0, 450).replace(/`/g, '')}\`, 'ekadasi');"><i class="fa-solid fa-share-nodes"></i> Share Event Bio</button>`;
      actionsEl.classList.remove('hidden');
    }
  };

  function getVrConfigObj() {
    return {
      lat: vrState.city.lat,
      lon: vrState.city.lon,
      tz: vrState.city.tz,
      dst: vrState.dst,
      dstRule: vrState.dstRule,
      ayanamsa: vrState.ayanamsa,
      method: vrState.method
    };
  }

  function parseIsoParts(iso) {
    const [y, m, d] = (iso || getTodayISO()).split('-').map((n) => parseInt(n, 10));
    return { y: y || 2026, m: m || 12, d: d || 7 };
  }

  function findNextEkadasiInfo(startIso, maxDays = 40) {
    const cfg = getVrConfigObj();
    const { y, m, d } = parseIsoParts(startIso);
    for (let offset = 0; offset <= maxDays; offset++) {
      const dt = new Date(y, m - 1, d + offset);
      const info = computeFullDayPanchanga(dt.getFullYear(), dt.getMonth() + 1, dt.getDate(), cfg, false);
      if (info.isEkadasiFast) {
        return { offset, info };
      }
    }
    return null;
  }

  function findUpcomingEventsList(daysCount = 90) {
    const cfg = getVrConfigObj();
    const { y, m, d } = parseIsoParts(getTodayISO());
    const out = [];
    for (let offset = 0; offset <= daysCount; offset++) {
      const dt = new Date(y, m - 1, d + offset);
      const info = computeFullDayPanchanga(dt.getFullYear(), dt.getMonth() + 1, dt.getDate(), cfg, false);
      if (info.isEkadasiFast || info.paranaText || info.events.length) {
        out.push({ offset, info });
      }
    }
    return out;
  }

  function renderVrHeaderPlacesAndBanners() {
    const c = vrState.city;
    const tzSign = c.tz >= 0 ? `+${c.tz}` : `${c.tz}`;
    const ayaLabel = vrState.ayanamsa === 'fagan-bradley' ? 'Fagan-Bradley' : 'Lahiri';
    const methLabel = vrState.method === 'topocentric' ? 'Topocentric' : 'Geocentric';
    const line = `Location: ${c.place} (${c.country}) • Lat ${c.lat.toFixed(2)}, Lon ${c.lon.toFixed(2)}, UTC${tzSign}${vrState.dstRule !== 'none' ? ` • DST: ${vrState.dstRule}` : ''} • ${ayaLabel} / ${methLabel}`;
    ['vr-active-place-line', 'home-vr-active-place-line'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = line;
    });

    const next = findNextEkadasiInfo(vrState.selectedDate || getTodayISO(), 35);
    let bannerHtml = '';
    if (next) {
      const { offset, info } = next;
      const dayLabel = offset === 0 ? 'TODAY' : offset === 1 ? 'TOMORROW' : `in ${offset} days (${info.displayDate})`;
      bannerHtml = `
        <span><i class="fa-solid fa-moon text-amber"></i> <strong>Next Ekadasi (${dayLabel}):</strong> ${info.ekadasiTitle} &bull; ${info.masaName} Masa</span>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" onclick="setVrSelectedDate('${info.iso}');">${offset === 0 ? 'Viewing Today' : 'Jump to Date'}</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="openVrDescription('${info.ekadasiTitle.replace(/'/g, "\\'")}');"><i class="fa-solid fa-book-open"></i> Katha &amp; Details</button>
        </div>`;
    }
    ['home-vr-next-banner', 'ek-vr-next-banner'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = bannerHtml;
    });
    const evTotal = (window.VAISNAVA_REMINDER_DATA?.descriptions || []).length;
    if (evTotal) {
      document.querySelectorAll('.vr-ev-count').forEach((el) => {
        el.textContent = `(${evTotal})`;
      });
    }
  }

  // --- AUTO GPS LOCATION CAPTURE & FIRST-TIME SETUP MODAL ---
  function haversineKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findNearestCityFromList(lat, lon) {
    const cities = window.VAISNAVA_REMINDER_DATA?.cities || [];
    let bestIdx = -1;
    let bestKm = Infinity;
    for (let i = 0; i < cities.length; i++) {
      const km = haversineKm(lat, lon, cities[i][2], cities[i][3]);
      if (km < bestKm) {
        bestKm = km;
        bestIdx = i;
      }
    }
    return bestIdx >= 0 ? { idx: bestIdx, city: cities[bestIdx], km: bestKm } : null;
  }

  window.autoDetectVrLocation = function (source = 'inline') {
    const statusEl = document.getElementById('vr-gps-status-text');
    if (!('geolocation' in navigator)) {
      if (statusEl) statusEl.textContent = 'Browser Geolocation unavailable — please search from 4,044 cities below.';
      showAppToast('GPS not supported in this browser; please select city manually.');
      return;
    }
    if (statusEl) statusEl.textContent = 'Detecting your GPS coordinates & nearest city...';
    showAppToast('Capturing location automatically...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));
        const browserTz = Math.round((-new Date().getTimezoneOffset() / 60) * 4) / 4;
        const nearest = findNearestCityFromList(lat, lon);
        let chosen;
        if (nearest && nearest.km <= 85) {
          const arr = nearest.city;
          chosen = { place: arr[0], country: arr[1], lat: arr[2], lon: arr[3], tz: arr[4] };
        } else if (nearest) {
          chosen = { place: `My GPS (${nearest.city[0]} Area)`, country: nearest.city[1], lat, lon, tz: browserTz };
          if (!vrState.customCities.some((x) => x.place === chosen.place)) {
            vrState.customCities.unshift(chosen);
          }
        } else {
          chosen = { place: 'My GPS Location', country: 'LOC', lat, lon, tz: browserTz };
        }
        vrState.city = chosen;
        vrState.locationConfigured = true;
        saveVrState();
        renderAllVrViews();
        const msg = nearest
          ? `GPS captured! Set to ${chosen.place} (${chosen.country}) • ${Math.round(nearest.km)} km to ${nearest.city[0]}`
          : `GPS captured! ${lat}, ${lon} (UTC${browserTz >= 0 ? '+' : ''}${browserTz})`;
        if (statusEl) statusEl.textContent = msg;
        if (source === 'modal') renderVrModalCityResults(document.getElementById('vr-modal-city-search')?.value || '');
        showAppToast(msg);
      },
      (err) => {
        const reason = err?.code === 1
          ? 'Location permission denied. Choose your city below or enable GPS.'
          : 'Unable to acquire GPS signal right now. Pick from 4,044 cities below.';
        if (statusEl) statusEl.textContent = reason;
        showAppToast(reason);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  window.openVrLocationSetupModal = function (isFirstOpen = false) {
    const modal = document.getElementById('vr-location-setup-modal');
    if (!modal) return;
    const statusEl = document.getElementById('vr-gps-status-text');
    if (statusEl) {
      const tzSign = vrState.city.tz >= 0 ? '+' : '';
      statusEl.textContent = `Active: ${vrState.city.place} (${vrState.city.country}) • Lat ${vrState.city.lat.toFixed(2)}, Lon ${vrState.city.lon.toFixed(2)}, UTC${tzSign}${vrState.city.tz}`;
    }
    const quickEl = document.getElementById('vr-quick-city-chips');
    if (quickEl) {
      const picks = [
        ['Mayapur', 'IN', 'Mayapur (IN)'],
        ['Vrindavan', 'IN', 'Vrindavan (IN)'],
        ['Puri', 'IN', 'Puri (IN)'],
        ['Madras', 'IN', 'Chennai / Madras (IN)'],
        ['Tirupati', 'IN', 'Tirupati (IN)'],
        ['Bombay', 'IN', 'Mumbai / Bombay (IN)'],
        ['Bangalore', 'IN', 'Bengaluru (IN)'],
        ['London', 'GB', 'London (UK/GB)'],
        ['New York NY', 'US', 'New York (US)']
      ];
      const cities = window.VAISNAVA_REMINDER_DATA?.cities || [];
      quickEl.innerHTML = picks.map(([p, ctry, label]) => {
        const idx = cities.findIndex((x) => x[0].toLowerCase() === p.toLowerCase() && (!ctry || x[1].toUpperCase() === ctry));
        if (idx < 0) return '';
        const isSel = vrState.city.place.toLowerCase() === cities[idx][0].toLowerCase();
        return `<button type="button" class="filter-chip ${isSel ? 'active' : ''}" onclick="selectVrCity(${idx}, false, true);">${label}</button>`;
      }).join('');
    }
    renderVrModalCityResults('');
    modal.dataset.firstOpen = isFirstOpen ? '1' : '0';
    modal.classList.remove('hidden');
  };

  window.renderVrModalCityResults = function (query = '') {
    const resEl = document.getElementById('vr-modal-city-results');
    if (!resEl) return;
    resEl.innerHTML = buildCitySearchRowsHtml(query, true);
  };

  window.confirmVrLocationSetup = function () {
    vrState.locationConfigured = true;
    saveVrState();
    document.getElementById('vr-location-setup-modal')?.classList.add('hidden');
    renderAllVrViews();
    showAppToast(`Vaisnava Reminder location confirmed: ${vrState.city.place} (${vrState.city.country})`);
    maybeShowStartupAlert();
  };

  window.closeVrLocationSetupModal = function (markConfigured = true) {
    if (markConfigured) {
      vrState.locationConfigured = true;
      saveVrState();
    }
    document.getElementById('vr-location-setup-modal')?.classList.add('hidden');
  };

  // --- STARTUP ALERT & BROWSER NOTIFICATIONS ---
  window.openVrStartupAlertModal = function (manualOpen = false) {
    const modal = document.getElementById('vr-startup-alert-modal');
    const listEl = document.getElementById('vr-startup-alert-list');
    const subEl = document.getElementById('vr-alert-modal-sub');
    if (!modal || !listEl) return;
    const todayIso = getTodayISO();
    const { y, m, d } = parseIsoParts(todayIso);
    const info = computeFullDayPanchanga(y, m, d, getVrConfigObj(), true);
    const alerts = [];
    if (info.isEkadasiFast) alerts.push({ kind: 'ekadasi', text: `Today is Fasting for ${info.ekadasiTitle}!`, sound: 'ekadasi' });
    if (info.paranaText) alerts.push({ kind: 'parana', text: `Break fast today from ${info.paranaText} (${vrState.city.place}).`, sound: 'fasting' });
    if (vrState.alertFastPrev && info.tomEkadasiTitle) alerts.push({ kind: 'tomorrow', text: `Tomorrow is Fasting for ${info.tomEkadasiTitle}.`, sound: 'fasting' });
    if (vrState.alertEvents && info.events.length) {
      info.events.forEach((ev) => {
        if (!ev.startsWith('Fasting for')) alerts.push({ kind: 'catur', text: `Today's Vaishnava Event: ${ev}`, sound: 'events' });
      });
    }
    if (vrState.alertTodo) {
      const todos = vrState.todos.filter((t) => !t.done && (!vrState.alertOnlyUrgent || t.priority.includes('urgent')) && (t.date === todayIso || t.repeat === 'every day'));
      todos.forEach((t) => alerts.push({ kind: 'tomorrow', text: `To-Do Alert (${t.time || 'Today'} • ${t.priority}): ${t.topic}`, sound: 'todo' }));
    }
    if (!alerts.length && !manualOpen) return;
    if (subEl) subEl.textContent = `${info.displayDate} (${info.weekday}) • ${vrState.city.place} (${vrState.city.country}) • ${info.masaName} Masa, ${info.paksha} ${info.tithiName}`;
    listEl.innerHTML = alerts.length
      ? alerts.map((a) => `
        <div class="vr-alert-banner vr-alert-${a.kind}">
          <span><i class="fa-solid fa-bell"></i> <strong>${a.text}</strong></span>
          <button type="button" class="btn btn-outline btn-sm" onclick="playVrSound('${a.sound}');"><i class="fa-solid fa-volume-high"></i></button>
        </div>`).join('')
      : '<p style="font-size:0.86rem;color:var(--text-muted);padding:0.5rem;">No urgent Ekadasi or To-Do alerts for today. Next Ekadasi is highlighted on Home!</p>';
    modal.classList.remove('hidden');
  };

  window.closeVrStartupAlertModal = function () {
    document.getElementById('vr-startup-alert-modal')?.classList.add('hidden');
  };

  window.dismissVrAlertForToday = function () {
    vrState.mutedAlertDate = getTodayISO();
    saveVrState();
    closeVrStartupAlertModal();
    showAppToast('Muted startup alert popup for today.');
  };

  function maybeShowStartupAlert() {
    if (!vrState.locationConfigured || !vrState.showStartupAlert) return;
    const todayIso = getTodayISO();
    if (vrState.mutedAlertDate === todayIso) return;
    const { y, m, d } = parseIsoParts(todayIso);
    const info = computeFullDayPanchanga(y, m, d, getVrConfigObj(), false);
    if (info.isEkadasiFast || info.paranaText || (vrState.alertFastPrev && info.tomEkadasiTitle)) {
      window.openVrStartupAlertModal(false);
    }
  }

  window.requestVrBrowserNotify = function () {
    if (!('Notification' in window)) {
      showAppToast('Browser notifications not supported in this context.');
      return;
    }
    Notification.requestPermission().then((perm) => {
      if (perm === 'granted') {
        const next = findNextEkadasiInfo(getTodayISO(), 30);
        new Notification('SRI CHAITANYA MAHAPRABHU • Vaisnava Reminder', {
          body: next ? `Next Ekadasi: ${next.info.ekadasiTitle} on ${next.info.displayDate} (${vrState.city.place})` : 'Ekadasi & Vaishnava Reminder Alerts Enabled!',
          icon: 'icons/icon-192.png'
        });
        showAppToast('Browser Ekadasi notifications enabled!');
      } else {
        showAppToast('Notification permission not granted.');
      }
    });
  };

  // --- TAB SWITCHING & UNIFIED RENDERING ---
  window.switchHomeVrTab = function (tab, btn) {
    vrState.homeTab = tab || 'today';
    document.querySelectorAll('.vr-home-subtab').forEach((b) => b.classList.remove('active'));
    const targetBtn = btn || document.querySelector(`.vr-home-subtab[data-vr-tab="${vrState.homeTab}"]`);
    targetBtn?.classList.add('active');
    renderHomeVrTab();
  };

  window.switchVrTab = function (tab, btn) {
    vrState.activeTab = tab || 'today';
    document.querySelectorAll('#vaisnava-reminder-panel .vr-tab-panel').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`vr-tab-${vrState.activeTab}`)?.classList.remove('hidden');
    document.querySelectorAll('.vr-subtab').forEach((b) => b.classList.remove('active'));
    const targetBtn = btn || document.querySelector(`.vr-subtab[data-vr-tab="${vrState.activeTab}"]`);
    targetBtn?.classList.add('active');
    renderEkadasiActiveVrTab();
  };

  window.openVrSubpage = function (tab, chipBtn) {
    if (chipBtn) {
      const bar = chipBtn.closest('.section-subpages-bar');
      bar?.querySelectorAll('.subpage-jump-chip').forEach((c) => c.classList.remove('active'));
      chipBtn.classList.add('active');
    }
    window.switchVrTab(tab);
    document.getElementById('vaisnava-reminder-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function renderVrTabInto(container, tab, scope) {
    if (!container) return;
    if (tab === 'today') {
      container.innerHTML = buildVrTodayHtml();
      updateVrClockHands();
    }
    else if (tab === 'upcoming') container.innerHTML = buildVrUpcomingHtml();
    else if (tab === 'calendar') container.innerHTML = buildVrCalendarHtml();
    else if (tab === 'todo') container.innerHTML = buildVrTodoHtml();
    else if (tab === 'events') container.innerHTML = buildVrEventsHtml();
    else if (tab === 'diary') container.innerHTML = buildVrDiaryHtml();
    else if (tab === 'options') {
      container.innerHTML = buildVrOptionsHtml(scope);
    }
  }

  function renderHomeVrTab() {
    const el = document.getElementById('home-vr-tab-content');
    renderVrTabInto(el, vrState.homeTab, 'home');
  }

  function renderEkadasiActiveVrTab() {
    const el = document.getElementById(`vr-tab-${vrState.activeTab}`);
    renderVrTabInto(el, vrState.activeTab, 'ek');
  }

  function renderAllVrViews() {
    renderVrHeaderPlacesAndBanners();
    renderHomeVrTab();
    renderEkadasiActiveVrTab();
  }

  window.stepVrTodayDate = function (deltaDays) {
    const { y, m, d } = parseIsoParts(vrState.selectedDate);
    const dt = new Date(y, m - 1, d + deltaDays);
    vrState.selectedDate = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    vrState.calYear = dt.getFullYear();
    vrState.calMonth = dt.getMonth() + 1;
    renderAllVrViews();
  };

  window.setVrSelectedDate = function (iso) {
    if (!iso) return;
    vrState.selectedDate = iso;
    const parts = parseIsoParts(iso);
    vrState.calYear = parts.y;
    vrState.calMonth = parts.m;
    renderAllVrViews();
  };

  // --- VAISNAVA REMINDER CLASSIC DESKTOP HELPERS (ZODIAC, MOON DISC, CLOCK, MINI CAL) ---
  const VR_ZODIAC_SIGNS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  function formatZodiacCoord(sidDeg) {
    const norm = ((Number(sidDeg) || 0) % 360 + 360) % 360;
    const signIdx = Math.floor(norm / 30) % 12;
    const rem = norm % 30;
    const deg = Math.floor(rem);
    const min = Math.floor((rem - deg) * 60);
    return `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}' <span class="vr-zodiac-sym" title="Sign #${signIdx + 1}">${VR_ZODIAC_SIGNS[signIdx]}</span>`;
  }

  function buildMoonPhaseSvg(illum, sunSid, moonSid) {
    const pct = Math.max(0, Math.min(100, Number(illum) || 0));
    const el = (((Number(moonSid) || 0) - (Number(sunSid) || 0)) % 360 + 360) % 360;
    const waxing = el <= 180;
    if (pct <= 4) {
      return '<svg width="26" height="26" viewBox="0 0 28 28" aria-label="Amavasya (New Moon)"><circle cx="14" cy="14" r="11" fill="#0f172a" stroke="#334155" stroke-width="1.5"/></svg>';
    }
    if (pct >= 96) {
      return '<svg width="26" height="26" viewBox="0 0 28 28" aria-label="Purnima (Full Moon)"><circle cx="14" cy="14" r="11" fill="#fef9c3" stroke="#d97706" stroke-width="1.5"/></svg>';
    }
    const r = 11;
    const k = Math.abs(pct / 50 - 1);
    const rx = Math.max(0.4, r * k).toFixed(2);
    const sweepOuter = waxing ? 1 : 0;
    const sweepInner = pct >= 50 ? (waxing ? 1 : 0) : (waxing ? 0 : 1);
    const litPath = `M 14 3 A ${r} ${r} 0 0 ${sweepOuter} 14 25 A ${rx} ${r} 0 0 ${sweepInner} 14 3 Z`;
    return `<svg width="26" height="26" viewBox="0 0 28 28" aria-label="Moon illumination ${pct}%"><circle cx="14" cy="14" r="${r}" fill="#0f172a" stroke="#334155" stroke-width="1.4"/><path d="${litPath}" fill="#fef08a"/></svg>`;
  }

  function buildVrMiniCalendarHtml(calY, calM, selectedIso, todayIso, cfg) {
    const firstDow = new Date(calY, calM - 1, 1).getDay();
    const leadBlanks = vrState.mondayFirst ? ((firstDow + 6) % 7) : firstDow;
    const startDt = new Date(calY, calM - 1, 1 - leadBlanks);
    const dowLabels = vrState.mondayFirst
      ? [['Mo', ''], ['Tu', ''], ['We', ''], ['Th', ''], ['Fr', ''], ['Sa', 'sat'], ['Su', 'sun']]
      : [['Su', 'sun'], ['Mo', ''], ['Tu', ''], ['We', ''], ['Th', ''], ['Fr', ''], ['Sa', 'sat']];
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const dt = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate() + i);
      const cy = dt.getFullYear();
      const cm = dt.getMonth() + 1;
      const cd = dt.getDate();
      const cDow = dt.getDay();
      const iso = `${cy}-${String(cm).padStart(2, '0')}-${String(cd).padStart(2, '0')}`;
      const isCurMonth = cy === calY && cm === calM;
      const di = computeFullDayPanchanga(cy, cm, cd, cfg, false);
      const hasEv = di.isEkadasiFast || di.events.length > 0;
      const wkCls = cDow === 6 ? 'sat' : (cDow === 0 ? 'sun' : '');
      cells.push(`
        <button type="button" class="vr-mini-cell ${wkCls} ${isCurMonth ? '' : 'other-month'} ${hasEv ? 'has-event' : ''} ${iso === todayIso ? 'today' : ''} ${iso === selectedIso ? 'selected' : ''}" onclick="setVrSelectedDate('${iso}');" title="${di.displayDate}${hasEv ? ' • ' + (di.ekadasiTitle || di.events[0]) : ''}">
          ${cd}
        </button>`);
    }
    return `
      <div class="vr-mini-cal-wrap">
        <div class="vr-mini-cal-head">
          <button type="button" class="vr-mini-nav-btn" onclick="stepVrCalMonth(-1);" title="Previous Month">&lsaquo;</button>
          <span class="vr-mini-cal-title">${VR_MONTH_NAMES[calM - 1]} ${calY}</span>
          <button type="button" class="vr-mini-nav-btn" onclick="stepVrCalMonth(1);" title="Next Month">&rsaquo;</button>
        </div>
        <div class="vr-mini-cal-card">
          <div class="vr-mini-grid">
            ${dowLabels.map(([lbl, cls]) => `<div class="vr-mini-dow ${cls}">${lbl}</div>`).join('')}
            ${cells.join('')}
          </div>
        </div>
      </div>`;
  }

  let vrClockTimerId = null;
  function updateVrClockHands() {
    const now = new Date(Date.now() + (Number(vrState.clockOffsetMs) || 0));
    const secDeg = now.getSeconds() * 6;
    const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
    const hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
    document.querySelectorAll('.vr-clock-hr').forEach((el) => el.setAttribute('transform', `rotate(${hrDeg} 32 32)`));
    document.querySelectorAll('.vr-clock-min').forEach((el) => el.setAttribute('transform', `rotate(${minDeg} 32 32)`));
    document.querySelectorAll('.vr-clock-sec').forEach((el) => el.setAttribute('transform', `rotate(${secDeg} 32 32)`));
  }

  function initVrAnalogClock() {
    updateVrClockHands();
    if (!vrClockTimerId) {
      vrClockTimerId = setInterval(updateVrClockHands, 1000);
    }
  }

  function buildAnalogClockSvg() {
    const ticks = [];
    for (let i = 0; i < 12; i++) {
      const ang = (i * 30 * Math.PI) / 180;
      const r1 = i % 3 === 0 ? 22 : 24;
      const r2 = 27.5;
      const x1 = (32 + r1 * Math.sin(ang)).toFixed(1);
      const y1 = (32 - r1 * Math.cos(ang)).toFixed(1);
      const x2 = (32 + r2 * Math.sin(ang)).toFixed(1);
      const y2 = (32 - r2 * Math.cos(ang)).toFixed(1);
      ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111827" stroke-width="${i % 3 === 0 ? '2.2' : '1.4'}"/>`);
    }
    return `
      <svg class="vr-analog-clock-svg" viewBox="0 0 64 64" aria-label="Live Clock">
        ${ticks.join('')}
        <line class="vr-clock-hr" x1="32" y1="32" x2="32" y2="16" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>
        <line class="vr-clock-min" x1="32" y1="32" x2="32" y2="10" stroke="#111827" stroke-width="1.9" stroke-linecap="round"/>
        <line class="vr-clock-sec" x1="32" y1="36" x2="32" y2="8" stroke="#1d4ed8" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="2.2" fill="#1d4ed8"/>
      </svg>`;
  }

  // --- BUILDERS (SHARED ZERO-DUPLICATION HTML GENERATORS) ---
  function buildVrTodayHtml() {
    const { y, m, d } = parseIsoParts(vrState.selectedDate);
    const cfg = getVrConfigObj();
    const todayIso = getTodayISO();
    const info = computeFullDayPanchanga(y, m, d, cfg, true);
    const todosForDay = (vrState.todos || []).filter((t) => t.date === info.iso || t.repeat === 'every day');

    const alerts = [];
    if (info.isEkadasiFast) {
      alerts.push({ kind: 'ekadasi', text: `Today is Fasting for ${info.ekadasiTitle}! Avoid grains, beans & pulses.`, sound: 'ekadasi' });
    }
    if (info.paranaText) {
      alerts.push({ kind: 'parana', text: `Break fast (Parana) today from ${info.paranaText} (${vrState.city.place}).`, sound: 'fasting' });
    }
    if (vrState.alertFastPrev && info.tomEkadasiTitle) {
      alerts.push({ kind: 'tomorrow', text: `Tomorrow is Fasting for ${info.tomEkadasiTitle}. Prepare non-grain Ekadasi Prasadam!`, sound: 'fasting' });
    }
    if (info.chaturmasyaNote) {
      alerts.push({ kind: 'catur', text: `Caturmasya (${info.masaName} Masa): ${info.chaturmasyaNote}.`, sound: 'special' });
    }

    // Build next 45 days upcoming event rows for ruled left notebook (exact DD.MM layout)
    const ruledRows = [];
    for (let off = 1; off <= 45 && ruledRows.length < 6; off++) {
      const dt = new Date(y, m - 1, d + off);
      const di = computeFullDayPanchanga(dt.getFullYear(), dt.getMonth() + 1, dt.getDate(), cfg, false);
      const ddmm = `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}`;
      if (di.isEkadasiFast && di.ekadasiTitle) {
        ruledRows.push({ iso: di.iso, ddmm, label: di.ekadasiTitle, isEk: true, raw: di.ekadasiTitle });
      }
      di.events.forEach((ev) => {
        if (ruledRows.length < 6 && !ev.startsWith('Fasting for') && !ev.startsWith('Break fast')) {
          ruledRows.push({ iso: di.iso, ddmm, label: ev, isEk: false, raw: ev });
        }
      });
    }
    while (ruledRows.length < 6) {
      ruledRows.push(null);
    }

    const pakshaShort = (info.paksha || '').replace(/\s*Paksha/i, '').trim();
    const masaHeading = `${info.tithiName} (${pakshaShort}) of ${info.masaName} Masa`;

    return `
      <div class="vr-classic-shell">
        <div class="vr-classic-bar">
          <div class="vr-classic-brand">
            <img src="icons/iskcon-chennai-icon.png" alt="Vaisnava Reminder" class="inline-mini-icon">
            <span>Vaisnava Reminder &bull; ${vrState.city.place} (${vrState.city.country})</span>
          </div>
          <div class="vr-date-nav">
            <button type="button" class="btn btn-outline btn-sm" onclick="stepVrTodayDate(-1);"><i class="fa-solid fa-chevron-left"></i> Prev</button>
            <input type="date" class="vr-date-input" value="${info.iso}" onchange="setVrSelectedDate(this.value);" aria-label="Choose date">
            <button type="button" class="btn btn-outline btn-sm" onclick="setVrSelectedDate('${todayIso}');">Today</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="stepVrTodayDate(1);">Next <i class="fa-solid fa-chevron-right"></i></button>
            <button type="button" class="btn btn-primary btn-sm" onclick="shareVrToday();"><i class="fa-solid fa-share-nodes"></i> Share</button>
          </div>
        </div>

        ${alerts.length ? `
          <div class="vr-alerts-stack">
            ${alerts.map((a) => `
              <div class="vr-alert-banner vr-alert-${a.kind}">
                <span><i class="fa-solid fa-bell"></i> <strong>${a.text}</strong></span>
                <button type="button" class="btn btn-outline btn-sm" onclick="playVrSound('${a.sound}');"><i class="fa-solid fa-volume-high"></i> Alert</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="vr-classic-topgrid">
          <div class="vr-left-col">
            <div class="vr-left-cal-stage">
              <img src="images/vr-nitai-dancing.jpg" class="vr-dancing-sprite" alt="Lord Nityananda Prabhu Dancing">
              ${buildVrMiniCalendarHtml(vrState.calYear || y, vrState.calMonth || m, info.iso, todayIso, cfg)}
              <img src="images/vr-gaura-dancing.jpg" class="vr-dancing-sprite" alt="Sri Chaitanya Mahaprabhu Dancing">
            </div>

            <div class="vr-ruled-upcoming" aria-label="Upcoming Vaishnava Festivals">
              ${ruledRows.map((row) => row ? `
                <button type="button" class="vr-ruled-row ${row.isEk ? 'is-ek' : ''}" onclick="setVrSelectedDate('${row.iso}');" title="Jump to ${row.ddmm} • ${row.label}">
                  <span class="vr-ruled-date">${row.ddmm}</span>
                  <span class="vr-ruled-title">${row.label}</span>
                </button>` : '<div class="vr-ruled-row is-empty"><span>&nbsp;</span><span>&nbsp;</span></div>').join('')}
            </div>
          </div>

          <div class="vr-right-col">
            <div class="vr-top-banners-row">
              <div class="vr-big-date-box">${d}</div>
              <div class="vr-bevel-stack">
                <div class="vr-bevel-banner">${info.weekday}</div>
                <div class="vr-bevel-banner">${VR_MONTH_NAMES[m - 1]}</div>
              </div>
              <div class="vr-analog-clock-box">${buildAnalogClockSvg()}</div>
            </div>

            <div class="vr-main-event-box">
              <div class="vr-main-masa-bar">
                <span>${masaHeading}</span>
                <span class="vr-main-masa-gaurabda">Gaurabda ${info.gaurabda}</span>
              </div>

              <div class="vr-main-top-half">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <strong style="font-size:0.78rem;opacity:0.8;">Today's Vaishnava Events (${info.events.length})</strong>
                  <button type="button" class="btn btn-outline btn-sm" style="padding:0.15rem 0.45rem;font-size:0.72rem;" onclick="playVrSound('events');"><i class="fa-solid fa-volume-high"></i></button>
                </div>
                ${info.events.length ? `
                  <div class="vr-events-mini-list">
                    ${info.events.map((ev) => {
                      const hasDesc = Boolean(findVrDescription(ev));
                      return `
                        <div class="vr-event-chip-row">
                          <span>${ev}</span>
                          <div style="display:flex;gap:0.3rem;">
                            ${hasDesc ? `<button type="button" class="btn btn-primary btn-sm" style="padding:0.15rem 0.5rem;font-size:0.72rem;" onclick="openVrDescription('${ev.replace(/'/g, "\\'")}');">Details</button>` : ''}
                            <button type="button" class="btn btn-outline btn-sm" style="padding:0.15rem 0.4rem;font-size:0.72rem;" onclick="openEkadasiShareSheet('${ev.replace(/'/g, "\\'")}', '${info.displayDate} (${vrState.city.place}): ${ev}', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i></button>
                          </div>
                        </div>`;
                    }).join('')}
                  </div>` : '<p style="font-size:0.8rem;opacity:0.72;margin:0.2rem 0;">Chant Hare Krishna Maha Mantra &amp; remember Gauranga Mahaprabhu today.</p>'}
              </div>

              <div class="vr-main-bottom-half">
                <strong style="font-size:0.78rem;opacity:0.8;"><i class="fa-solid fa-list-check text-amber"></i> Today's To-Do (${todosForDay.length})</strong>
                ${todosForDay.length ? `
                  <div class="vr-events-mini-list">
                    ${todosForDay.map((t) => `
                      <label class="vr-todo-mini">
                        <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleVrTodoDone('${t.id}');">
                        <span style="${t.done ? 'text-decoration:line-through;opacity:0.6;' : ''}"><strong>${t.topic}</strong> <small>(${t.time || 'Anytime'} &bull; ${t.priority})</small></span>
                      </label>
                    `).join('')}
                  </div>` : '<p style="font-size:0.78rem;opacity:0.7;margin:0.15rem 0;">No To-Do items due today. Open the To Do tab below to add one.</p>'}
              </div>
            </div>

            <div class="vr-astro-footer">
              <div class="vr-astro-col">
                <div class="vr-astro-row"><span class="vr-astro-lbl">Sun:</span><strong>${formatZodiacCoord(info.sunSid)}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-sub">rise</span><strong>${formatMinutesHHMM(info.sun.sunriseMin)}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-sub">set</span><strong>${formatMinutesHHMM(info.sun.sunsetMin)}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-lbl">Arunodaya:</span><strong>${formatMinutesHHMM(info.sun.arunodayaMin)}</strong></div>
              </div>
              <div class="vr-astro-col">
                <div class="vr-astro-row"><span class="vr-astro-lbl">Moon:</span><strong>${formatZodiacCoord(info.moonSid)}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-sub">rise</span><strong>${info.moon?.riseStr || '--:--'}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-sub">set</span><strong>${info.moon?.setStr || '--:--'}</strong></div>
                <div class="vr-astro-row"><span class="vr-astro-lbl">Moon_phase:</span><span class="vr-moon-phase-wrap">${buildMoonPhaseSvg(info.illum, info.sunSid, info.moonSid)}<small>(${info.illum}%)</small></span></div>
              </div>
              <div class="vr-vtnyk-col">
                <div><span class="vr-astro-lbl">V:</span> ${info.vara}</div>
                <div><span class="vr-astro-lbl">T:</span> ${info.tithiName}</div>
                <div><span class="vr-astro-lbl">N:</span> ${info.nakshatra}</div>
                <div><span class="vr-astro-lbl">Y:</span> ${info.yoga}</div>
                <div><span class="vr-astro-lbl">K:</span> ${info.karana}</div>
              </div>
            </div>
          </div>
        </div>

        ${vrState.eclAyanamsa ? `
          <div class="vr-ecliptic-box">
            <strong>${tr('Ecliptics')} (${vrState.ayanamsa === 'fagan-bradley' ? 'Fagan-Bradley' : 'Lahiri'} Ayanamsa ${info.ayaVal.toFixed(2)}° • ${vrState.method}):</strong>
            ${tr('Sidereal Sun')} <strong>${info.sunSid.toFixed(2)}°</strong> (${tr('Tropical')} ${info.sunTrop.toFixed(2)}°) &bull;
            ${tr('Sidereal Moon')} <strong>${info.moonSid.toFixed(2)}°</strong> (${tr('Tropical')} ${info.moonTrop.toFixed(2)}°)
          </div>
        ` : ''}
      </div>
    `;
  }

  // --- UPCOMING EKADASIS & FESTIVALS TAB ---
  window.setVrUpcomingDays = function (days) {
    vrState.upcomingDays = Number(days || 90);
    renderAllVrViews();
  };

  function buildVrUpcomingHtml() {
    const items = findUpcomingEventsList(vrState.upcomingDays);
    return `
      <div class="vr-cal-toolbar">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${vrState.upcomingDays === 30 ? 'active' : ''}" onclick="setVrUpcomingDays(30);">Next 30 Days</button>
          <button type="button" class="filter-chip ${vrState.upcomingDays === 90 ? 'active' : ''}" onclick="setVrUpcomingDays(90);">Next 90 Days</button>
          <button type="button" class="filter-chip ${vrState.upcomingDays === 180 ? 'active' : ''}" onclick="setVrUpcomingDays(180);">6 Months</button>
          <button type="button" class="filter-chip ${vrState.upcomingDays === 365 ? 'active' : ''}" onclick="setVrUpcomingDays(365);">Full 1 Year</button>
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="openVrExportModal();"><i class="fa-solid fa-file-export"></i> Export Schedule (.ICS/.TXT)</button>
      </div>
      <div class="vr-events-list" style="max-height:480px;">
        ${items.map(({ offset, info }) => `
          <div class="vr-event-card" style="${info.isEkadasiFast ? 'border-left:4px solid #dc2626;' : info.paranaText ? 'border-left:4px solid #16a34a;' : ''}">
            <div style="flex:1;">
              <span class="ekadasi-month">${info.displayDate} (${info.weekday.slice(0, 3)}) &bull; ${offset === 0 ? 'TODAY' : `in ${offset}d`} &bull; ${info.masaName} Masa</span>
              <h5 style="margin-top:0.25rem;">${info.ekadasiTitle ? `Fasting for ${info.ekadasiTitle}` : (info.events[0] || `${info.paksha} ${info.tithiName}`)}</h5>
              <p>${info.paranaText ? `<strong>Break fast (Parana):</strong> ${info.paranaText} &bull; ` : ''}${info.events.join(' • ')}</p>
            </div>
            <div class="resource-btn-row">
              <button type="button" class="btn btn-outline btn-sm" onclick="setVrSelectedDate('${info.iso}');switchHomeVrTab('today');switchVrTab('today');">View</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${info.displayDate}: ${(info.ekadasiTitle || info.events[0] || 'Vaishnava Day').replace(/'/g, "\\'")}', '${info.events.join(' | ').replace(/'/g, "\\'")}', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i></button>
            </div>
          </div>`).join('')}
      </div>`;
  }

  // --- CALENDAR TAB (WEEK / MONTH / YEAR + WORK WEEK + EXPORT) ---
  window.setVrCalViewMode = function (mode) {
    vrState.calViewMode = mode || 'month';
    renderAllVrViews();
  };

  window.stepVrCalMonth = function (delta) {
    if (vrState.calViewMode === 'year') {
      vrState.calYear += delta;
      renderAllVrViews();
      return;
    }
    let m = vrState.calMonth + delta;
    let y = vrState.calYear;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    vrState.calMonth = m;
    vrState.calYear = y;
    renderAllVrViews();
  };

  window.selectVrCalDay = function (iso) {
    vrState.selectedDate = iso;
    renderAllVrViews();
  };

  function buildVrCalendarHtml() {
    const y = vrState.calYear;
    const m = vrState.calMonth;
    const cfg = getVrConfigObj();
    const todayIso = getTodayISO();
    const daysInMonth = new Date(y, m, 0).getDate();
    const firstDow = new Date(y, m - 1, 1).getDay();
    const leadBlanks = vrState.mondayFirst ? ((firstDow + 6) % 7) : firstDow;
    const headers = vrState.mondayFirst ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const headerDow = vrState.mondayFirst ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];

    const monthDays = [];
    for (let d = 1; d <= daysInMonth; d++) {
      monthDays.push(computeFullDayPanchanga(y, m, d, cfg, false));
    }

    const selParts = parseIsoParts(vrState.selectedDate);
    const selInfo = (selParts.y === y && selParts.m === m && monthDays[selParts.d - 1])
      ? monthDays[selParts.d - 1]
      : computeFullDayPanchanga(selParts.y, selParts.m, selParts.d, cfg, true);

    let mainCalHtml = '';
    if (vrState.calViewMode === 'year') {
      const monthCards = [];
      for (let mo = 1; mo <= 12; mo++) {
        const mdays = new Date(y, mo, 0).getDate();
        const highlights = [];
        for (let dd = 1; dd <= mdays; dd++) {
          const di = computeFullDayPanchanga(y, mo, dd, cfg, false);
          if (di.isEkadasiFast || di.events.some((e) => VR_SPECIAL_FASTS[e.replace(/\s*\(Fasting.*/, '')])) {
            highlights.push(`<div style="cursor:pointer;" onclick="vrState.calYear=${y};vrState.calMonth=${mo};vrState.calViewMode='month';selectVrCalDay('${di.iso}');"><strong>${dd}</strong>: ${di.ekadasiTitle || di.events[0]}</div>`);
          }
        }
        monthCards.push(`
          <div class="vr-year-card">
            <h5><span>${VR_MONTH_NAMES[mo - 1]} ${y}</span><button type="button" class="btn btn-outline btn-sm" style="padding:0.12rem 0.45rem;font-size:0.68rem;" onclick="vrState.calMonth=${mo};setVrCalViewMode('month');">Open</button></h5>
            <div class="vr-year-mini-list">${highlights.join('') || '<span>No Ekadasis</span>'}</div>
          </div>`);
      }
      mainCalHtml = `<div class="vr-year-grid">${monthCards.join('')}</div>`;
    } else if (vrState.calViewMode === 'week') {
      const sDt = new Date(selParts.y, selParts.m - 1, selParts.d);
      const startShift = vrState.mondayFirst ? ((sDt.getDay() + 6) % 7) : sDt.getDay();
      const weekDays = [];
      for (let i = 0; i < 7; i++) {
        const wd = new Date(sDt.getFullYear(), sDt.getMonth(), sDt.getDate() - startShift + i);
        weekDays.push(computeFullDayPanchanga(wd.getFullYear(), wd.getMonth() + 1, wd.getDate(), cfg, true));
      }
      mainCalHtml = `
        <div class="vr-cal-grid-wrap">
          <div class="vr-cal-grid">
            ${headers.map((h) => `<div class="vr-cal-head">${h}</div>`).join('')}
            ${weekDays.map((day) => {
              const isNonWork = vrState.workWeek && !vrState.workWeek[day.dow];
              return `
                <button type="button" class="vr-cal-cell ${day.isEkadasiFast ? 'ekadasi' : ''} ${day.paranaText ? 'parana' : ''} ${day.iso === todayIso ? 'today' : ''} ${day.iso === selInfo.iso ? 'selected' : ''} ${isNonWork ? 'nonwork' : ''}" onclick="selectVrCalDay('${day.iso}');">
                  <div class="vr-cal-cell-top"><strong>${day.displayDate}</strong><span>${day.paksha[0]}·${day.tithiName}</span></div>
                  <div style="font-size:0.66rem;color:var(--text-dim);">Rise ${formatMinutesHHMM(day.sun.sunriseMin)}</div>
                  ${day.ekadasiTitle ? `<div class="vr-cal-tag ek">${day.ekadasiTitle}</div>` : ''}
                  ${day.paranaText ? `<div class="vr-cal-tag pr">Parana ${day.paranaText.split(' ')[0]}</div>` : ''}
                  ${day.events.filter((e) => !e.startsWith('Fasting for')).slice(0, 2).map((e) => `<div class="vr-cal-tag ev">${e}</div>`).join('')}
                </button>`;
            }).join('')}
          </div>
        </div>`;
    } else {
      mainCalHtml = `
        <div class="vr-cal-grid-wrap">
          <div class="vr-cal-grid">
            ${headers.map((h, i) => `<div class="vr-cal-head" style="${!vrState.workWeek[headerDow[i]] ? 'opacity:0.7;' : ''}">${h}</div>`).join('')}
            ${Array.from({ length: leadBlanks }).map(() => '<div class="vr-cal-cell empty"></div>').join('')}
            ${monthDays.map((day) => {
              const isToday = day.iso === todayIso;
              const isSel = day.iso === selInfo.iso;
              const isNonWork = vrState.workWeek && !vrState.workWeek[day.dow];
              const hasTodo = (vrState.todos || []).some((t) => t.date === day.iso);
              const hasDiary = Boolean(vrState.diary?.[day.iso]?.text);
              return `
                <button type="button" class="vr-cal-cell ${day.isEkadasiFast ? 'ekadasi' : ''} ${day.paranaText ? 'parana' : ''} ${isToday ? 'today' : ''} ${isSel ? 'selected' : ''} ${isNonWork ? 'nonwork' : ''}" onclick="selectVrCalDay('${day.iso}');">
                  <div class="vr-cal-cell-top">
                    <strong>${day.d}</strong>
                    <span>${tr(day.paksha)[0]}·${tr(day.tithiName).slice(0, 4)}</span>
                  </div>
                  ${day.ekadasiTitle ? `<div class="vr-cal-tag ek">${tr(day.ekadasiTitle)}</div>` : ''}
                  ${day.paranaText ? `<div class="vr-cal-tag pr">${tr('Parana')} ${day.paranaText.split(' ')[0]}</div>` : ''}
                  ${day.events.filter((e) => !e.startsWith('Fasting for')).slice(0, 1).map((e) => `<div class="vr-cal-tag ev">${tr(e)}</div>`).join('')}
                  ${(hasTodo || hasDiary) ? `<div class="vr-cal-dots">${hasTodo ? `<span>${tr('To Do')}</span>` : ''}${hasDiary ? `<span>${tr('Diary')}</span>` : ''}</div>` : ''}
                </button>`;
            }).join('')}
          </div>
        </div>`;
    }

    return `
      <div class="vr-cal-toolbar">
        <div class="vr-date-nav">
          <button type="button" class="btn btn-outline btn-sm" onclick="stepVrCalMonth(-1);"><i class="fa-solid fa-chevron-left"></i> Prev</button>
          <strong class="vr-cal-title">${vrState.calViewMode === 'year' ? `Year ${y}` : `${VR_MONTH_NAMES[m - 1]} ${y} (${monthDays[0]?.masaName || ''} Masa)`}</strong>
          <button type="button" class="btn btn-outline btn-sm" onclick="stepVrCalMonth(1);">Next <i class="fa-solid fa-chevron-right"></i></button>
          <button type="button" class="btn btn-outline btn-sm" onclick="vrState.calYear=${new Date().getFullYear()};vrState.calMonth=${new Date().getMonth() + 1};setVrSelectedDate('${todayIso}');">Today</button>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button type="button" class="filter-chip ${vrState.calViewMode === 'week' ? 'active' : ''}" onclick="setVrCalViewMode('week');">Week</button>
          <button type="button" class="filter-chip ${vrState.calViewMode === 'month' ? 'active' : ''}" onclick="setVrCalViewMode('month');">Month</button>
          <button type="button" class="filter-chip ${vrState.calViewMode === 'year' ? 'active' : ''}" onclick="setVrCalViewMode('year');">Year</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="openVrExportModal();"><i class="fa-solid fa-file-export"></i> Export</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="shareVrMonth();"><i class="fa-solid fa-share-nodes"></i> Share</button>
        </div>
      </div>

      ${mainCalHtml}

      <div class="vr-subcard" style="margin-top:1rem;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h4><i class="fa-solid fa-calendar-check text-amber"></i> ${selInfo.displayDate} &mdash; ${selInfo.weekday} &bull; ${selInfo.masaName} Masa, ${selInfo.paksha} ${selInfo.tithiName} (Gaurabda ${selInfo.gaurabda})</h4>
          <button type="button" class="btn btn-primary btn-sm" onclick="shareVrDay('${selInfo.iso}');"><i class="fa-solid fa-share-nodes"></i> Share Day</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0.4rem 0;">
          Sunrise: <strong>${formatMinutesHHMM(selInfo.sun.sunriseMin)}</strong> &bull; Sunset: <strong>${formatMinutesHHMM(selInfo.sun.sunsetMin)}</strong> &bull; Nakshatra: <strong>${selInfo.nakshatra}</strong> &bull; Yoga: <strong>${selInfo.yoga}</strong>
          ${selInfo.paranaText ? ` &bull; <strong style="color:#16a34a;">Break fast: ${selInfo.paranaText}</strong>` : ''}
        </p>
        ${selInfo.events.length ? `
          <div class="vr-events-mini-list" style="margin-top:0.5rem;">
            ${selInfo.events.map((ev) => `
              <div class="vr-event-chip-row">
                <span>${ev}</span>
                <div style="display:flex;gap:0.35rem;">
                  ${findVrDescription(ev) ? `<button type="button" class="btn btn-primary btn-sm" onclick="openVrDescription('${ev.replace(/'/g, "\\'")}');">Details</button>` : ''}
                  <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${ev.replace(/'/g, "\\'")}', '${selInfo.displayDate}: ${ev}', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i></button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : '<p style="font-size:0.82rem;color:var(--text-dim);">No special events on this date.</p>'}
      </div>
    `;
  }

  // --- MULTI-FORMAT EXPORT (TXT, HTML, CSV, ICS) ---
  window.openVrExportModal = function () {
    document.getElementById('vr-export-modal')?.classList.remove('hidden');
  };
  window.closeVrExportModal = function () {
    document.getElementById('vr-export-modal')?.classList.add('hidden');
  };

  function downloadTextBlob(filename, content, mime = 'text/plain') {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

  window.runVrExport = function (format) {
    const scope = document.getElementById('vr-exp-scope')?.value || 'month';
    const onlyEvents = Boolean(document.getElementById('vr-exp-only-events')?.checked);
    const noPanchang = Boolean(document.getElementById('vr-exp-no-panchang')?.checked);
    const noRiseSet = Boolean(document.getElementById('vr-exp-no-riseset')?.checked);
    const reverseOrder = Boolean(document.getElementById('vr-exp-reverse')?.checked);
    const todoUrgentOnly = document.getElementById('vr-exp-todo-filter')?.value === 'urgent';

    if (scope === 'todo') {
      let list = [...(vrState.todos || [])];
      if (todoUrgentOnly) list = list.filter((t) => t.priority.includes('urgent'));
      if (reverseOrder) list.reverse();
      if (format === 'csv') {
        const rows = [['Date', 'Time', 'Done', 'Priority', 'Repeat', 'Topic', 'Note'], ...list.map((t) => [t.date, t.time, t.done, t.priority, t.repeat, t.topic, t.note])];
        downloadTextBlob(`vaisnava-todo-${getTodayISO()}.csv`, rows.map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv');
      } else if (format === 'html') {
        const html = `<html><body style="font-family:sans-serif;padding:24px;"><h2>Vaisnava Reminder - To Do</h2><ul>${list.map((t) => `<li><strong>${t.date} ${t.time}</strong> [${t.priority}] ${t.topic} - ${t.note}</li>`).join('')}</ul></body></html>`;
        downloadTextBlob(`vaisnava-todo-${getTodayISO()}.html`, html, 'text/html');
      } else {
        const lines = list.map((t) => `${t.done ? '[x]' : '[ ]'} ${t.date} ${t.time} (${t.priority}) ${t.topic} — ${t.note}`);
        downloadTextBlob(`vaisnava-todo-${getTodayISO()}.txt`, lines.join('\n'));
      }
      showAppToast(`Exported To-Do as .${format.toUpperCase()}`);
      return;
    }

    if (scope === 'diary') {
      const keys = Object.keys(vrState.diary || {}).sort();
      if (reverseOrder) keys.reverse();
      const lines = keys.map((k) => `[${k}] ${vrState.diary[k].title}\n${vrState.diary[k].text}\n`);
      downloadTextBlob(`vaisnava-diary-${getTodayISO()}.${format === 'csv' ? 'csv' : format === 'html' ? 'html' : 'txt'}`, lines.join('\n'));
      showAppToast(`Exported Diary!`);
      return;
    }

    const cfg = getVrConfigObj();
    const daysCount = scope === 'year' ? 365 : new Date(vrState.calYear, vrState.calMonth, 0).getDate();
    const startYear = vrState.calYear;
    const startMonth = scope === 'year' ? 1 : vrState.calMonth;
    let rows = [];
    for (let i = 0; i < daysCount; i++) {
      const dt = new Date(startYear, startMonth - 1, 1 + i);
      const info = computeFullDayPanchanga(dt.getFullYear(), dt.getMonth() + 1, dt.getDate(), cfg, false);
      if (onlyEvents && !info.events.length && !info.paranaText) continue;
      rows.push(info);
    }
    if (reverseOrder) rows.reverse();

    if (format === 'ics') {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//SRI CHAITANYA MAHAPRABHU//Vaisnava Reminder//EN',
        `X-WR-CALNAME:Vaisnava Calendar (${vrState.city.place})`
      ];
      rows.forEach((r) => {
        if (!r.events.length && !r.paranaText) return;
        const dtStr = r.iso.replace(/-/g, '');
        const summary = r.ekadasiTitle ? `Fasting for ${r.ekadasiTitle}` : (r.events[0] || `Break fast ${r.paranaText}`);
        const desc = `${r.masaName} Masa | ${r.paksha} ${r.tithiName}${r.paranaText ? ' | Break fast: ' + r.paranaText : ''} | Events: ${r.events.join(', ')}`;
        ics.push('BEGIN:VEVENT', `UID:vr-${dtStr}@chaitanya`, `DTSTART;VALUE=DATE:${dtStr}`, `SUMMARY:${summary}`, `DESCRIPTION:${desc.replace(/\n/g, ' ')}`, 'END:VEVENT');
      });
      ics.push('END:VCALENDAR');
      downloadTextBlob(`vaisnava-calendar-${startYear}.ics`, ics.join('\r\n'), 'text/calendar');
    } else if (format === 'csv') {
      const hdr = ['Date', 'Weekday', 'Gaurabda', 'Masa', 'Paksha', 'Tithi', 'Sunrise', 'Sunset', 'Parana', 'Events'];
      const csvRows = [hdr, ...rows.map((r) => [
        r.displayDate, r.weekday, r.gaurabda, r.masaName, r.paksha, r.tithiName,
        noRiseSet ? '' : formatMinutesHHMM(r.sun.sunriseMin),
        noRiseSet ? '' : formatMinutesHHMM(r.sun.sunsetMin),
        r.paranaText, r.events.join(' | ')
      ])];
      downloadTextBlob(`vaisnava-calendar-${startYear}.csv`, csvRows.map((row) => row.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv');
    } else if (format === 'html') {
      const trs = rows.map((r) => `<tr><td>${r.displayDate}</td><td>${r.weekday.slice(0, 3)}</td>${noPanchang ? '' : `<td>${r.masaName} ${r.paksha} ${r.tithiName}</td>`}${noRiseSet ? '' : `<td>${formatMinutesHHMM(r.sun.sunriseMin)} / ${formatMinutesHHMM(r.sun.sunsetMin)}</td>`}<td>${r.paranaText ? `<strong>Parana: ${r.paranaText}</strong> ` : ''}${r.events.join('; ')}</td></tr>`).join('');
      const html = `<!doctype html><html><head><meta charset="utf-8"><title>Vaisnava Calendar - ${vrState.city.place}</title><style>body{font-family:sans-serif;padding:24px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #d4d4d8;padding:6px 10px;text-align:left;font-size:13px}th{background:#fef3c7}</style></head><body><h2>Vaisnava Calendar (${vrState.city.place}, ${vrState.city.country})</h2><table><thead><tr><th>Date</th><th>Day</th>${noPanchang ? '' : '<th>Panchang</th>'}${noRiseSet ? '' : '<th>Sun Rise/Set</th>'}<th>Events &amp; Parana</th></tr></thead><tbody>${trs}</tbody></table></body></html>`;
      downloadTextBlob(`vaisnava-calendar-${startYear}.html`, html, 'text/html');
    } else {
      const lines = [`VAISNAVA REMINDER (${vrState.city.place}, ${vrState.city.country})`, '============================================================'];
      rows.forEach((r) => {
        lines.push(`${r.displayDate} (${r.weekday.slice(0, 3)})${noPanchang ? '' : ` | ${r.masaName} Masa ${r.paksha} ${r.tithiName}`}${noRiseSet ? '' : ` | Rise ${formatMinutesHHMM(r.sun.sunriseMin)} Set ${formatMinutesHHMM(r.sun.sunsetMin)}`}`);
        if (r.paranaText) lines.push(`   -> Break fast: ${r.paranaText}`);
        r.events.forEach((e) => lines.push(`   * ${e}`));
      });
      downloadTextBlob(`vaisnava-calendar-${startYear}.txt`, lines.join('\n'));
    }
    showAppToast(`Exported Vaisnava Calendar as .${format.toUpperCase()}`);
  };

  window.exportVrMonthCalendar = function () {
    window.openVrExportModal();
  };

  // --- TO DO TAB ---
  window.saveVrTodo = function (evt, formEl) {
    if (evt) evt.preventDefault();
    const form = formEl || evt?.target;
    const topic = form?.querySelector('[name="topic"]')?.value.trim();
    if (!topic) return;
    const note = form?.querySelector('[name="note"]')?.value.trim() || '';
    const date = form?.querySelector('[name="date"]')?.value || getTodayISO();
    const time = form?.querySelector('[name="time"]')?.value || '';
    const priority = form?.querySelector('[name="priority"]')?.value || 'usual';
    const repeat = form?.querySelector('[name="repeat"]')?.value || 'none';

    if (vrState.editingTodoId) {
      const idx = vrState.todos.findIndex((t) => t.id === vrState.editingTodoId);
      if (idx >= 0) vrState.todos[idx] = { ...vrState.todos[idx], topic, note, date, time, priority, repeat };
      vrState.editingTodoId = null;
    } else {
      vrState.todos.unshift({ id: 'todo_' + Date.now(), topic, note, date, time, priority, repeat, done: false });
    }
    saveVrState();
    playVrSound('todo');
    renderAllVrViews();
  };

  window.toggleVrTodoDone = function (id) {
    const t = vrState.todos.find((x) => x.id === id);
    if (t) { t.done = !t.done; saveVrState(); renderAllVrViews(); }
  };
  window.editVrTodo = function (id) { vrState.editingTodoId = id; renderAllVrViews(); };
  window.deleteVrTodo = function (id) { vrState.todos = vrState.todos.filter((t) => t.id !== id); saveVrState(); renderAllVrViews(); };
  window.purgeVrTodoCompleted = function () { vrState.todos = vrState.todos.filter((t) => !t.done); saveVrState(); renderAllVrViews(); };
  window.setVrTodoFilter = function (f) { vrState.todoFilter = f; renderAllVrViews(); };

  function buildVrTodoHtml() {
    const ed = vrState.editingTodoId ? vrState.todos.find((t) => t.id === vrState.editingTodoId) : null;
    const list = vrState.todos.filter((t) => {
      if (vrState.todoFilter === 'active') return !t.done;
      if (vrState.todoFilter === 'done') return t.done;
      if (vrState.todoFilter === 'urgent') return t.priority.includes('urgent');
      return true;
    });

    return `
      <div class="vr-today-grid">
        <form class="vr-subcard vr-form-card" onsubmit="saveVrTodo(event, this);">
          <h4><i class="fa-solid fa-plus-circle text-amber"></i> ${ed ? 'Edit Record To Do' : 'Add New Record To Do'}</h4>
          <div class="vr-form-grid">
            <label>Topic <input type="text" name="topic" required value="${ed ? ed.topic.replace(/"/g, '&quot;') : ''}" placeholder="e.g., Prepare Ekadasi Prasadam"></label>
            <label>Note <textarea name="note" rows="2" placeholder="Optional note...">${ed ? ed.note : ''}</textarea></label>
            <div class="vr-form-row-2">
              <label>Date <input type="date" name="date" value="${ed ? ed.date : getTodayISO()}"></label>
              <label>Time <input type="time" name="time" value="${ed ? ed.time : '06:00'}"></label>
            </div>
            <div class="vr-form-row-2">
              <label>Priority
                <select name="priority">
                  <option value="usual" ${ed?.priority === 'usual' ? 'selected' : ''}>usual</option>
                  <option value="important" ${ed?.priority === 'important' ? 'selected' : ''}>important</option>
                  <option value="urgent" ${ed?.priority === 'urgent' ? 'selected' : ''}>urgent</option>
                  <option value="important urgent" ${ed?.priority === 'important urgent' ? 'selected' : ''}>important urgent</option>
                </select>
              </label>
              <label>Repeat
                <select name="repeat">
                  <option value="none" ${ed?.repeat === 'none' ? 'selected' : ''}>None</option>
                  <option value="every day" ${ed?.repeat === 'every day' ? 'selected' : ''}>every day</option>
                  <option value="every week" ${ed?.repeat === 'every week' ? 'selected' : ''}>every week</option>
                  <option value="every month" ${ed?.repeat === 'every month' ? 'selected' : ''}>every month</option>
                  <option value="every year" ${ed?.repeat === 'every year' ? 'selected' : ''}>every year</option>
                </select>
              </label>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-floppy-disk"></i> ${ed ? 'Update Task' : 'Save To-Do'}</button>
              ${ed ? `<button type="button" class="btn btn-outline btn-sm" onclick="vrState.editingTodoId=null;renderAllVrViews();">Cancel</button>` : ''}
            </div>
          </div>
        </form>

        <div class="vr-subcard">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <h4><i class="fa-solid fa-list-check text-amber"></i> To Do Tasks (${list.length})</h4>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" onclick="purgeVrTodoCompleted();"><i class="fa-solid fa-broom"></i> Purge Done</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="shareVrTodo();"><i class="fa-solid fa-share-nodes"></i> Share To-Do</button>
            </div>
          </div>
          <div class="filter-chips" style="margin-bottom:0.75rem;">
            <button type="button" class="filter-chip ${vrState.todoFilter === 'all' ? 'active' : ''}" onclick="setVrTodoFilter('all');">All</button>
            <button type="button" class="filter-chip ${vrState.todoFilter === 'active' ? 'active' : ''}" onclick="setVrTodoFilter('active');">Active</button>
            <button type="button" class="filter-chip ${vrState.todoFilter === 'urgent' ? 'active' : ''}" onclick="setVrTodoFilter('urgent');">Urgent</button>
            <button type="button" class="filter-chip ${vrState.todoFilter === 'done' ? 'active' : ''}" onclick="setVrTodoFilter('done');">Completed</button>
          </div>
          <div class="vr-todo-list">
            ${list.length ? list.map((t) => `
              <div class="vr-todo-item ${t.done ? 'done' : ''}">
                <label class="vr-todo-check-wrap">
                  <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleVrTodoDone('${t.id}');">
                  <div>
                    <strong>${t.topic}</strong>
                    ${t.note ? `<p>${t.note}</p>` : ''}
                    <small>${t.date}${t.time ? ` at ${t.time}` : ''} &bull; <span class="vr-prio-tag">${t.priority}</span>${t.repeat !== 'none' ? ` &bull; ${t.repeat}` : ''}</small>
                  </div>
                </label>
                <div class="vr-todo-actions">
                  <button type="button" class="btn btn-outline btn-sm" onclick="editVrTodo('${t.id}');" title="Edit"><i class="fa-solid fa-pen"></i></button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('To-Do Reminder: ${t.topic.replace(/'/g, "\\'")}', '${t.date} ${t.time}: ${(t.note || t.topic).replace(/'/g, "\\'")}', 'ekadasi');" title="Share"><i class="fa-solid fa-share-nodes"></i></button>
                  <button type="button" class="btn btn-outline btn-sm text-danger" onclick="deleteVrTodo('${t.id}');" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>
              </div>
            `).join('') : '<p style="font-size:0.84rem;color:var(--text-dim);">No tasks match this filter.</p>'}
          </div>
        </div>
      </div>
    `;
  }

  // --- EVENTS TAB (186 DESCLIST + CUSTOM EVENTS) ---
  window.setVrEventSearch = function (q) { vrState.eventSearchQuery = q || ''; renderAllVrViews(); };
  window.setVrEventFilter = function (f) { vrState.eventFilter = f || 'all'; renderAllVrViews(); };
  window.saveVrCustomEvent = function (evt, formEl) {
    if (evt) evt.preventDefault();
    const form = formEl || evt?.target;
    const title = form?.querySelector('[name="title"]')?.value.trim();
    const date = form?.querySelector('[name="date"]')?.value || getTodayISO();
    const repeat = form?.querySelector('[name="repeat"]')?.value || 'none';
    const note = form?.querySelector('[name="note"]')?.value.trim() || '';
    if (!title) return;
    vrState.customEvents.unshift({ id: 'ev_' + Date.now(), title, date, repeat, note });
    saveVrState();
    playVrSound('events');
    renderAllVrViews();
  };
  window.deleteVrCustomEvent = function (id) {
    vrState.customEvents = vrState.customEvents.filter((e) => e.id !== id);
    saveVrState();
    renderAllVrViews();
  };

  function buildVrEventsHtml() {
    const descs = window.VAISNAVA_REMINDER_DATA?.descriptions || [];
    const q = (vrState.eventSearchQuery || '').trim().toLowerCase();
    const f = vrState.eventFilter || 'all';

    const filteredDescs = descs.filter((d) => {
      const tl = d.title.toLowerCase();
      if (f === 'appearance' && !tl.includes('appearance')) return false;
      if (f === 'disappearance' && !tl.includes('disappearance')) return false;
      if (f === 'ekadasi' && !['varuthini','mohini','apara','pandava','yogini','sayana','kamika','pavitropana','annada','parsva','indira','papankusa','rama','utthana','utpanna','moksada','saphala','putrada','sat-tila','bhaimi','vijaya','amalaki','papamocani','kamada','parama','padmini'].some((k) => tl.includes(k))) return false;
      if (f === 'custom') return false;
      return !q || tl.includes(q) || d.body.toLowerCase().includes(q);
    });

    const filteredCustom = vrState.customEvents.filter((ce) => !q || ce.title.toLowerCase().includes(q) || ce.note.toLowerCase().includes(q));

    return `
      <div class="vr-events-top-grid">
        <div class="vr-subcard">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.7rem;">
            <h4><i class="fa-solid fa-star text-amber"></i> Vaisnava Events &amp; Biographies (${descs.length} from <code>desclist.ini</code> &amp; <code>vCal</code>)</h4>
            <button type="button" class="btn btn-primary btn-sm" onclick="openEkadasiShareSheet('Vaishnava Events Encyclopedia (${descs.length} Festivals & Acharyas)', 'Explore ${descs.length} Vaishnava Appearance/Disappearance Days, Ekadasis & Festivals from Vaisnava Reminder.', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i> Share Events</button>
          </div>
          <div class="search-input-wrap" style="margin-bottom:0.75rem;">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" value="${vrState.eventSearchQuery.replace(/"/g, '&quot;')}" placeholder="Search all ${descs.length} Vaishnava events, Acharyas, Ekadasis..." oninput="setVrEventSearch(this.value);">
          </div>
          <div class="filter-chips" style="margin-bottom:0.9rem;">
            <button type="button" class="filter-chip ${f === 'all' ? 'active' : ''}" onclick="setVrEventFilter('all');">All (${descs.length})</button>
            <button type="button" class="filter-chip ${f === 'appearance' ? 'active' : ''}" onclick="setVrEventFilter('appearance');">Appearances</button>
            <button type="button" class="filter-chip ${f === 'disappearance' ? 'active' : ''}" onclick="setVrEventFilter('disappearance');">Disappearances</button>
            <button type="button" class="filter-chip ${f === 'ekadasi' ? 'active' : ''}" onclick="setVrEventFilter('ekadasi');">Ekadasis</button>
            <button type="button" class="filter-chip ${f === 'custom' ? 'active' : ''}" onclick="setVrEventFilter('custom');">My Custom (${vrState.customEvents.length})</button>
          </div>

          ${filteredCustom.length ? `
            <div class="vr-events-list" style="margin-bottom:0.9rem;">
              ${filteredCustom.map((ce) => `
                <div class="vr-event-card">
                  <div>
                    <span class="ekadasi-month">Custom Event &bull; ${ce.date}${ce.repeat && ce.repeat !== 'none' ? ` (${ce.repeat})` : ''}</span>
                    <h5>${ce.title}</h5>
                    ${ce.note ? `<p>${ce.note}</p>` : ''}
                  </div>
                  <div class="resource-btn-row">
                    <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${ce.title.replace(/'/g, "\\'")}', '${ce.date}: ${ce.note.replace(/'/g, "\\'")}', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i> Share</button>
                    <button type="button" class="btn btn-outline btn-sm text-danger" onclick="deleteVrCustomEvent('${ce.id}');"><i class="fa-solid fa-trash"></i></button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="vr-events-list">
            ${filteredDescs.slice(0, 60).map((d) => {
              const preview = d.body.replace(/<[^>]+>/g, '').slice(0, 140) + '...';
              return `
                <article class="vr-event-card">
                  <div>
                    <h5>${d.title}</h5>
                    <p>${preview}</p>
                  </div>
                  <div class="resource-btn-row">
                    <button type="button" class="btn btn-primary btn-sm" onclick="openVrDescription('${d.title.replace(/'/g, "\\'")}');"><i class="fa-solid fa-book-open"></i> Read</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${d.title.replace(/'/g, "\\'")}', '${preview.replace(/'/g, "\\'")}', 'ekadasi');"><i class="fa-solid fa-share-nodes"></i> Share</button>
                  </div>
                </article>`;
            }).join('')}
          </div>
          ${filteredDescs.length > 60 ? `<p style="font-size:0.78rem;color:var(--text-dim);margin-top:0.6rem;">Showing first 60 of ${filteredDescs.length} matching entries — type in search above to narrow down.</p>` : ''}
        </div>

        <form class="vr-subcard vr-form-card" onsubmit="saveVrCustomEvent(event, this);">
          <h4><i class="fa-solid fa-calendar-plus text-amber"></i> Add New Record of Event</h4>
          <div class="vr-form-grid">
            <label>Event Topic <input type="text" name="title" required placeholder="e.g., Temple Ekadasi Katha"></label>
            <div class="vr-form-row-2">
              <label>Date <input type="date" name="date" value="${getTodayISO()}"></label>
              <label>Repeat
                <select name="repeat">
                  <option value="none">None</option>
                  <option value="every month">every month</option>
                  <option value="every year">every year</option>
                </select>
              </label>
            </div>
            <label>Notes <textarea name="note" rows="3" placeholder="Details..."></textarea></label>
            <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-plus"></i> Add Custom Event</button>
          </div>
        </form>
      </div>
    `;
  }

  // --- DIARY TAB ---
  window.saveVrDiaryEntry = function (evt, formEl) {
    if (evt) evt.preventDefault();
    const form = formEl || evt?.target;
    const date = form?.querySelector('[name="date"]')?.value || getTodayISO();
    const title = form?.querySelector('[name="title"]')?.value.trim() || 'Spiritual Reflection';
    const text = form?.querySelector('[name="text"]')?.value.trim();
    if (!text) return;
    vrState.diary[date] = { title, text, updatedAt: new Date().toISOString() };
    vrState.selectedDate = date;
    saveVrState();
    showAppToast(`Diary saved for ${date}`);
    renderAllVrViews();
  };

  window.deleteVrDiaryEntry = function (date) {
    delete vrState.diary[date];
    saveVrState();
    renderAllVrViews();
  };

  window.exportVrDiary = function () {
    const keys = Object.keys(vrState.diary || {}).sort().reverse();
    const lines = ['VAISNAVA REMINDER - SPIRITUAL DIARY', '================================='];
    keys.forEach((k) => {
      const e = vrState.diary[k];
      lines.push(`\n[${k}] ${e.title}\n${e.text}`);
    });
    downloadTextBlob(`vaisnava-diary-${getTodayISO()}.txt`, lines.join('\n'));
  };

  function buildVrDiaryHtml() {
    const dKey = vrState.selectedDate || getTodayISO();
    const cur = vrState.diary?.[dKey] || { title: '', text: '' };
    const entries = Object.keys(vrState.diary || {}).sort().reverse();

    return `
      <div class="vr-today-grid">
        <form class="vr-subcard vr-form-card" onsubmit="saveVrDiaryEntry(event, this);">
          <h4><i class="fa-solid fa-book-open text-amber"></i> Spiritual Diary Entry</h4>
          <div class="vr-form-grid">
            <label>Date <input type="date" name="date" value="${dKey}" onchange="vrState.selectedDate=this.value;renderAllVrViews();"></label>
            <label>Title / Ekadasi Sadhana Note <input type="text" name="title" value="${(cur.title || '').replace(/"/g, '&quot;')}" placeholder="e.g., Ekadasi Japa & Reading"></label>
            <label>Reflections <textarea name="text" rows="5" required placeholder="Write your devotional realizations, rounds, reading notes...">${cur.text || ''}</textarea></label>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-floppy-disk"></i> Save Diary</button>
              ${cur.text ? `<button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${(cur.title || dKey).replace(/'/g, "\\'")}', \`${cur.text.replace(/`/g, '')}\`, 'ekadasi');"><i class="fa-solid fa-share-nodes"></i> Share</button>` : ''}
            </div>
          </div>
        </form>

        <div class="vr-subcard">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <h4><i class="fa-solid fa-clock-rotate-left text-amber"></i> Saved Diary Entries (${entries.length})</h4>
            <button type="button" class="btn btn-outline btn-sm" onclick="exportVrDiary();"><i class="fa-solid fa-download"></i> Export TXT</button>
          </div>
          <div class="vr-todo-list">
            ${entries.length ? entries.map((k) => {
              const e = vrState.diary[k];
              return `
                <div class="vr-todo-item">
                  <div style="flex:1;cursor:pointer;" onclick="vrState.selectedDate='${k}';renderAllVrViews();">
                    <strong>${k} &bull; ${e.title}</strong>
                    <p>${e.text.slice(0, 140)}${e.text.length > 140 ? '...' : ''}</p>
                  </div>
                  <div class="vr-todo-actions">
                    <button type="button" class="btn btn-outline btn-sm" onclick="openEkadasiShareSheet('${k}: ${(e.title || '').replace(/'/g, "\\'")}', \`${e.text.replace(/`/g, '')}\`, 'ekadasi');"><i class="fa-solid fa-share-nodes"></i></button>
                    <button type="button" class="btn btn-outline btn-sm text-danger" onclick="deleteVrDiaryEntry('${k}');"><i class="fa-solid fa-trash"></i></button>
                  </div>
                </div>`;
            }).join('') : '<p style="font-size:0.84rem;color:var(--text-dim);">No diary entries yet. Write your first reflection on the left.</p>'}
          </div>
        </div>
      </div>
    `;
  }

  // --- OPTIONS TAB (ALL SETTINGS FROM VREMINDER.INI + LANGUAGE.INI + BACKUP/SYNC) ---
  const VR_CITY_ALIASES = {
    chennai: 'madras',
    mumbai: 'bombay',
    kolkata: 'calcutta',
    bengaluru: 'bangalore',
    prayagraj: 'allahabad',
    kochi: 'cochin',
    thiruvananthapuram: 'trivandrum',
    varanasi: 'benares',
    uk: 'gb'
  };

  function buildCitySearchRowsHtml(query = '', fromModal = false) {
    const cities = window.VAISNAVA_REMINDER_DATA?.cities || [];
    const custom = vrState.customCities || [];
    const rawQ = (query || '').trim().toLowerCase();
    const aliasQ = VR_CITY_ALIASES[rawQ] || rawQ;
    const matchCity = (name, ctry) => !rawQ
      || name.toLowerCase().includes(rawQ)
      || ctry.toLowerCase().includes(rawQ)
      || (aliasQ !== rawQ && (name.toLowerCase().includes(aliasQ) || ctry.toLowerCase() === aliasQ));

    const customHtml = custom
      .map((c, idx) => matchCity(c.place, c.country) ? { idx, c } : null)
      .filter(Boolean)
      .map(({ idx, c }) => `
        <div class="vr-city-row ${vrState.city.place === c.place && vrState.city.country === c.country ? 'selected' : ''}">
          <button type="button" style="flex:1;background:none;border:0;color:inherit;text-align:left;cursor:pointer;font:inherit;" onclick="selectVrCity(${idx}, true, ${fromModal});">
            <strong>${c.place}</strong> (${c.country}) <span style="font-size:0.68rem;color:var(--gold-dark);">[Custom]</span>
          </button>
          <small>Lat ${c.lat.toFixed(2)}, Lon ${c.lon.toFixed(2)}, UTC${c.tz >= 0 ? '+' : ''}${c.tz}</small>
          <button type="button" class="btn btn-outline btn-sm text-danger" style="padding:0.15rem 0.45rem;" onclick="removeVrCustomCity(${idx});" title="Remove place"><i class="fa-solid fa-trash"></i></button>
        </div>`).join('');

    const matches = [];
    for (let i = 0; i < cities.length; i++) {
      const c = cities[i];
      if (matchCity(c[0], c[1])) {
        matches.push({ idx: i, c });
        if (matches.length >= 40) break;
      }
    }
    const listHtml = matches.map(({ idx, c }) => {
      const isSel = vrState.city.place === c[0] && vrState.city.country === c[1];
      return `
        <button type="button" class="vr-city-row ${isSel ? 'selected' : ''}" onclick="selectVrCity(${idx}, false, ${fromModal});">
          <span><strong>${c[0]}</strong> (${c[1]})</span>
          <small>Lat ${c[2].toFixed(2)}, Lon ${c[3].toFixed(2)}, UTC${c[4] >= 0 ? '+' : ''}${c[4]}</small>
        </button>`;
    }).join('');
    return (customHtml + listHtml) || '<p style="font-size:0.82rem;color:var(--text-dim);padding:0.5rem;">No cities found.</p>';
  }

  window.searchVrCities = function (q) {
    vrState.citySearchQuery = q || '';
    const html = buildCitySearchRowsHtml(vrState.citySearchQuery, false);
    ['home-vr-city-results', 'ek-vr-city-results'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    });
  };

  window.selectVrCity = function (idx, isCustom = false, fromModal = false) {
    if (isCustom) {
      const c = vrState.customCities[idx];
      if (c) vrState.city = { ...c };
    } else {
      const arr = window.VAISNAVA_REMINDER_DATA?.cities?.[idx];
      if (arr) vrState.city = { place: arr[0], country: arr[1], lat: arr[2], lon: arr[3], tz: arr[4] };
    }
    vrState.locationConfigured = true;
    saveVrState();
    renderAllVrViews();
    if (fromModal) {
      const st = document.getElementById('vr-gps-status-text');
      if (st) st.textContent = `Selected: ${vrState.city.place} (${vrState.city.country}) • Lat ${vrState.city.lat.toFixed(2)}, Lon ${vrState.city.lon.toFixed(2)}, UTC${vrState.city.tz >= 0 ? '+' : ''}${vrState.city.tz}`;
      renderVrModalCityResults(document.getElementById('vr-modal-city-search')?.value || '');
    }
    showAppToast(`Location set to ${vrState.city.place} (${vrState.city.country})`);
  };

  window.addVrCustomCity = function (evt, formEl) {
    if (evt) evt.preventDefault();
    const form = formEl || evt?.target;
    const place = form?.querySelector('[name="place"]')?.value.trim();
    const country = (form?.querySelector('[name="country"]')?.value.trim() || 'IN').toUpperCase().slice(0, 3);
    const lat = parseFloat(form?.querySelector('[name="lat"]')?.value);
    const lon = parseFloat(form?.querySelector('[name="lon"]')?.value);
    const tz = parseFloat(form?.querySelector('[name="tz"]')?.value);
    if (!place || Number.isNaN(lat) || Number.isNaN(lon) || Number.isNaN(tz)) return;
    const cObj = { place, country, lat, lon, tz };
    vrState.customCities.unshift(cObj);
    vrState.city = cObj;
    vrState.locationConfigured = true;
    saveVrState();
    renderAllVrViews();
    showAppToast(`Added & selected ${place} (${country})`);
  };

  window.removeVrCustomCity = function (idx) {
    vrState.customCities.splice(idx, 1);
    saveVrState();
    renderAllVrViews();
  };

  window.toggleVrOptFlag = function (key) {
    vrState[key] = !vrState[key];
    saveVrState();
    renderAllVrViews();
  };

  window.setVrOptValue = function (key, val) {
    vrState[key] = val;
    if (key === 'dstRule') vrState.dst = val !== 'none';
    saveVrState();
    renderAllVrViews();
  };

  window.toggleVrWorkDay = function (dow) {
    vrState.workWeek[dow] = !vrState.workWeek[dow];
    saveVrState();
    renderAllVrViews();
  };

  window.syncVrClock = function () {
    vrState.lastSync = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    vrState.clockOffsetMs = 0;
    saveVrState();
    renderAllVrViews();
    showAppToast(`Successfully synchronized device clock (${vrState.lastSync})`);
  };

  window.exportVrBackupJson = function () {
    vrState.lastBackup = new Date().toISOString();
    saveVrState();
    downloadTextBlob(`vaisnava-reminder-backup-${getTodayISO()}.json`, localStorage.getItem('scm_vr_state_v1') || '{}', 'application/json');
    showAppToast('Downloaded full Vaisnava Reminder JSON backup!');
    renderAllVrViews();
  };

  window.importVrBackupJson = function (inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || !parsed.city) throw new Error('Invalid backup');
        localStorage.setItem('scm_vr_state_v1', JSON.stringify(parsed));
        loadVrState();
        renderAllVrViews();
        showAppToast('Vaisnava Reminder backup restored successfully!');
      } catch (_) {
        showAppToast('Invalid Vaisnava Reminder backup file.');
      }
    };
    reader.readAsText(file);
  };

  function buildVrOptionsHtml(scope = 'ek') {
    const cities = window.VAISNAVA_REMINDER_DATA?.cities || [];
    return `
      <div class="vr-today-grid">
        <div class="vr-subcard">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
            <h4><i class="fa-solid fa-location-dot text-amber"></i> Place Settings (${cities.length} Cities from <code>sitelist.vrd</code>)</h4>
            <button type="button" class="btn btn-primary btn-sm" onclick="autoDetectVrLocation('inline');"><i class="fa-solid fa-location-crosshairs"></i> Auto GPS</button>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.6rem;">Active: <strong>${vrState.city.place} (${vrState.city.country})</strong> &bull; Lat ${vrState.city.lat}, Lon ${vrState.city.lon}, TZ UTC${vrState.city.tz >= 0 ? '+' : ''}${vrState.city.tz}</p>
          <div class="search-input-wrap" style="margin-bottom:0.65rem;">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" value="${vrState.citySearchQuery.replace(/"/g, '&quot;')}" placeholder="Search 4,044 cities (e.g., Mayapur, Vrindavan, Chennai, London, New York)..." oninput="searchVrCities(this.value);">
          </div>
          <div id="${scope}-vr-city-results" class="vr-city-results">${buildCitySearchRowsHtml(vrState.citySearchQuery, false)}</div>

          <form class="vr-form-grid" style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid var(--border-card);" onsubmit="addVrCustomCity(event, this);">
            <strong style="font-size:0.84rem;">Add New Place</strong>
            <div class="vr-form-row-2">
              <label>Place Name <input type="text" name="place" required placeholder="e.g., Kanchipuram"></label>
              <label>Country <input type="text" name="country" value="IN" maxlength="3"></label>
            </div>
            <div class="vr-form-row-3">
              <label>Lat <input type="number" step="0.0001" name="lat" required placeholder="12.8342"></label>
              <label>Lon <input type="number" step="0.0001" name="lon" required placeholder="79.7036"></label>
              <label>TZ (hrs) <input type="number" step="0.25" name="tz" required value="5.5"></label>
            </div>
            <button type="submit" class="btn btn-outline btn-sm"><i class="fa-solid fa-plus"></i> Add &amp; Use Place</button>
          </form>
        </div>

        <div class="vr-subcard">
          <h4><i class="fa-solid fa-sliders text-amber"></i> Astronomy, Calendar, Alerts, Sync &amp; Backup</h4>
          <div class="vr-form-grid">
            <div class="vr-form-row-2">
              <label>Ayanamsa
                <select onchange="setVrOptValue('ayanamsa', this.value);">
                  <option value="lahiri" ${vrState.ayanamsa === 'lahiri' ? 'selected' : ''}>Lahiri (Default)</option>
                  <option value="fagan-bradley" ${vrState.ayanamsa === 'fagan-bradley' ? 'selected' : ''}>Fagan-Bradley</option>
                </select>
              </label>
              <label>Calculation Method
                <select onchange="setVrOptValue('method', this.value);">
                  <option value="geocentric" ${vrState.method === 'geocentric' ? 'selected' : ''}>Geocentric</option>
                  <option value="topocentric" ${vrState.method === 'topocentric' ? 'selected' : ''}>Topocentric (Parallax)</option>
                </select>
              </label>
            </div>
            <div class="vr-form-row-2">
              <label>DST Rule
                <select onchange="setVrOptValue('dstRule', this.value);">
                  ${VR_DST_RULES.map((r) => `<option value="${r.id}" ${vrState.dstRule === r.id ? 'selected' : ''}>${r.label}</option>`).join('')}
                </select>
              </label>
              <label>Date Format
                <select onchange="setVrOptValue('dateFormat', this.value);">
                  <option value="DD.MM.YY" ${vrState.dateFormat === 'DD.MM.YY' ? 'selected' : ''}>DD.MM.YY</option>
                  <option value="MM.DD.YY" ${vrState.dateFormat === 'MM.DD.YY' ? 'selected' : ''}>MM.DD.YY</option>
                  <option value="YY.MM.DD" ${vrState.dateFormat === 'YY.MM.DD' ? 'selected' : ''}>YY.MM.DD</option>
                  <option value="YYYY-MM-DD" ${vrState.dateFormat === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option>
                </select>
              </label>
            </div>
            <div class="vr-form-row-2">
              <label>To-Do Expire After
                <select onchange="setVrOptValue('alertExpireHrs', Number(this.value));">
                  <option value="6" ${vrState.alertExpireHrs === 6 ? 'selected' : ''}>6 hrs</option>
                  <option value="12" ${vrState.alertExpireHrs === 12 ? 'selected' : ''}>12 hrs</option>
                  <option value="24" ${vrState.alertExpireHrs === 24 ? 'selected' : ''}>1 day</option>
                  <option value="72" ${vrState.alertExpireHrs === 72 ? 'selected' : ''}>3 days</option>
                </select>
              </label>
              <label>Calculate Years Ahead
                <select onchange="setVrOptValue('calcYears', Number(this.value));">
                  <option value="1" ${vrState.calcYears === 1 ? 'selected' : ''}>One (1 yr)</option>
                  <option value="2" ${vrState.calcYears === 2 ? 'selected' : ''}>Two (2 yrs)</option>
                  <option value="3" ${vrState.calcYears === 3 ? 'selected' : ''}>Three (3 yrs)</option>
                  <option value="4" ${vrState.calcYears === 4 ? 'selected' : ''}>Four (4 yrs)</option>
                  <option value="5" ${vrState.calcYears === 5 ? 'selected' : ''}>Five (5 yrs)</option>
                </select>
              </label>
            </div>
          </div>

          <div style="margin-top:0.65rem;">
            <strong style="font-size:0.78rem;color:var(--text-muted);">Work Week Days:</strong>
            <div class="vr-workweek-chips">
              ${VR_WEEKDAYS_SHORT.map((lbl, idx) => `
                <label class="vr-workday-pill">
                  <input type="checkbox" ${vrState.workWeek[idx] ? 'checked' : ''} onchange="toggleVrWorkDay(${idx});">
                  <span>${lbl}</span>
                </label>`).join('')}
            </div>
          </div>

          <div class="vr-opts-toggles">
            <label class="check-step"><input type="checkbox" ${vrState.eclAyanamsa ? 'checked' : ''} onchange="toggleVrOptFlag('eclAyanamsa');"> <span>Show ecliptics with ayanamsa</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.mondayFirst ? 'checked' : ''} onchange="toggleVrOptFlag('mondayFirst');"> <span>Week starts at Monday</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.alertFastPrev ? 'checked' : ''} onchange="toggleVrOptFlag('alertFastPrev');"> <span>Fasting alerts on previous day</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.alertEvents ? 'checked' : ''} onchange="toggleVrOptFlag('alertEvents');"> <span>Events alerts</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.alertTodo ? 'checked' : ''} onchange="toggleVrOptFlag('alertTodo');"> <span>To-do alerts</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.alertOnlyUrgent ? 'checked' : ''} onchange="toggleVrOptFlag('alertOnlyUrgent');"> <span>To-do alerts: only urgent</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.showStartupAlert ? 'checked' : ''} onchange="toggleVrOptFlag('showStartupAlert');"> <span>Show Startup Alert popup when fasting/events occur</span></label>
            <label class="check-step"><input type="checkbox" ${vrState.autoBackupDaily ? 'checked' : ''} onchange="toggleVrOptFlag('autoBackupDaily');"> <span>Backup data every day</span></label>
          </div>

          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button type="button" class="btn btn-outline btn-sm" onclick="requestVrBrowserNotify();"><i class="fa-solid fa-bell"></i> Enable Notifications</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="syncVrClock();"><i class="fa-solid fa-clock"></i> Sync Time ${vrState.lastSync ? `(${vrState.lastSync})` : ''}</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="exportVrBackupJson();"><i class="fa-solid fa-download"></i> Backup JSON</button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;margin:0;"><i class="fa-solid fa-upload"></i> Restore Backup <input type="file" accept=".json" style="display:none;" onchange="importVrBackupJson(this);"></label>
          </div>

          <h4 style="margin-top:1rem;"><i class="fa-solid fa-music text-amber"></i> Original Vaisnava Reminder WAV Sounds</h4>
          <div class="vr-sound-grid" style="margin-top:0.5rem;">
            ${['ekadasi', 'fasting', 'events', 'special', 'todo', 'vaisnava'].map((s) => `
              <button type="button" class="btn btn-outline btn-sm" onclick="playVrSound('${s}');"><i class="fa-solid fa-play"></i> ${s}.wav</button>
            `).join('')}
          </div>

          <div style="margin-top:1rem;padding:0.75rem;border-radius:12px;background:var(--bg-alt);font-size:0.78rem;color:var(--text-muted);">
            <strong>About Vaisnava Reminder Integration:</strong> Complete Gaurabda Panchanga engine with <code>sitelist.vrd</code> (4,044 cities), <code>desclist.ini</code> (186 event biographies), <code>events.vrd</code>, and <code>sound/*.wav</code> alerts. Original freeware software by Oleh Demchenko (<code>License.txt</code>).
          </div>
        </div>
      </div>
    `;
  }

  // --- VAISNAVA REMINDER SHARE HELPERS ---
  window.shareVrToday = function () {
    const { y, m, d } = parseIsoParts(vrState.selectedDate);
    const info = computeFullDayPanchanga(y, m, d, getVrConfigObj(), true);
    const text = [
      `Date: ${info.displayDate} (${info.weekday})`,
      `Place: ${vrState.city.place} (${vrState.city.country})`,
      `Gaurabda ${info.gaurabda} | ${info.masaName} Masa | ${info.paksha} ${info.tithiName}`,
      `Nakshatra: ${info.nakshatra} | Yoga: ${info.yoga} | Karana: ${info.karana}`,
      `Sunrise: ${formatMinutesHHMM(info.sun.sunriseMin)} | Sunset: ${formatMinutesHHMM(info.sun.sunsetMin)}`,
      `Moon: Rise ${info.moon?.riseStr || '--:--'} | Set ${info.moon?.setStr || '--:--'} (${info.illum}%)`,
      info.paranaText ? `Break fast (Parana): ${info.paranaText}` : '',
      info.events.length ? `Events:\n• ${info.events.join('\n• ')}` : ''
    ].filter(Boolean).join('\n');
    window.openEkadasiShareSheet(`Vaisnava Reminder — ${info.displayDate} (${info.masaName} Masa)`, text, 'ekadasi');
  };

  window.shareVrDay = function (iso) {
    vrState.selectedDate = iso;
    window.shareVrToday();
  };

  window.shareVrMonth = function () {
    const y = vrState.calYear;
    const m = vrState.calMonth;
    const cfg = getVrConfigObj();
    const daysInMonth = new Date(y, m, 0).getDate();
    const ekLines = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const info = computeFullDayPanchanga(y, m, d, cfg, false);
      if (info.isEkadasiFast || info.paranaText) {
        ekLines.push(`${info.displayDate}: ${info.ekadasiTitle ? 'Fasting for ' + info.ekadasiTitle : ''}${info.paranaText ? 'Break fast ' + info.paranaText : ''}`);
      }
    }
    window.openEkadasiShareSheet(
      `Ekadasi & Parana Schedule — ${VR_MONTH_NAMES[m - 1]} ${y} (${vrState.city.place})`,
      ekLines.join('\n') || 'Vaishnava Calendar for this month.',
      'ekadasi'
    );
  };

  window.shareVrTodo = function () {
    const text = vrState.todos.map((t) => `${t.done ? '[x]' : '[ ]'} ${t.topic} (${t.date} ${t.time || ''})`).join('\n');
    window.openEkadasiShareSheet('Vaisnava Reminder — Sadhana To-Do List', text || 'My Devotional To-Do List', 'ekadasi');
  };

  function mergeVcalDescriptionsIntoVr() {
    const vr = window.VAISNAVA_REMINDER_DATA;
    const vcal = window.UPDATE_TEXTS?.vcalDescriptions;
    if (!vr || !Array.isArray(vr.descriptions) || !Array.isArray(vcal)) return;
    const existing = new Set(vr.descriptions.map((d) => (d.title || '').toLowerCase().replace(/[^a-z0-9]/g, '')));
    vcal.forEach((item) => {
      const norm = (item.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      if (norm && !existing.has(norm)) {
        existing.add(norm);
        vr.descriptions.push({ title: item.title, body: item.body });
      }
    });
  }

  function initVaisnavaReminder() {
    mergeVcalDescriptionsIntoVr();
    loadVrState();
    renderAllVrViews();
    initVrAnalogClock();
    if (!vrState.locationConfigured) {
      setTimeout(() => window.openVrLocationSetupModal(true), 450);
    } else {
      setTimeout(() => maybeShowStartupAlert(), 500);
    }
  }

  let currentEkadasiFilter = 'all';
  function renderEkadasis() {
    const grid = document.getElementById('ekadasi-grid');
    if (!grid) return;
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';
    const q = (document.getElementById('ekadasi-search')?.value || '').trim().toLowerCase();
    const list = EKADASI_LIST.filter((e) => {
      const matchPaksha = currentEkadasiFilter === 'all'
        || e.paksha === currentEkadasiFilter
        || (currentEkadasiFilter === 'Tamil' && e.paksha === 'Summary');
      const matchQ = !q || e.name.toLowerCase().includes(q) || e.tamil.toLowerCase().includes(q) || e.month.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q);
      return matchPaksha && matchQ;
    });
    grid.innerHTML = list.map((e) => {
      const idx = EKADASI_LIST.indexOf(e);
      return `
      <article class="ekadasi-card">
        <div>
          <div class="ekadasi-top">
            <span class="ekadasi-month">${e.paksha} &bull; ${e.month}</span>
          </div>
          <h4 style="margin-top:0.45rem;">${e.name}</h4>
          ${isTamil ? `<p class="tamil-text" style="font-size:0.84rem;color:var(--gold-dark);font-weight:700;">${e.tamil}</p>` : ''}
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${e.desc}</p>
        </div>
        <div class="resource-btn-row" style="margin-top:0.6rem;">
          <button type="button" class="btn btn-primary btn-sm" onclick="openEkadasiModal(${idx});"><i class="fa-solid fa-book-open"></i> Full Vrat Katha</button>
          <a href="${e.link}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Web</a>
          <button type="button" class="btn btn-outline btn-sm" onclick="shareEkadasiCard(${idx});" title="Share this Ekadasi on all social media"><i class="fa-solid fa-share-nodes"></i> Share</button>
        </div>
      </article>`;
    }).join('') || '<p style="grid-column:1/-1;text-align:center;color:var(--text-dim);">No Ekadasi matches your search.</p>';
  }

  let currentBookCat = 'all';
  function renderBooks() {
    const grid = document.getElementById('books-grid');
    if (!grid) return;
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';
    const q = (document.getElementById('books-search')?.value || '').trim().toLowerCase();
    const list = SRAVANAM_BOOKS.filter((b) => {
      const matchCat = currentBookCat === 'all' || b.cat === currentBookCat;
      const matchQ = !q || b.title.toLowerCase().includes(q) || b.tamil.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    grid.innerHTML = list.map((b) => `
      <article class="book-card">
        <div>
          <span class="ekadasi-month">${b.cat.toUpperCase()}</span>
          <h4 style="margin-top:0.45rem;">${b.title}</h4>
          ${isTamil ? `<p class="tamil-text" style="font-size:0.84rem;color:var(--gold-dark);font-weight:700;">${b.tamil}</p>` : ''}
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${b.desc}</p>
        </div>
        <div>
          <a href="${b.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Read / Listen Online</a>
        </div>
      </article>
    `).join('');
  }

  function renderDamodarastakam() {
    const el = document.getElementById('damodarastakam-list');
    if (!el) return;
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';
    el.innerHTML = DAMODARASTAKAM_VERSES.map((d) => `
      <div class="card-panel" style="padding:1rem;">
        <h4 style="color:var(--gold-dark);margin-bottom:0.35rem;">${d.title}</h4>
        <p style="font-size:0.86rem;color:var(--text-muted);">${isTamil ? d.tamil : d.english}</p>
      </div>
    `).join('');
  }

  function renderKirtanam() {
    const songsEl = document.getElementById('kirtanam-songs-list');
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';
    const ksdFull = window.NOTEBOOK_ARCHIVE?.kirtanamFullNotes;
    const extraSongs = ksdFull && ksdFull.length ? [
      {
        title: '8. Complete KRSNA SMARANA DASA.one Songbook & Acharya Purports (15+ Songs)',
        subtitle: 'Includes full Sri Guru-vandana, Gaura Arati, Narasimha, Jaya Radha Madhava + Purport, Vaisnave Vijnapti, Ohe Vaisnava Thakura, Nama-sankirtana, Sri Radhika-stava, Parama Koruna, Bhajahu Re Mana & Sir\'s 3-Point Letter',
        lyrics: ksdFull.join('\n')
      }
    ] : [];
    const extraBhajans = (window.UPDATE_TEXTS?.bhajanLyrics || []).map((b, i) => ({
      title: `${8 + (ksdFull?.length ? 1 : 0) + i}. ${b.title}`,
      subtitle: `Source: ${b.app}`,
      lyrics: b.body
    }));
    const allSongs = [...KIRTANAM_SONGS, ...extraSongs, ...extraBhajans];
    if (songsEl) {
      songsEl.innerHTML = allSongs.map((s, idx) => `
        <details class="info-accordion" ${idx === 0 ? 'open' : ''}>
          <summary><i class="fa-solid fa-music text-amber"></i> ${s.title}</summary>
          <p style="font-size:0.78rem;color:var(--text-dim);margin:0.35rem 0;">${s.subtitle}</p>
          <pre style="white-space:pre-wrap;font-family:inherit;font-size:0.86rem;line-height:1.55;color:var(--text-main);background:var(--bg-card);padding:0.75rem;border-radius:10px;border:1px solid var(--border-card);max-height:360px;overflow-y:auto;">${s.lyrics}</pre>
        </details>
      `).join('');
    }
    const itgEl = document.getElementById('itg-bhajan-links');
    if (itgEl) {
      itgEl.innerHTML = ITG_BHAJAN_LINKS.map((item) => `
        <a href="${item.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid fa-circle-play text-amber"></i> ${isTamil && item.tamil ? item.tamil : item.label}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      `).join('');
    }
  }

  function renderTulasiArchive() {
    const tData = window.NOTEBOOK_ARCHIVE?.tulasiExtras;
    if (!tData) return;
    const grid = document.getElementById('tulasi-extras-grid');
    const linksGrid = document.getElementById('tulasi-links-grid');
    if (grid) {
      const cards = [
        {
          title: 'Mother Rukmini Prayers & Bhoga Offering Mantras',
          badge: 'ISKCON Tamil GITA.one',
          preview: 'Srimad-Bhagavatam 10.52.37–43 prayers plus the 5 Naivedyam mantras, Pancha-Tattva & Maha-Mantra (3x each) and waiting 10 minutes.',
          body: (tData.tilakAndBhoga || []).filter((l) => !l.includes('Forehead') && !l.includes('Belly') && !l.includes('Chest')).join('\n\n')
        },
        {
          title: '12-Part Body Tilak Mantras (Protection & Purification)',
          badge: 'Vaishnava Etiquette',
          preview: 'Complete 12-part Tilak mantras from Forehead (Om Kesavaya Namah) through Lower Back (Om Damodaraya Namah).',
          body: (tData.tilakAndBhoga || []).join('\n')
        }
      ];
      grid.innerHTML = cards.map((c, idx) => `
        <article class="book-card">
          <div>
            <span class="ekadasi-month">${c.badge}</span>
            <h4 style="margin-top:0.45rem;">${c.title}</h4>
            <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${c.preview}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" onclick="window._openTulasiCard(${idx});"><i class="fa-solid fa-book-open"></i> Read Full Mantras</button>
          </div>
        </article>
      `).join('');
      window._openTulasiCard = (idx) => openNotebookReader(cards[idx].badge, cards[idx].title, 'Source: 3.துளசி ஆரத்தி\\ISKCON Tamil GITA.one', cards[idx].body, '');
    }
    if (linksGrid && tData.links) {
      linksGrid.innerHTML = tData.links.map((l) => `
        <a href="${l.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid fa-arrow-up-right-from-square text-amber"></i> ${l.label}</span>
          <i class="fa-solid fa-external-link"></i>
        </a>
      `).join('');
    }
  }

  function renderVigrahaArchive() {
    const vData = window.NOTEBOOK_ARCHIVE?.vigrahaArchive;
    if (!vData) return;
    const templesCards = [
      { badge: 'Nava TIRUPATHI.one', title: 'Kanchipuram Varadaraja Perumal & Azhwars Guide', preview: vData.navaTirupati?.slice(0, 2).join(' ') || 'Divya Desam pilgrimage notes.', body: (vData.navaTirupati || []).join('\n\n') },
      { badge: 'TEMPLES.one (120 Notes)', title: 'Global ISKCON Temples, Puri Wonders & Radha Gopinath History', preview: 'Includes Kanyakumari Yatra, Seven Wonders of Jagannath Puri, Katwa Gauranga Bari, Pandharpur Parikrama & ISKCON NVCC Pune.', body: (vData.templesSummary || []).join('\n\n') + '\n\nLinks:\n' + (vData.templesLinks || []).map((l) => `• ${l.label}: ${l.url}`).join('\n') },
      { badge: 'SRI RADHA KRISHNA.one', title: 'ISKCON Chennai (Akkarai ECR) Sri Krishna Janmashtami & Vyasa Puja', preview: 'Full schedule from 8:00 AM Darshan, 11 AM Abhishekam, Midnight Maha Abhishekam to Nandotsav & Srila Prabhupada Vyasa Puja.', body: (vData.chennaiJanmashtami || []).join('\n') }
    ];
    const tEl = document.getElementById('vigraha-temples-cards');
    if (tEl) {
      tEl.innerHTML = templesCards.map((c, idx) => `
        <article class="book-card">
          <div>
            <span class="ekadasi-month">${c.badge}</span>
            <h4 style="margin-top:0.45rem;">${c.title}</h4>
            <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${c.preview}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" onclick="window._openVigrahaTemple(${idx});"><i class="fa-solid fa-book-open"></i> Read Complete Guide</button>
          </div>
        </article>
      `).join('');
      window._openVigrahaTemple = (idx) => openNotebookReader(templesCards[idx].badge, templesCards[idx].title, 'Source: 4.விக்ரஹ வழிபாடு', templesCards[idx].body, '');
    }

    const eventsCards = [
      { badge: 'Vaisnava events.one & Festivals.one', title: 'Vaishnava Appearance/Disappearance Days & Festivals (120 Notes)', preview: 'Includes Buddha Purnima (Feb 1970 LA lecture), Govardhana Puja Ankuta, Virabhadra, Ganga Puja, Six Sandarbhas, Radha Kunda, Panihati Chida-Dahi & Haridasa Thakura.', body: (vData.eventsSummary || []).join('\n\n') + '\n\nLinks:\n' + (vData.eventsLinks || []).map((l) => `• ${l.label}: ${l.url}`).join('\n') },
      { badge: 'LOTUS FEET.one', title: 'Sri Radhika Carana Renu & Sacred Lotus Feet Archive', preview: '"Abandoning attachment for family, material pleasure and wealth, I worship the dust of the lotus feet of Sri Radhika..." Plus Darshan photo index.', body: (vData.lotusFeetNotes || []).join('\n\n'), url: 'http://prabhupadabooks.com/images/books/Bhagavad-gita-As-It-Is/plate43.jpg' }
    ];
    const eEl = document.getElementById('vigraha-events-cards');
    if (eEl) {
      eEl.innerHTML = eventsCards.map((c, idx) => `
        <article class="book-card">
          <div>
            <span class="ekadasi-month">${c.badge}</span>
            <h4 style="margin-top:0.45rem;">${c.title}</h4>
            <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${c.preview}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" onclick="window._openVigrahaEvent(${idx});"><i class="fa-solid fa-book-open"></i> Read Full Archive</button>
          </div>
        </article>
      `).join('');
      window._openVigrahaEvent = (idx) => openNotebookReader(eventsCards[idx].badge, eventsCards[idx].title, 'Source: 4.விக்ரஹ வழிபாடு', eventsCards[idx].body, eventsCards[idx].url || '');
    }
  }

  window.switchSravanamTab = function (id, btn) {
    document.querySelectorAll('.sr-panel').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`sr-panel-${id}`)?.classList.remove('hidden');
    document.querySelectorAll('.sr-subtab').forEach((b) => b.classList.remove('active'));
    const targetBtn = btn || document.querySelector(`.sr-subtab[data-sr-tab="${id}"]`);
    targetBtn?.classList.add('active');
    if (getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() !== 'en') setTimeout(() => applyUiTranslations(true), 20);
  };

  function renderJagatSakshiVideos() {
    const grid = document.getElementById('js-videos-grid');
    const all = window.NOTEBOOK_ARCHIVE?.jagatSakshiVideos || [];
    if (!grid) return;
    const q = (document.getElementById('js-video-search')?.value || '').trim().toLowerCase();
    const list = q ? all.filter((v) => v.label.toLowerCase().includes(q)) : all;
    grid.innerHTML = list.map((v) => `
      <a href="${v.url}" target="_blank" rel="noopener" class="bhajan-link-card">
        <span><i class="fa-brands fa-youtube text-amber"></i> ${v.label}</span>
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `).join('') || '<p style="color:var(--text-dim);">No YouTube lectures match your filter.</p>';
  }

  function renderSravanamArchive() {
    const nb = window.NOTEBOOK_ARCHIVE;
    if (!nb) return;

    const cantosEl = document.getElementById('sr-panel-tamil-cantos');
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';
    if (cantosEl && nb.tamilCantos) {
      cantosEl.innerHTML = `
        <h3><i class="fa-solid fa-book-bible text-amber"></i> ${isTamil ? 'தமிழ் ஸ்ரீமத் பாகவதம் ஸ்கந்தங்கள் &amp; ISKCON Tamil Gita வகுப்புகள்' : 'Srimad-Bhagavatam Cantos &amp; ISKCON Gita Classes'}</h3>
        <div class="cards-grid-3" style="margin-top:1rem;">
          ${nb.tamilCantos.map((c, idx) => `
            <article class="book-card">
              <div>
                <span class="ekadasi-month">5. Sravanam &bull; Bhagavatam LMS</span>
                <h4 style="margin-top:0.45rem;">${c.title}</h4>
                <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;">${(c.notes || []).slice(0, 3).join(' • ').slice(0, 140)}...</p>
              </div>
              <div class="resource-btn-row" style="margin-top:0.5rem;">
                <button type="button" class="btn btn-primary btn-sm" onclick="window._openTamilCanto(${idx});"><i class="fa-solid fa-book-open"></i> Read Excerpts (${c.notes.length})</button>
              </div>
            </article>
          `).join('')}
        </div>`;
      window._openTamilCanto = (idx) => {
        const c = nb.tamilCantos[idx];
        const linksText = (c.links || []).map((l) => `• ${l.label}: ${l.url}`).join('\n');
        openNotebookReader('5. Sravanam • Bhagavatam', c.title, `Source: 5. Sravanam\\ISKCON\\${c.title}.one`, c.notes.join('\n\n') + (linksText ? `\n\nLMS Links:\n${linksText}` : ''), c.links?.[0]?.url || '');
      };
    }

    renderJagatSakshiVideos();

    const nectarEl = document.getElementById('sr-panel-prabhupada-nectar');
    if (nectarEl && nb.prabhupadaNectar) {
      nectarEl.innerHTML = `
        <h3>${TILAK_SVG} Srila Prabhupada Nectar &amp; Direct Vedabase Lecture Links</h3>
        <div class="two-col-grid" style="margin-top:1rem;">
          <div>
            <h4>Stories, Offerings &amp; Class Notes (<code>SRILA PRABHUPADA.one</code> &amp; <code>general.one</code>)</h4>
            <ul class="compact-ul" style="margin-top:0.5rem;">
              ${(nb.prabhupadaNectar.topics || []).slice(0, 24).map((t) => `<li>${t}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>Direct PrabhupadaBooks &amp; Audio Portals</h4>
            <div class="bhajan-links-grid" style="margin-top:0.5rem;">
              ${(nb.prabhupadaNectar.links || []).map((l) => `
                <a href="${l.url}" target="_blank" rel="noopener" class="bhajan-link-card">
                  <span><i class="fa-solid fa-circle-play text-amber"></i> ${l.label}</span>
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              `).join('')}
            </div>
          </div>
        </div>`;
    }

    const idxEl = document.getElementById('sr-panel-books-index');
    if (idxEl && nb.srilaPrabhupadaOneFiles) {
      idxEl.innerHTML = `
        <h3><i class="fa-solid fa-book text-amber"></i> Complete Catalog of All ${nb.srilaPrabhupadaOneFiles.length} Book Chapters under <code>5. Sravanam\\SRILA PRABHUPADA Books</code></h3>
        <div class="cards-grid-3" style="margin-top:1rem;">
          ${nb.srilaPrabhupadaOneFiles.map((f) => `
            <div class="bhajan-link-card" style="cursor:default;">
              <span><i class="fa-solid fa-book-open text-amber"></i> ${f}</span>
            </div>
          `).join('')}
        </div>`;
    }
  }

  const ISKCON_LINKED_FEATURES = [
    {
      title: '108-Bead Japa Counter & Mala',
      desc: 'Chant 16 daily rounds offline with Srila Prabhupada solo & group Japa audio, Tanpura drone, and 7-day history.',
      icon: 'beads',
      grad: 'drop-mantra',
      btn: 'Open Japa Counter',
      action: "navigateToSection('maha-mantra');"
    },
    {
      title: 'Sri Siksastakam & 84+ Japa Pages',
      desc: 'Lord Chaitanya Mahaprabhu’s 8 golden verses, 10 offenses (Dasaparadha), Formidable Foe & Magic Chant.',
      icon: 'fa-scroll',
      grad: 'drop-home',
      btn: 'Open Japa Library',
      action: "navigateToSection('maha-mantra'); setTimeout(function(){ switchMahaMantraTab('siksastakam'); }, 80);"
    },
    {
      title: 'ISKCON Vaisnava Calendar & Panchanga',
      desc: 'Live Gaurabda Panchanga, Ekadasi fasting alerts, Parana times & 186 Vaishnava Acharya appearance/disappearance days.',
      icon: 'fa-calendar-days',
      grad: 'drop-ekadasi',
      btn: 'Open Vaisnava Calendar',
      action: "navigateToSection('ekadasi'); setTimeout(function(){ switchVrTab('today'); document.getElementById('vaisnava-reminder-panel')?.scrollIntoView({behavior:'smooth'}); }, 80);"
    },
    {
      title: '4,044 World Cities GPS Picker',
      desc: 'Compute exact Ekadasi & sunrise/sunset timings for any ISKCON center worldwide via GPS or city search.',
      icon: 'fa-earth-asia',
      grad: 'drop-sravanam',
      btn: 'Select ISKCON City',
      action: 'openVrLocationSetupModal(false);'
    },
    {
      title: '27 Ekadasi Kathas & ISKCON Prasadam',
      desc: 'Full Vrat Kathas, Anukalpa Ekadasi Prasadam recipes, restricted & allowed ingredients, and fasting science.',
      icon: 'fa-utensils',
      grad: 'drop-tulasi',
      btn: 'Open Ekadasi & Prasadam',
      action: "navigateToSection('ekadasi'); setTimeout(function(){ openEkadasiModal(0); }, 80);"
    },
    {
      title: 'Sri Tulasi Arati & 12-Part Tilak',
      desc: 'Daily Tulasi worship checklist, Namo Namah Tulasi song, Pranam mantra, Tulasi Maharani Darshan & 12 Tilak mantras.',
      icon: 'tulasi',
      grad: 'drop-tulasi',
      btn: 'Open Tulasi Arati',
      action: "navigateToSection('tulasi-arati');"
    },
    {
      title: 'Home Deity Worship & Naivedyam',
      desc: 'Sri Radha Krishna Darshan, Srila Prabhupada, Gauranga, Krishna & Pancha-Tattva Pranam mantras for Bhoga offering.',
      icon: 'radha-krishna',
      grad: 'drop-vigraha',
      btn: 'Open Vigraha Puja',
      action: "navigateToSection('vigraha-puja');"
    },
    {
      title: 'Kartika Damodara Puja & Astakam',
      desc: 'Traditional ghee lamp offering guide and all 8 verses of Sri Damodarastakam sung every Kartika in ISKCON temples.',
      icon: 'fa-fire-flame-curved',
      grad: 'drop-mantra',
      btn: 'Open Damodara Puja',
      action: "navigateToSection('vigraha-puja'); setTimeout(function(){ switchVigrahaTab('damodara'); }, 80);"
    },
    {
      title: 'ISKCON Temples & Janmashtami',
      desc: 'ISKCON Vrindavan, Chennai ECR, Sri Mayapur, Puri Janmashtami & Vyasa Puja schedules & Nava Tirupathi notes.',
      icon: 'iskcon-vrindavan',
      grad: 'drop-iskcon',
      btn: 'View ISKCON Temples',
      action: "navigateToSection('vigraha-puja'); setTimeout(function(){ switchVigrahaTab('temples'); }, 80);"
    },
    {
      title: 'Customize App Icon & App Name',
      desc: 'Personalize the app icon and app name to ISKCON Chennai, Radha Krishna, Srila Prabhupada, Tulasi, or your own photo.',
      icon: 'fa-sliders',
      grad: 'drop-vigraha',
      btn: 'Change Icon & Name',
      action: 'openAppCustomizeModal();'
    },
    {
      title: 'Srila Prabhupada Books (104 Chapters)',
      desc: 'Bhagavad-gita As It Is, Srimad-Bhagavatam, Caitanya-caritamrta, Nectar of Devotion & 85 devotional lectures.',
      icon: 'gita',
      grad: 'drop-sravanam',
      btn: 'Open Sacred Library',
      action: "navigateToSection('sravanam');"
    },
    {
      title: 'Temple Kirtanam & Arati Songbook',
      desc: 'Mangala Arati (Gurvastakam), Guru Puja, Gaura Arati, Narasimha Pranama, Jaya Radha Madhava & Bhajan audio.',
      icon: 'kirtan',
      grad: 'drop-kirtanam',
      btn: 'Open Kirtanam',
      action: "navigateToSection('kirtanam');"
    },
    {
      title: '316+ Languages, Export (.ICS) & Share',
      desc: 'Switch interface language across 316+ global languages, export Vaisnava Calendar to Google/Apple (.ICS), or share.',
      icon: 'fa-language',
      grad: 'drop-ekadasi',
      btn: 'Language & Export',
      action: 'openLanguageDialog();'
    }
  ];

  const ISKCON_GLOBAL_PORTALS = [
    { label: 'ISKCON Official Website (iskcon.org)', url: 'https://www.iskcon.org/' },
    { label: 'ISKCON Centers & Temples Directory Worldwide', url: 'https://centers.iskcon.org/' },
    { label: 'ISKCON Sri Mayapur Chandrodaya Mandir', url: 'https://www.mayapur.com/' },
    { label: 'Temple of the Vedic Planetarium (TOVP Mayapur)', url: 'https://tovp.org/' },
    { label: 'ISKCON Vrindavan — Sri Krishna Balarama Mandir', url: 'https://www.iskconvrindavan.com/' },
    { label: 'ISKCON Chennai (Akkarai ECR)', url: 'https://iskconchennai.org/' },
    { label: 'Bhaktivedanta Vedabase (Srila Prabhupada Books)', url: 'https://vedabase.io/' },
    { label: 'PrabhupadaBooks.com (Original Books & Lectures)', url: 'https://prabhupadabooks.com/' },
    { label: 'Vanipedia & Vaniquotes (Srila Prabhupada Teachings)', url: 'https://vaniquotes.org/wiki/Category:Prabhupada%27s_Analogies' },
    { label: 'ISKCON Desire Tree (Audio, E-books & Media)', url: 'https://www.iskcondesiretree.com/' },
    { label: 'ISKCON Desire Tree E-books Library', url: 'http://www.ebooks.iskcondesiretree.info/' },
    { label: 'Mayapur.TV (Live Temple Darshan & Kirtan)', url: 'https://mayapur.tv/' },
    { label: 'ISKCON News (Global Community Updates)', url: 'https://iskconnews.org/' },
    { label: 'ISKCON Television India (ITV)', url: 'http://www.iskcontelevisionindia.com/' },
    { label: 'Hare Krishna Tube (Devotional Videos)', url: 'http://harekrishnatube.com/' },
    { label: 'Vaishnava Calendar Downloads (GCal / Gaurabda)', url: 'http://www.vaisnavacalendar.info/calendar-file-downloads' },
    { label: 'Bhaktivedanta Book Trust (BBT)', url: 'https://www.bbt.org/' },
    { label: 'Food for Life Global (ISKCON Prasadam Relief)', url: 'https://ffl.org/' }
  ];

  function renderIskconHub() {
    const overviewEl = document.getElementById('iskcon-overview-panel');
    if (overviewEl) {
      overviewEl.innerHTML = `
        <div class="card-panel">
          <h4><i class="fa-solid fa-dharmachakra text-amber"></i> The Seven Purposes of ISKCON (1966)</h4>
          <ol class="compact-ol" style="margin-top:0.5rem;">
            <li>To systematically propagate spiritual knowledge to society at large and educate all peoples in the techniques of spiritual life.</li>
            <li>To propagate a consciousness of Krishna (God), as revealed in Bhagavad-gita and Srimad-Bhagavatam.</li>
            <li>To bring the members of the Society together with each other and nearer to Krishna, the prime entity.</li>
            <li>To teach and encourage the sankirtana movement, congregational chanting of the holy name of God, as revealed by Lord Sri Chaitanya Mahaprabhu.</li>
            <li>To erect for the members and for society at large a holy place of transcendental pastimes dedicated to the personality of Krishna.</li>
            <li>To bring the members closer together for the purpose of teaching a simpler, more natural way of life.</li>
            <li>With a view towards achieving the aforementioned purposes, to publish and distribute periodicals, magazines, books and other writings.</li>
          </ol>
        </div>
        <div class="card-panel">
          <h4><i class="fa-solid fa-shield-halved text-amber"></i> Four Regulative Principles &amp; Sadhana</h4>
          <ul class="compact-ul" style="margin-top:0.5rem;">
            <li><strong>1. No Meat Eating:</strong> Vegetarian prasadam only (no meat, fish, or eggs).</li>
            <li><strong>2. No Intoxication:</strong> Avoid alcohol, tobacco, caffeine, and all intoxicants.</li>
            <li><strong>3. No Gambling:</strong> Honest livelihood and peaceful mind free from speculation.</li>
            <li><strong>4. No Illicit Sex:</strong> Purity of body, mind, and sacred family life.</li>
            <li><strong>Daily Vow:</strong> Minimum <strong>16 rounds</strong> of Hare Krishna Maha Mantra Japa daily on Tulasi beads, studying Srila Prabhupada’s books, and honoring Krishna Prasadam.</li>
          </ul>
          <div class="resource-btn-row" style="margin-top:0.75rem;">
            <button type="button" class="btn btn-primary btn-sm" onclick="navigateToSection('maha-mantra');"><i class="fa-solid fa-circle-dot"></i> Start 16 Rounds</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="navigateToSection('sravanam');"><i class="fa-solid fa-book-open"></i> Read Prabhupada Books</button>
          </div>
        </div>
        <div class="card-panel">
          <h4><i class="fa-solid fa-clock text-amber"></i> ISKCON Daily Temple Program</h4>
          <ul class="compact-ul" style="margin-top:0.5rem;">
            <li><strong>4:30 AM:</strong> Mangala Arati &amp; Nrsimha Prayers <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('kirtanam');">Sing</button></li>
            <li><strong>5:00 AM:</strong> Tulasi Arati &amp; Parikrama <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('tulasi-arati');">Open</button></li>
            <li><strong>5:15 AM:</strong> Japa Meditation Period <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('maha-mantra');">Chant</button></li>
            <li><strong>7:15 AM:</strong> Sringar Darshan &amp; Guru Puja <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('vigraha-puja');">Puja</button></li>
            <li><strong>8:00 AM:</strong> Srimad-Bhagavatam Class <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('sravanam');">Read</button></li>
            <li><strong>7:00 PM:</strong> Sandhya / Gaura Arati &amp; Bhagavad-gita <button type="button" class="btn btn-outline btn-sm" style="padding:1px 7px;font-size:0.7rem;" onclick="navigateToSection('kirtanam');">Arati</button></li>
          </ul>
        </div>`;
    }

    const featuresEl = document.getElementById('iskcon-linked-features-grid');
    if (featuresEl) {
      featuresEl.innerHTML = ISKCON_LINKED_FEATURES.map((f) => `
        <article class="iskcon-feature-card">
          <div>
            <div class="iskcon-feature-card-head">
              <span class="iskcon-feature-icon ${f.grad}">${renderSymbolIconHtml(f.icon)}</span>
              <h4 style="margin:0;font-size:0.96rem;">${f.title}</h4>
            </div>
            <p style="font-size:0.83rem;color:var(--text-muted);margin-top:0.5rem;">${f.desc}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" onclick="${f.action}"><i class="fa-solid fa-arrow-right"></i> ${f.btn}</button>
          </div>
        </article>
      `).join('');
    }

    const portalsEl = document.getElementById('iskcon-global-portals-grid');
    if (portalsEl) {
      portalsEl.innerHTML = ISKCON_GLOBAL_PORTALS.map((p) => `
        <a href="${p.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid fa-globe text-amber"></i> ${p.label}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      `).join('');
    }

    const nb = window.NOTEBOOK_ARCHIVE;
    const cardsEl = document.getElementById('iskcon-cards');
    const linksEl = document.getElementById('iskcon-links-grid');
    if (cardsEl) {
      cardsEl.innerHTML = `
        <div class="card-panel">
          <h4><i class="fa-solid fa-dharmachakra text-amber"></i> ISKCON Archive Highlights &amp; Calendars</h4>
          <ul class="compact-ul">
            <li><strong>Calendars:</strong> Mayapur Calendar &amp; Built-in Live Gaurabda Panchanga (4,044 Cities)</li>
            <li><strong>Scripture &amp; Audio:</strong> Prabhupada's Analogies (Vaniquotes), Nityam Bhagavata Sevaya PDFs, Mathura Vasi Mataji Kirtans</li>
            <li><strong>Devotional Pastime Games:</strong> Krishna Lila Interactive Archive (<code>Break_the_matki</code>, <code>Grab_the_pot</code>, <code>find_the_way</code>)</li>
            <li><strong>Root Note Status:</strong> ${nb ? nb.jaiJegannathNotice : 'Encrypted legacy archive preserved'}</li>
          </ul>
        </div>
        <div class="card-panel">
          <h4><i class="fa-brands fa-whatsapp text-amber"></i> Share With WhatsApp Picture Preview</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1rem;">
            Configured with 1200&times;630 &amp; 600&times;600 Open Graph JPEG cards (<code>og-preview.jpg</code>) so WhatsApp displays Sri Chaitanya Mahaprabhu's sacred picture preview automatically.
          </p>
          <button type="button" class="btn btn-primary btn-sm" onclick="shareOnWhatsApp();">
            <i class="fa-brands fa-whatsapp"></i> Share Portal on WhatsApp
          </button>
        </div>
        <div class="card-panel">
          <h4><i class="fa-brands fa-android text-amber"></i> Install App (Chrome PWA &amp; Android APK)</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1rem;">
            Install directly in Chrome Desktop / Android or download standalone offline <strong>Sri_Chaitanya_Mahaprabhu.apk</strong>.
          </p>
          <div class="resource-btn-row">
            <button type="button" class="btn btn-primary btn-sm" onclick="if(typeof handlePwaInstallClick==='function'){handlePwaInstallClick(event);}"><i class="fa-solid fa-cloud-arrow-down"></i> Install via Chrome</button>
            <a href="Sri_Chaitanya_Mahaprabhu.apk" download="Sri_Chaitanya_Mahaprabhu.apk" onclick="return downloadOfflineApk(event, this);" class="btn btn-outline btn-sm"><i class="fa-brands fa-android"></i> Download APK</a>
          </div>
        </div>`;
    }
    if (linksEl && nb && nb.jaiSubadraLinks) {
      linksEl.innerHTML = nb.jaiSubadraLinks.map((l) => `
        <a href="${l.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid fa-arrow-up-right-from-square text-amber"></i> ${l.label}</span>
          <i class="fa-solid fa-external-link"></i>
        </a>
      `).join('');
    }
  }

  function renderDarshan() {
    const marquee = document.getElementById('darshan-marquee-track');
    if (marquee) {
      const chips = DARSHAN_GALLERY.map((d) => `
        <button type="button" class="darshan-chip" onclick="openLightbox('${d.src}', '${d.title.replace(/'/g, "\\'")}', '${d.sub.replace(/'/g, "\\'")}')">
          <img src="${d.src}" alt="${d.title}">
          <span>${d.title}</span>
        </button>
      `).join('');
      marquee.innerHTML = chips + chips;
    }

    const gallery = document.getElementById('darshan-gallery-grid');
    if (gallery) {
      const heading = gallery.previousElementSibling?.querySelector('h3');
      if (heading) {
        heading.innerHTML = `<i class="fa-solid fa-images text-amber"></i> Sacred ISKCON Deity Darshan Gallery (${DARSHAN_GALLERY.length})`;
      }
      gallery.innerHTML = DARSHAN_GALLERY.map((d) => `
        <div class="darshan-card" onclick="openLightbox('${d.src}', '${d.title.replace(/'/g, "\\'")}', '${d.sub.replace(/'/g, "\\'")}')">
          <img src="${d.src}" alt="${d.title}" loading="lazy">
          <div class="darshan-card-body">
            <strong>${d.title}</strong>
            <small>${d.sub}</small>
          </div>
        </div>
      `).join('');
    }
  }

  // =========================================================================
  // 5. VIGRAHA SUBTABS, LIGHTBOX, UNIVERSAL SEARCH & WHATSAPP SHARE
  // =========================================================================
  window.switchVigrahaTab = function (id, btn) {
    document.querySelectorAll('.vigraha-panel').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`vigraha-${id}`)?.classList.remove('hidden');
    document.querySelectorAll('#vigraha-puja .subtab-btn').forEach((b) => b.classList.remove('active'));
    btn?.classList.add('active');
    if (getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() !== 'en') setTimeout(() => applyUiTranslations(true), 20);
  };

  window.switchMahaMantraTab = function (id, btn) {
    document.querySelectorAll('.mm-panel').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`mm-panel-${id}`)?.classList.remove('hidden');
    document.querySelectorAll('.mm-subtab').forEach((b) => b.classList.remove('active'));
    const targetBtn = btn || document.querySelector(`.mm-subtab[data-mm-tab="${id}"]`);
    targetBtn?.classList.add('active');
    if (getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() !== 'en') setTimeout(() => applyUiTranslations(true), 20);
  };

  const VEDIC_VERSES_EN = [
    { ref: 'Kali-santarana Upanishad', verse: 'iti sodasakam namnam kali-kalmasa-nasanam | nata parataro paya sarva-vedesu drsyate ||', meaning: 'These sixteen words (Hare Krishna Hare Krishna Krishna Krishna Hare Hare / Hare Rama Hare Rama Rama Rama Hare Hare) are especially meant for counteracting the ill effects of Kali-yuga. No better means is seen in all the Vedas.' },
    { ref: 'Brhan-naradiya Purana', verse: 'harer nama harer nama harer namaiva kevalam | kalau nasty eva nasty eva nasty eva gatir anyatha ||', meaning: 'In this age of Kali there is no other way, no other way, no other way for self-realization than chanting the holy name, chanting the holy name, chanting the holy name of Lord Hari.' },
    { ref: 'Caitanya-caritamrta (Adi 7.73-74)', verse: 'krsna-mantra haite habe samsara-mocana | nama vinu kali-kale nahi ara dharma ||', meaning: 'By chanting the Hare Krishna mantra one easily attains liberation from material existence. In the age of Kali there is no religious principle other than chanting the Holy Name; this is the essence of all Vedic mantras.' },
    { ref: 'Bhagavad-gita 9.14 & 10.25', verse: 'satatam kirtayanto mam... | yajnanam japa-yajno \'smi', meaning: 'Always chanting My glories, endeavoring with great determination, great souls perpetually worship Me with devotion. Of all sacrifices I am the chanting of the holy names (japa-yajna).' },
    { ref: 'Srimad-Bhagavatam 1.1.14', verse: 'apannah samsrtim ghoram yan-nama vivaso grnan | tatah sadyo vimucyeta yad bibheti svayam bhayam ||', meaning: 'Living beings who are entangled in the complicated meshes of birth and death can be freed immediately by even unconsciously chanting the holy name of Krishna, which is feared by fear personified.' },
    { ref: 'Srimad-Bhagavatam 6.2.14 & 6.2.18', verse: 'sanketyam parihasyam va... | ajnanad athava jnanat...', meaning: 'Whether chanted helplessly, jokingly, or without knowing its full glory, the Holy Name burns away all sinful reactions just as fire reduces dry grass to ashes.' },
    { ref: 'Srimad-Bhagavatam 6.3.22-23 (Ajamila)', verse: 'namoccarana-mahatmyam hareh pasyata putrakah | ajamilo \'pi yenaiva mrtyu-pasad amucyata ||', meaning: 'See the supreme power of chanting the holy name of Lord Hari: simply by calling his son Narayana at death, even Ajamila was saved from the ropes of Yamaraja.' },
    { ref: 'Srimad-Bhagavatam 6.3.29 & 31-32', verse: 'tasmat sankirtanam visnor jagan-mangalam amhasam', meaning: 'Therefore, congregational chanting of the holy names of Lord Vishnu is the most auspicious activity in the entire universe; it uproots even grave sins and purifies the heart.' },
    { ref: 'Srimad-Bhagavatam 12.3.51-52', verse: 'kaler dosa-nidhe rajan asti hy eko mahan gunah | kirtanad eva krsnasya mukta-sangah param vrajet ||', meaning: 'Whatever result was obtained in Satya-yuga by meditation, in Treta-yuga by sacrifices, and in Dvapara-yuga by temple worship is easily obtained in Kali-yuga simply by chanting the Hare Krishna Maha Mantra.' }
  ];

  const JAPA_LINKS_EN = [
    'How to Chant Japa Video Guide (LMS)',
    'How to Chant Japa Video (Cloud)',
    'Hare Krishna Maha Mantra Video',
    'Sri Siksastakam Audio',
    'Divine Hare Krishna Maha Mantra Audio',
    'Blissful Hare Krishna Maha Mantra Audio',
    'HH Lokanath Swami — Hare Krishna Kirtan',
    'Agnidev Das — Hare Krishna Kirtan 1',
    'Agnidev Das — Hare Krishna Kirtan 2',
    'Join Online Session / Quiz / Library Orientation'
  ];

  let currentMmCat = 'all';
  function renderMahaMantraArchive() {
    const archive = window.MAHA_MANTRA_ARCHIVE;
    if (!archive) return;
    const isTamil = getEffectiveLangCode().split(/[-_]/)[0].toLowerCase() === 'ta';

    const linksEl = document.getElementById('mm-tamil-links');
    if (linksEl && archive.tamilLinks) {
      linksEl.innerHTML = archive.tamilLinks.map((l, idx) => `
        <a href="${l.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid fa-circle-play text-amber"></i> ${isTamil ? l.label : (JAPA_LINKS_EN[idx] || l.label)}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      `).join('');
    }

    const introEl = document.getElementById('mm-siksastaka-english-intro');
    if (introEl && archive.siksastakamEnglishIntro) {
      introEl.textContent = archive.siksastakamEnglishIntro;
    }

    const sikEl = document.getElementById('mm-siksastakam-grid');
    if (sikEl && archive.siksastakamTamil) {
      sikEl.innerHTML = archive.siksastakamTamil.map((s) => {
        const eng = archive.siksastakamEnglish?.find((e) => e.verse === s.verse);
        if (isTamil) {
          return `
          <div class="card-panel" style="padding:1rem;">
            <span class="ekadasi-month">ஸ்லோகம் ${s.verse} &bull; Verse ${s.verse}</span>
            <pre style="white-space:pre-wrap;font-family:inherit;font-weight:800;color:var(--gold-dark);margin:0.5rem 0;line-height:1.55;">${s.sanskrit}</pre>
            <p style="font-size:0.8rem;color:var(--text-dim);margin-bottom:0.45rem;"><strong>பதம் வாரியான பொருள்:</strong> ${s.words}</p>
            <p style="font-size:0.86rem;color:var(--text-main);margin-bottom:0.6rem;"><strong>விளக்கம்:</strong> ${s.meaning}</p>
            ${eng ? `<div class="english-siksastaka-box"><strong>English (Srila Prabhupada):</strong> ${eng.text}</div>` : ''}
          </div>`;
        }
        return `
        <div class="card-panel" style="padding:1rem;">
          <span class="ekadasi-month">Verse ${s.verse}</span>
          ${eng?.iast ? `<p style="font-weight:800;color:var(--gold-dark);margin:0.55rem 0;line-height:1.55;font-style:italic;">${eng.iast}</p>` : ''}
          ${eng ? `<div class="english-siksastaka-box"><strong>Translation (Srila Prabhupada):</strong> ${eng.text}</div>` : ''}
        </div>`;
      }).join('');
    }

    const vEl = document.getElementById('mm-tamil-verses-grid');
    if (vEl && archive.tamilVerses) {
      const versesList = isTamil ? archive.tamilVerses : VEDIC_VERSES_EN;
      vEl.innerHTML = versesList.map((v) => `
        <div class="card-panel" style="padding:1rem;">
          <span class="ekadasi-month">${v.ref}</span>
          <p style="font-weight:800;color:var(--gold-dark);margin:0.5rem 0;font-size:0.86rem;line-height:1.5;">${v.verse}</p>
          <p style="font-size:0.84rem;color:var(--text-muted);">${v.meaning}</p>
        </div>
      `).join('');
    }

    const countEl = document.getElementById('mm-articles-tab-count');
    const allBtnEl = document.getElementById('mm-cat-all-btn');
    if (archive.englishArticles) {
      if (countEl) countEl.textContent = archive.englishArticles.length;
      if (allBtnEl) allBtnEl.textContent = `All (${archive.englishArticles.length})`;
    }

    const engMediaEl = document.getElementById('mm-english-media-links');
    if (engMediaEl && archive.englishMediaLinks) {
      engMediaEl.innerHTML = archive.englishMediaLinks.map((l) => {
        const icon = l.type === 'audio' ? 'fa-headphones' : l.type === 'video' ? 'fa-circle-play' : 'fa-globe';
        return `
        <a href="${l.url}" target="_blank" rel="noopener" class="bhajan-link-card">
          <span><i class="fa-solid ${icon} text-amber"></i> ${l.label}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>`;
      }).join('');
    }

    const darshanEl = document.getElementById('mm-darshan-grid');
    if (darshanEl && archive.darshanPhotos) {
      darshanEl.innerHTML = archive.darshanPhotos.map((d, idx) => `
        <div class="darshan-card" onclick="openLightbox('${d.img}', '${d.title.replace(/'/g, "\\'")}', 'Extracted from 1.MAHA MANTRA\\\\MAHA MANTRA.one')">
          <img src="${d.img}" alt="${d.title}" loading="lazy">
          <div class="darshan-card-body"><strong>Altar Darshan #${idx + 1}</strong><small>Sri Sri Radha Govindji &amp; Gaura-Nitai</small></div>
        </div>
      `).join('');
    }

    const bannersEl = document.getElementById('mm-banners-grid');
    if (bannersEl) {
      const baseGuides = [
        { img: 'images/maha-mantra/tamil-howto-chant.jpg', title: 'How to Chant (Step-by-Step)', sub: 'Step-by-step Japa Mala meditation guide' },
        { img: 'images/maha-mantra/tamil-no-mala.jpg', title: 'Japa Without Mala (Finger Chart)', sub: '12 finger joints x 9 = 108 beads (1 Mala)' },
        ...(archive.banners || []).map((b) => ({ img: b.img, title: b.title, sub: 'MAHA MANTRA.one Quote & Banner' }))
      ];
      bannersEl.innerHTML = baseGuides.map((g) => `
        <div class="darshan-card" onclick="openLightbox('${g.img}', '${g.title.replace(/'/g, "\\'")}', '${g.sub.replace(/'/g, "\\'")}')">
          <img src="${g.img}" alt="${g.title}" loading="lazy">
          <div class="darshan-card-body"><strong>${g.title}</strong><small>${g.sub}</small></div>
        </div>
      `).join('');
    }

    renderMmArticles();
  }

  let activeBookState = { key: 'formidable', pages: [], idx: 0 };
  window.openBookViewer = function (bookKey, startIdx = 0) {
    const archive = window.MAHA_MANTRA_ARCHIVE;
    if (!archive) return;
    const isFormidable = bookKey === 'formidable';
    const pages = isFormidable ? archive.formidableFoePages : archive.magicChantPages;
    if (!pages || !pages.length) return;
    activeBookState = { key: bookKey, pages, idx: Math.max(0, Math.min(startIdx, pages.length - 1)) };

    document.getElementById('book-viewer-badge').textContent = isFormidable ? 'Booklet (24 Spreads)' : 'Illustrated Comic (14 Pages)';
    document.getElementById('book-viewer-title').textContent = isFormidable ? 'The Formidable Foe' : 'The Magic Chant';
    document.getElementById('book-viewer-sub').textContent = isFormidable
      ? 'Sri Srimad Gour Govinda Swami Maharaja — Gopal Jiu Publications'
      : 'ISKCON Desire Tree — Instructive Story (Moral: Greed vs Contentment)';
    renderBookViewerPage();
    document.getElementById('book-viewer-modal')?.classList.remove('hidden');
  };

  function renderBookViewerPage() {
    const { pages, idx } = activeBookState;
    const page = pages[idx];
    if (!page) return;
    const imgEl = document.getElementById('book-viewer-img');
    if (imgEl) imgEl.src = page.img;
    document.getElementById('book-viewer-counter').textContent = `${page.label} (${idx + 1} / ${pages.length})`;
    const prevBtn = document.getElementById('book-prev-btn');
    const nextBtn = document.getElementById('book-next-btn');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === pages.length - 1;
  }

  window.flipBookPage = function (delta) {
    const next = activeBookState.idx + delta;
    if (next < 0 || next >= activeBookState.pages.length) return;
    activeBookState.idx = next;
    renderBookViewerPage();
  };

  window.closeBookViewer = function () {
    document.getElementById('book-viewer-modal')?.classList.add('hidden');
  };

  function renderMmArticles() {
    const grid = document.getElementById('mm-articles-grid');
    const archive = window.MAHA_MANTRA_ARCHIVE;
    if (!grid || !archive || !archive.englishArticles) return;
    const q = (document.getElementById('mm-article-search')?.value || '').trim().toLowerCase();
    const list = archive.englishArticles.filter((a) => {
      const matchCat = currentMmCat === 'all' || a.category === currentMmCat;
      const matchQ = !q || a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    grid.innerHTML = list.map((a) => {
      const idx = archive.englishArticles.indexOf(a);
      const preview = a.body.slice(0, 175).replace(/\s+/g, ' ') + (a.body.length > 175 ? '...' : '');
      return `
        <article class="book-card">
          <div>
            <span class="ekadasi-month">${a.category}</span>
            <h4 style="margin-top:0.45rem;">${a.title}</h4>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;">${preview}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" onclick="openArticleModal(${idx});"><i class="fa-solid fa-book-open"></i> Read Full Article</button>
          </div>
        </article>
      `;
    }).join('') || '<p style="grid-column:1/-1;text-align:center;color:var(--text-dim);">No articles match your search.</p>';
  }

  window.openArticleModal = function (index) {
    const a = window.MAHA_MANTRA_ARCHIVE?.englishArticles?.[index];
    if (!a) return;
    const modal = document.getElementById('article-reader-modal');
    if (!modal) return;
    document.getElementById('reader-modal-badge').textContent = a.category || '1. HARE KRISHNA MAHA MANTRA';
    document.getElementById('reader-modal-title').textContent = a.title;
    document.getElementById('reader-modal-source').textContent = `Source: ${a.source}`;
    document.getElementById('reader-modal-body').textContent = a.body;
    const actionsEl = document.getElementById('reader-modal-actions');
    if (actionsEl) {
      let html = '';
      if (a.bookKey) {
        const label = a.bookKey === 'formidable' ? 'Open 24-Spread Booklet Reader' : 'Open 14-Page Comic Story';
        html += `<button type="button" class="btn btn-primary btn-sm" onclick="closeArticleModal(); openBookViewer('${a.bookKey}', 0);"><i class="fa-solid fa-book-open"></i> ${label}</button>`;
      }
      if (a.url) {
        html += `<a href="${a.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Original Source</a>`;
      }
      actionsEl.innerHTML = html;
      actionsEl.classList.toggle('hidden', !html);
    }
    modal.classList.remove('hidden');
  };

  window.closeArticleModal = function () {
    document.getElementById('article-reader-modal')?.classList.add('hidden');
  };

  window.openLightbox = function (src, title, sub) {
    const modal = document.getElementById('darshan-lightbox');
    if (!modal) return;
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-title').textContent = title || '';
    document.getElementById('lightbox-sub').textContent = sub || '';
    modal.classList.remove('hidden');
  };
  window.closeLightbox = function () {
    document.getElementById('darshan-lightbox')?.classList.add('hidden');
  };

  window.downloadOfflineApk = async function (event, btnEl) {
    if (window.location.protocol === 'file:') {
      return true;
    }
    if (event && event.preventDefault) event.preventDefault();

    const triggerEl = btnEl || (event && event.currentTarget);
    if (triggerEl && triggerEl.dataset.downloading === '1') return false;
    const originalHtml = triggerEl ? triggerEl.innerHTML : '';

    const setStatus = (html) => {
      if (triggerEl) triggerEl.innerHTML = html;
    };

    try {
      if (triggerEl) {
        triggerEl.dataset.downloading = '1';
        triggerEl.style.pointerEvents = 'none';
      }
      setStatus('<i class="fa-solid fa-spinner fa-spin"></i> Preparing APK...');

      // Prefer direct APK when hosted on a server without Cloudflare's 25 MiB per-file limit
      try {
        const headRes = await fetch('./Sri_Chaitanya_Mahaprabhu.apk', { method: 'HEAD', cache: 'no-store' });
        const contentType = (headRes.headers.get('content-type') || '').toLowerCase();
        const contentLength = Number(headRes.headers.get('content-length') || 0);
        if (headRes.ok && !contentType.includes('text/html') && contentLength > 1000000) {
          const directLink = document.createElement('a');
          directLink.href = './Sri_Chaitanya_Mahaprabhu.apk';
          directLink.download = 'Sri_Chaitanya_Mahaprabhu.apk';
          document.body.appendChild(directLink);
          directLink.click();
          directLink.remove();
          return false;
        }
      } catch (_) {}

      const manifestRes = await fetch('./apk-parts/manifest.json?t=' + Date.now(), { cache: 'no-store' });
      if (!manifestRes.ok) throw new Error('APK manifest not found');
      const manifest = await manifestRes.json();
      const parts = Array.isArray(manifest.parts) ? manifest.parts : [];
      if (!parts.length) throw new Error('No APK parts listed');

      const totalBytes = Number(manifest.totalBytes || 0);
      const versionSuffix = manifest.buildId ? '?v=' + encodeURIComponent(manifest.buildId) : '';
      const chunks = [];
      let loadedBytes = 0;

      for (let i = 0; i < parts.length; i++) {
        const partUrl = './apk-parts/' + parts[i] + versionSuffix;
        const partRes = await fetch(partUrl, { cache: 'no-store' });
        if (!partRes.ok) throw new Error('Failed to fetch ' + parts[i]);
        const buf = await partRes.arrayBuffer();
        chunks.push(buf);
        loadedBytes += buf.byteLength;
        const pct = totalBytes > 0
          ? Math.min(99, Math.round((loadedBytes / totalBytes) * 100))
          : Math.round(((i + 1) / parts.length) * 100);
        setStatus(`<i class="fa-solid fa-spinner fa-spin"></i> Downloading APK (${pct}%)`);
      }

      if (totalBytes > 0 && loadedBytes !== totalBytes) {
        throw new Error(`Size mismatch (${loadedBytes} / ${totalBytes})`);
      }

      setStatus('<i class="fa-solid fa-box-archive"></i> Saving APK...');
      const apkBlob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
      const blobUrl = URL.createObjectURL(apkBlob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = manifest.filename || 'Sri_Chaitanya_Mahaprabhu.apk';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      alert('Unable to download Sri_Chaitanya_Mahaprabhu.apk right now: ' + (err && err.message ? err.message : 'Network error'));
    } finally {
      if (triggerEl) {
        triggerEl.dataset.downloading = '0';
        triggerEl.style.pointerEvents = '';
        triggerEl.innerHTML = originalHtml;
      }
    }
    return false;
  };

  window.shareOnWhatsApp = function () {
    const shareUrl = window.location.protocol.startsWith('http') && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1')
      ? window.location.href
      : PORTAL_URL;
    const text = `Hare Krishna! 🙏\nExplore *SRI CHAITANYA MAHAPRABHU* (Bhakti Yoga) — 108-Bead HARE KRISHNA MAHA MANTRA Japa Counter, 27 Ekadasi Guides, Tamil & English Tulasi Arati, Vigraha Puja, Srila Prabhupada Books, Bhajans & Sacred Darshan:\n\n${shareUrl}`;

    if (navigator.share) {
      navigator.share({
        title: 'SRI CHAITANYA MAHAPRABHU | Bhakti Yoga',
        text: 'Hare Krishna! Explore HARE KRISHNA MAHA MANTRA Japa Counter, 27 Ekadasi Guides, Tulasi Arati, Vigraha Puja & Sacred Darshan.',
        url: shareUrl
      }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  };

  function initUniversalSearch() {
    const input = document.getElementById('universal-search-input');
    const marquee = document.getElementById('universal-search-marquee');
    const clearBtn = document.getElementById('universal-search-clear');
    const dropdown = document.getElementById('universal-search-dropdown');
    const resultsBox = document.getElementById('universal-search-results');
    if (!input || !dropdown || !resultsBox) return;

    const index = [
      { cat: '1. HARE KRISHNA MAHA MANTRA', title: '108-Bead Japa Mala Counter & Vishnu Nama Calculation', target: 'maha-mantra' },
      { cat: '1. HARE KRISHNA MAHA MANTRA', title: 'The Formidable Foe (24-Spread Book — Gour Govinda Swami)', target: 'maha-mantra', mmSubtab: 'posters', openBook: 'formidable' },
      { cat: '1. HARE KRISHNA MAHA MANTRA', title: 'The Magic Chant (14-Page Illustrated Story — ISKCON Desire Tree)', target: 'maha-mantra', mmSubtab: 'posters', openBook: 'magic' },
      { cat: '3. Tulasi Arati', title: 'Sri Tulasi Arati Slokas & Step-by-Step Guide', target: 'tulasi-arati' },
      { cat: '4. Vigraha Puja', title: 'Naivedyam Offering Mantras, Damodara Puja & Daily Worship', target: 'vigraha-puja' },
      { cat: '7. ISKCON', title: 'ISKCON 7 Purposes, Four Regulative Principles & Daily Temple Program', target: 'iskcon' },
      { cat: '7. ISKCON', title: 'Sacred Deity Darshan Gallery & Android APK', target: 'iskcon' },
      ...ISKCON_LINKED_FEATURES.map((f) => ({ cat: '7. ISKCON', title: `${f.title} — ${f.desc}`, target: 'iskcon' })),
      ...ISKCON_GLOBAL_PORTALS.map((p) => ({ cat: '7. ISKCON', title: `ISKCON Portal: ${p.label}`, target: 'iskcon' })),
      ...EKADASI_LIST.map((e) => ({ cat: '2. Ekadasi', title: `${e.name} — ${e.month}`, target: 'ekadasi' })),
      ...SRAVANAM_BOOKS.map((b) => ({ cat: '5. Sravanam', title: b.title, target: 'sravanam' })),
      ...KIRTANAM_SONGS.map((k) => ({ cat: '6. Kirtanam', title: k.title, target: 'kirtanam' })),
      ...ITG_BHAJAN_LINKS.map((l) => ({ cat: '6. Kirtanam', title: l.label, target: 'kirtanam' })),
      ...(window.MAHA_MANTRA_ARCHIVE?.siksastakamEnglish || []).map((e) => ({ cat: '1. HARE KRISHNA MAHA MANTRA', title: `Siksastaka Verse ${e.verse}: ${e.text.slice(0, 70)}...`, target: 'maha-mantra', mmSubtab: 'siksastakam' })),
      ...(window.MAHA_MANTRA_ARCHIVE?.englishMediaLinks || []).map((l) => ({ cat: '1. HARE KRISHNA MAHA MANTRA', title: `Media Link: ${l.label}`, target: 'maha-mantra', mmSubtab: 'english-articles' })),
      ...(window.MAHA_MANTRA_ARCHIVE?.englishArticles || []).map((a, idx) => ({ cat: '1. HARE KRISHNA MAHA MANTRA', title: a.title, target: 'maha-mantra', mmSubtab: 'english-articles', articleIdx: idx })),
      ...(window.NOTEBOOK_ARCHIVE?.jagatSakshiVideos || []).map((v) => ({ cat: '5. Sravanam', title: `Video: ${v.label}`, target: 'sravanam', srSubtab: 'jagat-sakshi' })),
      ...(window.NOTEBOOK_ARCHIVE?.tamilCantos || []).map((c) => ({ cat: '5. Sravanam', title: `Bhagavatam Class: ${c.title}`, target: 'sravanam', srSubtab: 'tamil-cantos' })),
      ...(window.NOTEBOOK_ARCHIVE?.srilaPrabhupadaOneFiles || []).map((b) => ({ cat: '5. Sravanam', title: `Book Chapter: ${b}`, target: 'sravanam', srSubtab: 'books-index' })),
      ...(window.NOTEBOOK_ARCHIVE?.jaiSubadraLinks || []).map((l) => ({ cat: '7. ISKCON', title: `ISKCON Link: ${l.label}`, target: 'iskcon' })),
      ...(window.UPDATE_LIBRARY?.japaBoxTracks || []).map((t) => ({ cat: '1. HARE KRISHNA MAHA MANTRA', title: t.title, target: 'maha-mantra', mmSubtab: 'japa-box' })),
      ...(window.UPDATE_LIBRARY?.gitaSlokas || []).map((g) => ({ cat: '5. Sravanam', title: `Gita ${g.chapter}.${g.verse} — ${g.title}`, target: 'sravanam', srSubtab: 'gita-108' })),
      ...(window.UPDATE_TEXTS?.stotrams || []).map((s, idx) => ({ cat: '4. Vigraha Puja', title: `Stotram/Prayer: ${s.title}`, target: 'vigraha-puja', vgSubtab: 'stotrams', updStotramIdx: idx })),
      ...(window.UPDATE_TEXTS?.iskconFaqs || []).map((f, idx) => ({ cat: '5. Sravanam', title: `ISKCON FAQ: ${f.title}`, target: 'sravanam', srSubtab: 'iskcon-faq', updFaqIdx: idx })),
      ...(window.UPDATE_TEXTS?.gitaDailyArticles || []).map((gd, idx) => ({ cat: '5. Sravanam', title: `GitaDaily: ${gd.title}`, target: 'sravanam', srSubtab: 'gita-daily', updGdIdx: idx })),
      ...(window.UPDATE_TEXTS?.spiritualScientistArticles || []).map((tss, idx) => ({ cat: '5. Sravanam', title: `The Spiritual Scientist: ${tss.title}`, target: 'sravanam', srSubtab: 'spiritual-scientist', updTssIdx: idx })),
      ...(window.UPDATE_TEXTS?.radheshyamDasDiscourses || []).map((rsd, idx) => ({ cat: '5. Sravanam', title: `Radheshyam Das Discourse: ${rsd.title}`, target: 'sravanam', srSubtab: 'radheshyam-das', updRsdIdx: idx })),
      ...(window.UPDATE_TEXTS?.bhajanLyrics || []).map((b) => ({ cat: '6. Kirtanam', title: `Bhajan: ${b.title}`, target: 'kirtanam' })),
      ...(window.UPDATE_LIBRARY?.liveChannels || []).map((c) => ({ cat: '7. ISKCON', title: `Live: ${c.title}`, target: 'iskcon', scrollId: 'iskcon-live-media-panel' })),
      ...(window.UPDATE_LIBRARY?.krishnaStores || []).map((s) => ({ cat: '7. ISKCON', title: `Store: ${s.label}`, target: 'iskcon', scrollId: 'iskcon-live-media-panel' })),
      ...(window.UPDATE_LIBRARY?.stickerPacks || []).map((sp) => ({ cat: '7. ISKCON', title: `Sticker Pack: ${sp.title} (${(sp.stickers || []).length} WebP)`, target: 'iskcon', scrollId: 'iskcon-update-galleries-panel' })),
      ...(window.UPDATE_LIBRARY?.localAudioCollections || []).map((lc) => ({ cat: lc.pillar === 'kirtanam' ? '6. Kirtanam' : lc.pillar === 'stotrams' ? '4. Vigraha Puja' : '5. Sravanam', title: `Local Audio Archive: ${lc.title}`, target: lc.pillar === 'kirtanam' ? 'kirtanam' : lc.pillar === 'stotrams' ? 'vigraha-puja' : 'sravanam', scrollId: lc.pillar === 'kirtanam' ? 'kirtanam-update-player' : lc.pillar === 'stotrams' ? 'vigraha-stotrams' : 'sr-panel-audio-library' })),
      ...(window.UPDATE_LIBRARY?.appsCatalog || []).map((a) => ({ cat: a.category, title: `App: ${a.name} (${a.id})`, target: 'iskcon', scrollId: 'iskcon-update-apps-panel' }))
    ];

    window._handleSearchPick = function (i) {
      const m = window._lastSearchMatches?.[i];
      if (!m) return;
      navigateToSection(m.target);
      if (m.mmSubtab) switchMahaMantraTab(m.mmSubtab);
      if (m.srSubtab) switchSravanamTab(m.srSubtab);
      if (m.vgSubtab) switchVigrahaTab(m.vgSubtab);
      if (m.scrollId) setTimeout(() => document.getElementById(m.scrollId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      if (typeof m.articleIdx === 'number') setTimeout(() => openArticleModal(m.articleIdx), 120);
      if (typeof m.updStotramIdx === 'number' && typeof window.openUpdateStotram === 'function') setTimeout(() => window.openUpdateStotram(m.updStotramIdx), 120);
      if (typeof m.updFaqIdx === 'number' && typeof window.openUpdateFaq === 'function') setTimeout(() => window.openUpdateFaq(m.updFaqIdx), 120);
      if (typeof m.updGdIdx === 'number' && typeof window.openGitaDailyArticle === 'function') setTimeout(() => window.openGitaDailyArticle(m.updGdIdx), 120);
      if (typeof m.updTssIdx === 'number' && typeof window.openSpiritualScientistArticle === 'function') setTimeout(() => window.openSpiritualScientistArticle(m.updTssIdx), 120);
      if (typeof m.updRsdIdx === 'number' && typeof window.openRadheshyamDasArticle === 'function') setTimeout(() => window.openRadheshyamDasArticle(m.updRsdIdx), 120);
      if (m.openBook) setTimeout(() => openBookViewer(m.openBook, 0), 120);
      document.getElementById('universal-search-dropdown')?.classList.add('hidden');
    };

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      marquee?.classList.toggle('is-hidden', q.length > 0 || document.activeElement === input);
      clearBtn?.classList.toggle('hidden', q.length === 0);
      if (!q) {
        dropdown.classList.add('hidden');
        return;
      }
      const matches = index.filter((item) => item.title.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)).slice(0, 12);
      window._lastSearchMatches = matches;
      resultsBox.innerHTML = matches.length
        ? matches.map((m, idx) => `
          <button type="button" class="search-res-item" onclick="window._handleSearchPick(${idx});">
            <span class="search-res-badge">${m.cat}</span>
            <span>${m.title}</span>
          </button>
        `).join('')
        : '<div style="padding:0.75rem;text-align:center;color:var(--text-dim);font-size:0.85rem;">No matching teachings found.</div>';
      dropdown.classList.remove('hidden');
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', () => marquee?.classList.add('is-hidden'));
    input.addEventListener('blur', () => { if (!input.value.trim()) marquee?.classList.remove('is-hidden'); });
    clearBtn?.addEventListener('click', () => { input.value = ''; runSearch(); input.focus(); });

    // Microphone Voice Search (Universal Search Bar + Section Search Inputs)
    function attachVoiceSearch(btn, targetInput, onChangeFn) {
      if (!btn || !targetInput) return;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      let recognition = null;
      let listening = false;

      function stopListening() {
        listening = false;
        btn.classList.remove('is-listening');
        const ic = btn.querySelector('i');
        if (ic) ic.className = 'fa-solid fa-microphone';
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!SpeechRec) {
          showAppToast('Voice search is not supported in this browser; please type or use keyboard mic.');
          targetInput.focus();
          return;
        }
        if (listening && recognition) {
          try { recognition.stop(); } catch (_) {}
          stopListening();
          return;
        }
        try {
          recognition = new SpeechRec();
          const eff = typeof getEffectiveLangCode === 'function' ? getEffectiveLangCode() : 'en';
          const langMap = {
            en: 'en-IN', ta: 'ta-IN', hi: 'hi-IN', te: 'te-IN',
            kn: 'kn-IN', ml: 'ml-IN', bn: 'bn-IN', mr: 'mr-IN',
            gu: 'gu-IN', pa: 'pa-IN', or: 'or-IN', sa: 'sa-IN'
          };
          const baseCode = eff.split(/[-_]/)[0].toLowerCase();
          recognition.lang = eff.includes('-') ? eff : (langMap[baseCode] || 'en-US');
          recognition.interimResults = true;
          recognition.maxAlternatives = 1;

          recognition.onstart = () => {
            listening = true;
            btn.classList.add('is-listening');
            const ic = btn.querySelector('i');
            if (ic) ic.className = 'fa-solid fa-microphone-lines';
            if (targetInput === input) marquee?.classList.add('is-hidden');
            showAppToast('Listening... speak your search');
          };
          recognition.onresult = (evt) => {
            let spoken = '';
            for (let i = 0; i < evt.results.length; i++) {
              spoken += evt.results[i][0].transcript;
            }
            targetInput.value = spoken.trim();
            targetInput.focus();
            if (typeof onChangeFn === 'function') onChangeFn();
            else targetInput.dispatchEvent(new Event('input', { bubbles: true }));
          };
          recognition.onerror = (evt) => {
            stopListening();
            if (evt.error === 'not-allowed' || evt.error === 'service-not-allowed') {
              showAppToast('Microphone permission denied. Please allow mic access in browser settings.');
            } else if (evt.error === 'no-speech') {
              showAppToast('No speech detected. Tap the mic and try again.');
            } else {
              showAppToast('Voice search unavailable right now. Please type to search.');
            }
          };
          recognition.onend = () => {
            stopListening();
          };
          recognition.start();
        } catch (_) {
          stopListening();
          showAppToast('Could not start voice search. Please type to search.');
        }
      });
    }

    const universalMicBtn = document.getElementById('universal-search-mic');
    attachVoiceSearch(universalMicBtn, input, runSearch);

    // Also provide voice mic on section search bars
    document.querySelectorAll('.search-input-wrap input[type="text"]').forEach((secInput) => {
      const wrap = secInput.closest('.search-input-wrap');
      if (!wrap || wrap.querySelector('.section-search-mic')) return;
      const micBtn = document.createElement('button');
      micBtn.type = 'button';
      micBtn.className = 'section-search-mic';
      micBtn.title = 'Voice Search';
      micBtn.setAttribute('aria-label', 'Voice Search');
      micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
      wrap.appendChild(micBtn);
      attachVoiceSearch(micBtn, secInput);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#universal-search-wrapper')) dropdown.classList.add('hidden');
    });

    document.addEventListener('keydown', (e) => {
      const bv = document.getElementById('book-viewer-modal');
      if (bv && !bv.classList.contains('hidden')) {
        if (e.key === 'ArrowRight') { e.preventDefault(); flipBookPage(1); return; }
        if (e.key === 'ArrowLeft') { e.preventDefault(); flipBookPage(-1); return; }
        if (e.key === 'Escape') { closeBookViewer(); return; }
      }
      if (e.key === 'Escape') {
        closeVrLocationSetupModal(false);
        closeVrStartupAlertModal();
        closeVrExportModal();
        closeAppCustomizeModal();
        const shareM = document.getElementById('ekadasi-share-modal');
        if (shareM && !shareM.classList.contains('hidden')) {
          closeEkadasiShareSheet();
          return;
        }
        const langScr = document.getElementById('interface-language-screen');
        if (langScr && !langScr.classList.contains('hidden')) {
          closeLanguageDialog();
          return;
        }
        const ekFs = document.getElementById('ekadasi-fullscreen-view');
        if (ekFs && !ekFs.classList.contains('hidden')) {
          closeEkadasiFullscreen();
          return;
        }
        closeArticleModal();
        closeLightbox();
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        input.focus();
      } else if (e.key === ' ' && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(document.activeElement.tagName)) {
        const mm = document.getElementById('maha-mantra');
        if (mm && !mm.classList.contains('page-section-hidden')) {
          e.preventDefault();
          incrementJapaBead();
        }
      }
    });
  }

  // =========================================================================
  // 5B. CUSTOMIZE APP ICON & APP NAME PREFERENCE
  // =========================================================================
  const DEFAULT_APP_NAME = 'SRI CHAITANYA MAHAPRABHU';
  const DEFAULT_APP_SUB = 'Bhakti Yoga';
  const DEFAULT_APP_ICON = 'icons/icon-192.png';
  const CUSTOM_NAME_KEY = 'scm_custom_app_name';
  const CUSTOM_SUB_KEY = 'scm_custom_app_sub';
  const CUSTOM_ICON_KEY = 'scm_custom_app_icon';

  const APP_ICON_PRESETS = [
    { id: 'default', label: 'Sri Chaitanya Emblem', src: 'icons/icon-192.png' },
    { id: 'iskcon-chennai', label: 'ISKCON Chennai Temple', src: 'icons/iskcon-chennai-icon.png' },
    { id: 'iskcon-vrindavan', label: 'ISKCON Vrindavan', src: 'icons/iskcon-vrindavan-icon.png' },
    { id: 'radha-krishna', label: 'Sri Radha Krishna', src: 'icons/radha-krishna-icon.png' },
    { id: 'chanting-beads', label: 'Chanting Beads', src: 'icons/chanting-beads-icon.png' },
    { id: 'prabhupada-chanting', label: 'Srila Prabhupada Chanting', src: 'icons/prabhupada-chanting-icon.png' },
    { id: 'prabhupada-vyasasana', label: 'Srila Prabhupada Vyasasana', src: 'icons/prabhupada-vyasasana-icon.png' },
    { id: 'tulasi-exact', label: 'Exact Tulasi Plant', src: 'icons/tulasi-exact-icon.png' },
    { id: 'tulasi-devi', label: 'Tulasi Maharani Devi', src: 'icons/tulasi-maharani-icon.png' },
    { id: 'bhagavad-gita', label: 'Bhagavad-gita As It Is', src: 'icons/bhagavad-gita-icon.png' },
    { id: 'hare-krishna-kirtan', label: 'Hare Krishna Kirtan', src: 'icons/hare-krishna-kirtan-icon.png' },
    { id: 'mahaprabhu', label: 'Chaitanya Mahaprabhu', src: 'images/chaitanya-mahaprabhu.jpg' }
  ];

  let customModalDraft = { name: DEFAULT_APP_NAME, sub: DEFAULT_APP_SUB, icon: DEFAULT_APP_ICON };
  let dynamicManifestBlobUrl = null;

  function getSavedAppIdentity() {
    let name = DEFAULT_APP_NAME;
    let sub = DEFAULT_APP_SUB;
    let icon = DEFAULT_APP_ICON;
    try {
      name = (localStorage.getItem(CUSTOM_NAME_KEY) || '').trim() || DEFAULT_APP_NAME;
      sub = (localStorage.getItem(CUSTOM_SUB_KEY) || '').trim() || DEFAULT_APP_SUB;
      icon = (localStorage.getItem(CUSTOM_ICON_KEY) || '').trim() || DEFAULT_APP_ICON;
    } catch (_) {}
    return { name, sub, icon };
  }

  function updateDynamicManifestAndFavicon(name, icon) {
    const isCustom = name !== DEFAULT_APP_NAME || icon !== DEFAULT_APP_ICON;
    const resolvedIcon = icon.startsWith('data:')
      ? icon
      : new URL(icon, window.location.href).href;

    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((lnk) => {
      if (!lnk.dataset.origHref) lnk.dataset.origHref = lnk.getAttribute('href') || '';
      lnk.setAttribute('href', isCustom ? resolvedIcon : lnk.dataset.origHref);
    });

    const appNameMeta = document.querySelector('meta[name="application-name"]');
    const appleTitleMeta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appNameMeta) appNameMeta.setAttribute('content', name);
    if (appleTitleMeta) appleTitleMeta.setAttribute('content', name);

    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink && window.Blob && window.URL && window.location.protocol !== 'file:') {
      if (!manifestLink.dataset.origHref) manifestLink.dataset.origHref = manifestLink.getAttribute('href') || 'manifest.webmanifest';
      if (dynamicManifestBlobUrl) {
        try { URL.revokeObjectURL(dynamicManifestBlobUrl); } catch (_) {}
        dynamicManifestBlobUrl = null;
      }
      if (!isCustom) {
        manifestLink.setAttribute('href', manifestLink.dataset.origHref);
      } else {
        const iconType = resolvedIcon.includes('.jpg') || resolvedIcon.includes('image/jpeg') ? 'image/jpeg' : 'image/png';
        const customManifest = {
          id: 'sri-chaitanya-mahaprabhu-bhakti',
          name,
          short_name: name.slice(0, 24),
          description: 'Gaudiya Vaishnava Bhakti Portal: 108-Bead HARE KRISHNA MAHA MANTRA Japa Counter, 27 Ekadasi Guides, Tulasi Arati, Vigraha Puja, Srila Prabhupada Books & Kirtanam.',
          start_url: new URL('./index.html', window.location.href).href,
          scope: new URL('./', window.location.href).href,
          display: 'standalone',
          background_color: '#fffdf8',
          theme_color: '#d97706',
          icons: [
            { src: resolvedIcon, sizes: '192x192', type: iconType, purpose: 'any' },
            { src: resolvedIcon, sizes: '512x512', type: iconType, purpose: 'any' }
          ]
        };
        const blob = new Blob([JSON.stringify(customManifest)], { type: 'application/manifest+json' });
        dynamicManifestBlobUrl = URL.createObjectURL(blob);
        manifestLink.setAttribute('href', dynamicManifestBlobUrl);
      }
    }
  }

  function applyCustomAppIdentity() {
    const { name, sub, icon } = getSavedAppIdentity();
    const isCustomName = name !== DEFAULT_APP_NAME;
    const isCustomSub = sub !== DEFAULT_APP_SUB;

    const brandImg = document.querySelector('#app-brand-icon img');
    if (brandImg) { brandImg.src = icon; brandImg.alt = name; }

    const brandTitleEl = document.getElementById('app-brand-title-text');
    if (brandTitleEl) {
      brandTitleEl.textContent = name;
      brandTitleEl.classList.toggle('no-i18n', isCustomName);
    }

    const brandSubEl = document.getElementById('app-brand-sub-text');
    if (brandSubEl) {
      brandSubEl.textContent = sub;
      brandSubEl.classList.toggle('no-i18n', isCustomSub);
    }

    const drawerIcon = document.getElementById('drawer-brand-icon');
    if (drawerIcon) { drawerIcon.src = icon; drawerIcon.alt = name; }
    const drawerTitle = document.getElementById('drawer-brand-title');
    if (drawerTitle) {
      drawerTitle.textContent = name;
      drawerTitle.classList.toggle('no-i18n', isCustomName);
    }

    const heroNameEl = document.getElementById('hero-app-name-text');
    if (heroNameEl) {
      heroNameEl.textContent = name;
      heroNameEl.classList.toggle('no-i18n', isCustomName);
    }

    const footerBrand = document.getElementById('footer-brand-title');
    if (footerBrand) {
      footerBrand.textContent = `${name} • Gaudiya Vaishnava ${sub}`;
      footerBrand.classList.toggle('no-i18n', isCustomName || isCustomSub);
    }

    const bannerIcon = document.getElementById('pwa-banner-app-icon');
    if (bannerIcon) bannerIcon.src = icon;
    const bannerTitle = document.getElementById('pwa-banner-title');
    if (bannerTitle) bannerTitle.textContent = `Install ${name}`;

    const chromeIcon = document.getElementById('chrome-install-app-icon');
    if (chromeIcon) chromeIcon.src = icon;
    const chromeName = document.getElementById('chrome-install-app-name');
    if (chromeName) chromeName.textContent = name;

    const newTitle = `${name} | ${sub}, HARE KRISHNA MAHA MANTRA, Ekadasi & Sravanam`;
    origDocTitle = newTitle;
    const effCode = typeof getEffectiveLangCode === 'function' ? getEffectiveLangCode() : 'en';
    const effBase = effCode.split(/[-_]/)[0].toLowerCase();
    document.title = effBase === 'en' ? newTitle : tr(newTitle);
    updateDynamicManifestAndFavicon(name, icon);
  }

  function renderAppIconPickerGrid() {
    const grid = document.getElementById('app-icon-picker-grid');
    if (!grid) return;
    const options = [...APP_ICON_PRESETS];
    if (customModalDraft.icon && !options.some((o) => o.src === customModalDraft.icon)) {
      options.unshift({ id: 'uploaded', label: 'My Custom Photo', src: customModalDraft.icon });
    }
    grid.innerHTML = options.map((opt) => {
      const selected = customModalDraft.icon === opt.src;
      return `
        <button type="button" class="app-icon-option ${selected ? 'selected' : ''}" onclick="selectCustomAppIcon('${opt.src.replace(/'/g, "\\'")}');">
          <img src="${opt.src}" alt="${opt.label}">
          <span>${opt.label}</span>
        </button>`;
    }).join('');
  }

  function syncAppCustomizePreview() {
    const pIcon = document.getElementById('custom-preview-icon');
    const pName = document.getElementById('custom-preview-name');
    const pSub = document.getElementById('custom-preview-sub');
    if (pIcon) pIcon.src = customModalDraft.icon || DEFAULT_APP_ICON;
    if (pName) pName.textContent = (customModalDraft.name || '').trim() || DEFAULT_APP_NAME;
    if (pSub) pSub.textContent = (customModalDraft.sub || '').trim() || DEFAULT_APP_SUB;
  }

  window.openAppCustomizeModal = function () {
    const saved = getSavedAppIdentity();
    customModalDraft = { ...saved };
    const nameInput = document.getElementById('custom-app-name-input');
    const subInput = document.getElementById('custom-app-sub-input');
    if (nameInput) {
      nameInput.value = saved.name;
      nameInput.oninput = () => {
        customModalDraft.name = nameInput.value;
        syncAppCustomizePreview();
      };
    }
    if (subInput) {
      subInput.value = saved.sub;
      subInput.oninput = () => {
        customModalDraft.sub = subInput.value;
        syncAppCustomizePreview();
      };
    }
    renderAppIconPickerGrid();
    syncAppCustomizePreview();
    document.getElementById('app-customize-modal')?.classList.remove('hidden');
  };

  window.closeAppCustomizeModal = function () {
    document.getElementById('app-customize-modal')?.classList.add('hidden');
  };

  window.pickPresetAppName = function (name) {
    customModalDraft.name = name;
    const nameInput = document.getElementById('custom-app-name-input');
    if (nameInput) nameInput.value = name;
    syncAppCustomizePreview();
  };

  window.selectCustomAppIcon = function (src) {
    customModalDraft.icon = src;
    renderAppIconPickerGrid();
    syncAppCustomizePreview();
  };

  window.handleCustomAppIconUpload = function (fileInput) {
    const file = fileInput?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 192;
          canvas.height = 192;
          const ctx = canvas.getContext('2d');
          const minDim = Math.min(img.width, img.height);
          const sx = Math.max(0, (img.width - minDim) / 2);
          const sy = Math.max(0, (img.height - minDim) / 2);
          ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, 192, 192);
          const dataUrl = canvas.toDataURL('image/png');
          customModalDraft.icon = dataUrl;
          renderAppIconPickerGrid();
          syncAppCustomizePreview();
          showAppToast('Custom icon ready! Click "Save & Apply" to set it.');
        } catch (_) {
          showAppToast('Could not process that image. Please choose another picture.');
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    fileInput.value = '';
  };

  window.saveCustomAppIdentity = function () {
    const finalName = (document.getElementById('custom-app-name-input')?.value || customModalDraft.name || '').trim() || DEFAULT_APP_NAME;
    const finalSub = (document.getElementById('custom-app-sub-input')?.value || customModalDraft.sub || '').trim() || DEFAULT_APP_SUB;
    const finalIcon = customModalDraft.icon || DEFAULT_APP_ICON;
    try {
      localStorage.setItem(CUSTOM_NAME_KEY, finalName);
      localStorage.setItem(CUSTOM_SUB_KEY, finalSub);
      localStorage.setItem(CUSTOM_ICON_KEY, finalIcon);
    } catch (_) {
      showAppToast('Image too large for storage — please pick a preset or smaller photo.');
      return;
    }
    applyCustomAppIdentity();
    closeAppCustomizeModal();
    showAppToast(`App updated to "${finalName}"!`);
  };

  window.resetCustomAppIdentity = function () {
    try {
      localStorage.removeItem(CUSTOM_NAME_KEY);
      localStorage.removeItem(CUSTOM_SUB_KEY);
      localStorage.removeItem(CUSTOM_ICON_KEY);
    } catch (_) {}
    customModalDraft = { name: DEFAULT_APP_NAME, sub: DEFAULT_APP_SUB, icon: DEFAULT_APP_ICON };
    const nameInput = document.getElementById('custom-app-name-input');
    const subInput = document.getElementById('custom-app-sub-input');
    if (nameInput) nameInput.value = DEFAULT_APP_NAME;
    if (subInput) subInput.value = DEFAULT_APP_SUB;
    renderAppIconPickerGrid();
    syncAppCustomizePreview();
    applyCustomAppIdentity();
    closeAppCustomizeModal();
    showAppToast('Restored default App Icon & App Name.');
  };

  // =========================================================================
  // 5C. GLOWING PUSHPA FLOWER BURST ON ANY ICON CLICK
  // =========================================================================
  function spawnGlowingFlowerBurst(originEl, evt) {
    if (!document.body) return;
    let cx = evt?.clientX || 0;
    let cy = evt?.clientY || 0;
    if (originEl && typeof originEl.getBoundingClientRect === 'function') {
      const r = originEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
      }
    }
    if (!cx && !cy) return;

    const burst = document.createElement('div');
    burst.className = 'pushpa-glow-burst';
    burst.style.left = `${cx}px`;
    burst.style.top = `${cy}px`;

    const lotusRingCount = 7;
    const satelliteLotusesHtml = Array.from({ length: lotusRingCount }, (_, idx) => {
      const angle = (idx / lotusRingCount) * Math.PI * 2 - Math.PI / 2 + (Math.random() * 0.24 - 0.12);
      const dist = 42 + (idx % 2) * 16 + Math.round(Math.random() * 8);
      const lx = Math.round(Math.cos(angle) * dist);
      const ly = Math.round(Math.sin(angle) * dist - 8);
      const ls = (0.58 + (idx % 3) * 0.12).toFixed(2);
      const lr = Math.round(Math.cos(angle) * 18);
      const ld = Math.round((idx % 3) * 45);
      return `<img src="icons/lotus-flower-glow.png" class="pushpa-lotus-satellite" style="--lx:${lx}px;--ly:${ly}px;--ls:${ls};--lr:${lr}deg;animation-delay:${ld}ms;" alt="" aria-hidden="true">`;
    }).join('');

    const petalColors = ['#f472b6', '#fb7185', '#fbcfe8', '#fde047', '#ec4899', '#f9a8d4', '#fbbf24', '#f43f5e'];
    const petalsHtml = petalColors.map((col, idx) => {
      const angle = (idx / petalColors.length) * Math.PI * 2 + (Math.random() * 0.22 - 0.11);
      const dist = 54 + Math.random() * 24;
      const px = Math.round(Math.cos(angle) * dist);
      const py = Math.round(Math.sin(angle) * dist - 14);
      const pr = Math.round((idx * 45) + 25);
      return `<svg class="pushpa-petal" style="--px:${px}px;--py:${py}px;--pr:${pr}deg;" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1C8.2 6.8 6 12.5 6.8 18.2c.6 4.4 2.8 7.6 5.2 8.8 2.4-1.2 4.6-4.4 5.2-8.8C18 12.5 15.8 6.8 12 1z" fill="${col}"/><path d="M12 3v22" stroke="#fff7ed" stroke-width="0.9" opacity="0.55"/></svg>`;
    }).join('');

    burst.innerHTML = `
      <span class="pushpa-glow-ring"></span>
      ${satelliteLotusesHtml}
      <img src="icons/lotus-flower-glow.png" class="pushpa-bloom-core" alt="" aria-hidden="true">
      ${petalsHtml}
    `;
    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 1260);
  }

  function initIconFlowerGlow() {
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      const iconMatch = target.closest(
        '.tab-icon-badge, .drawer-icon-box, .tile-front-icon, .action-icon-badge, .nav-popover-icon, .iskcon-feature-icon, .brand-crest, .showcase-header-icon, .app-icon-option, .tab-custom-img-icon, .tile-custom-img-icon, .inline-mini-icon, .inline-wide-beads-icon, .hero-tag-temple-icon, .pj-prabhupada-avatar, .japa-tap-bead-btn, .nav-tab-item, .nav-action-btn, .drawer-link, .tile-flip-card, .subpage-jump-chip, .showcase-icon-chip, .brand-customize-mini-btn, .universal-search-mic, .section-search-mic, .japa-beads-svg, .tulasi-plant-svg, .tilak-svg, i.fa-solid, i.fa-brands'
      );
      if (!iconMatch) return;
      const anchorIcon = iconMatch.querySelector('.tab-icon-badge, .drawer-icon-box, .tile-front-icon, .action-icon-badge, .nav-popover-icon, .iskcon-feature-icon, .japa-tap-beads-img, img, svg, i') || iconMatch;
      spawnGlowingFlowerBurst(anchorIcon, e);
    }, true);
  }

  // =========================================================================
  // 5D. COMPLETE UPDATE/ 98-APP SACRED LIBRARY, AUDIO DECKS & TEXT READERS
  // =========================================================================
  function asArr(v) {
    return Array.isArray(v) ? v : (v ? [v] : []);
  }

  function escHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escAttr(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

  // --- PRO AUDIO QUEUE, SPEED, SLEEP TIMER & CONTINUE LISTENING (BVKS / Transcend / Krsna) ---
  const proDockQueues = {};
  const proDockState = { speed: 1, sleepEndMs: 0, sleepTimerId: null, shuffle: false, repeat: false };

  function saveContinueListening(audioId, titleId, src, title, metaId, metaText, posSec) {
    try {
      localStorage.setItem('scm_continue_listening_v1', JSON.stringify({
        audioId, titleId, src, title, metaId, metaText, posSec: Math.floor(posSec || 0), savedAt: new Date().toLocaleTimeString()
      }));
    } catch (_) {}
  }

  window.resumeContinueListening = function () {
    try {
      const s = JSON.parse(localStorage.getItem('scm_continue_listening_v1') || 'null');
      if (!s || !s.src) return;
      if (s.audioId === 'sr-audio-el') navigateToSection('sravanam');
      else if (s.audioId === 'kr-audio-el') navigateToSection('kirtanam');
      else if (s.audioId === 'stotram-audio-el') { navigateToSection('vigraha-puja'); switchVigrahaTab('stotrams'); }
      else if (s.audioId === 'gita108-audio-el') { navigateToSection('sravanam'); switchSravanamTab('gita-108'); }
      playIntoAudioDock(s.audioId, s.titleId, s.src, s.title, s.metaId, s.metaText, s.posSec || 0);
    } catch (_) {}
  };

  window.stepAudioDockQueue = function (audioId, delta) {
    const q = proDockQueues[audioId];
    if (!q || !q.tracks.length) return;
    let nextIdx = q.idx + delta;
    if (proDockState.shuffle) {
      nextIdx = Math.floor(Math.random() * q.tracks.length);
    } else if (nextIdx >= q.tracks.length) {
      nextIdx = proDockState.repeat ? 0 : q.tracks.length - 1;
    } else if (nextIdx < 0) {
      nextIdx = 0;
    }
    const trk = q.tracks[nextIdx];
    if (!trk) return;
    q.idx = nextIdx;
    playIntoAudioDock(audioId, q.titleId, trk.url, trk.title, q.subId, q.sourceLabel);
  };

  window.setProAudioSpeed = function (audioId, spd) {
    proDockState.speed = Number(spd) || 1;
    const el = document.getElementById(audioId);
    if (el) el.playbackRate = proDockState.speed;
    showAppToast(`Playback speed set to ${proDockState.speed}x`);
  };

  window.setProAudioSleep = function (audioId, mins) {
    if (proDockState.sleepTimerId) {
      clearTimeout(proDockState.sleepTimerId);
      proDockState.sleepTimerId = null;
    }
    const m = Number(mins) || 0;
    if (m <= 0) {
      showAppToast('Sleep timer turned off');
      return;
    }
    proDockState.sleepTimerId = setTimeout(() => {
      const el = document.getElementById(audioId);
      if (el) el.pause();
      showAppToast(`Sleep timer finished (${m} min) — paused gracefully.`);
    }, m * 60 * 1000);
    showAppToast(`Sleep timer set for ${m} minutes`);
  };

  function buildProControlsBarHtml(audioId) {
    return `
      <div class="upd-pro-controls">
        <button type="button" class="btn btn-outline btn-sm" onclick="stepAudioDockQueue('${audioId}', -1);" title="Previous Track"><i class="fa-solid fa-backward-step"></i> Prev</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="stepAudioDockQueue('${audioId}', 1);" title="Next Track"><i class="fa-solid fa-forward-step"></i> Next</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="proDockState.shuffle=!proDockState.shuffle; this.classList.toggle('btn-primary', proDockState.shuffle); showAppToast(proDockState.shuffle?'Shuffle ON':'Shuffle OFF');" title="Shuffle"><i class="fa-solid fa-shuffle"></i></button>
        <button type="button" class="btn btn-outline btn-sm" onclick="proDockState.repeat=!proDockState.repeat; this.classList.toggle('btn-primary', proDockState.repeat); showAppToast(proDockState.repeat?'Repeat All ON':'Repeat All OFF');" title="Repeat Queue"><i class="fa-solid fa-repeat"></i></button>
        <select onchange="setProAudioSpeed('${audioId}', this.value);" aria-label="Playback Speed" style="padding:0.25rem 0.45rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);font-size:0.75rem;font-weight:700;">
          <option value="0.75">0.75x</option>
          <option value="1" selected>1.0x Speed</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2.0x</option>
        </select>
        <select onchange="setProAudioSleep('${audioId}', this.value);" aria-label="Sleep Timer" style="padding:0.25rem 0.45rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);font-size:0.75rem;font-weight:700;">
          <option value="0">Sleep: Off</option>
          <option value="10">Sleep: 10m</option>
          <option value="15">Sleep: 15m</option>
          <option value="30">Sleep: 30m</option>
          <option value="60">Sleep: 60m</option>
        </select>
      </div>`;
  }

  function buildContinueListeningBannerHtml() {
    try {
      const s = JSON.parse(localStorage.getItem('scm_continue_listening_v1') || 'null');
      if (!s || !s.src) return '';
      return `
        <div class="upd-continue-strip">
          <div>
            <span class="ekadasi-month"><i class="fa-solid fa-clock-rotate-left"></i> Continue Listening</span>
            <strong style="display:block;font-size:0.86rem;margin-top:0.2rem;">${escHtml(s.title)}</strong>
            <small style="color:var(--text-dim);">${escHtml(s.metaText || '')} • Saved at ${s.posSec || 0}s (${s.savedAt || ''})</small>
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="resumeContinueListening();"><i class="fa-solid fa-play"></i> Resume</button>
        </div>`;
    } catch (_) { return ''; }
  }

  function playIntoAudioDock(audioId, titleId, src, title, metaId, metaText, seekSec = 0) {
    const audio = document.getElementById(audioId);
    const tEl = document.getElementById(titleId);
    const mEl = metaId ? document.getElementById(metaId) : null;
    if (tEl) tEl.textContent = title || 'Playing Sacred Audio';
    if (mEl && metaText !== undefined) mEl.textContent = metaText;
    if (proDockQueues[audioId] && src) {
      const foundIdx = proDockQueues[audioId].tracks.findIndex((x) => x.url === src);
      if (foundIdx >= 0) proDockQueues[audioId].idx = foundIdx;
    }
    if (audio && src) {
      attachAudioSourceFallback(audio);
      audio.src = resolveAudioUrl(src);
      audio.playbackRate = proDockState.speed || 1;
      audio.onended = () => {
        if (proDockQueues[audioId]?.tracks?.length) window.stepAudioDockQueue(audioId, 1);
      };
      audio.ontimeupdate = () => {
        if (Math.floor(audio.currentTime) % 5 === 0) saveContinueListening(audioId, titleId, src, title, metaId, metaText, audio.currentTime);
      };
      audio.play().then(() => {
        if (seekSec > 1) { try { audio.currentTime = seekSec; } catch (_) {} }
      }).catch(() => {});
      saveContinueListening(audioId, titleId, src, title, metaId, metaText, seekSec);
    }
  }

  // --- 1. MAHA MANTRA: 24 JAPA BOX + 6 ACHARYA VOICES + JUSTCOUNTER PRO SUITE ---
  const DEFAULT_JUSTCOUNTER = {
    activeId: 'c_japa',
    statsTab: 'today',
    counters: [
      { id: 'c_japa', name: 'Hare Krishna Japa', count: 0, laps: 0, target: 108, step: 1, todayTotal: 0, monthTotal: 0, lifetimeTotal: 0 },
      { id: 'c_tulasi', name: 'Tulasi Pradakshina', count: 0, laps: 0, target: 4, step: 1, todayTotal: 0, monthTotal: 0, lifetimeTotal: 0 },
      { id: 'c_pranams', name: 'Dandavat Pranams', count: 0, laps: 0, target: 16, step: 1, todayTotal: 0, monthTotal: 0, lifetimeTotal: 0 }
    ],
    history: []
  };
  let jcState = JSON.parse(JSON.stringify(DEFAULT_JUSTCOUNTER));

  function loadLapState() {
    try {
      const s = JSON.parse(localStorage.getItem('scm_just_counter_pro_v2') || 'null');
      if (s && Array.isArray(s.counters) && s.counters.length) {
        jcState = s;
      }
    } catch (_) {}
  }
  function saveLapState() {
    try { localStorage.setItem('scm_just_counter_pro_v2', JSON.stringify(jcState)); } catch (_) {}
  }
  function getActiveJcCounter() {
    return jcState.counters.find((c) => c.id === jcState.activeId) || jcState.counters[0];
  }

  function refreshJcDom() {
    const c = getActiveJcCounter();
    const deck = document.getElementById('jc-deck-row');
    const cEl = document.getElementById('jc-count-val');
    const lEl = document.getElementById('jc-lap-val');
    const stEl = document.getElementById('jc-stats-cards');
    const histEl = document.getElementById('jc-history-list');
    const focusVal = document.getElementById('jc-focus-val');
    const focusSub = document.getElementById('jc-focus-sub');
    if (deck) {
      deck.innerHTML = jcState.counters.map((item) => `
        <button type="button" class="jc-counter-tab ${item.id === c.id ? 'active' : ''}" onclick="selectJustCounter('${escAttr(item.id)}');">
          <span>${escHtml(item.name)}</span>
          <small>(${item.count}/${item.target})</small>
        </button>
      `).join('');
    }
    if (cEl) cEl.textContent = `${c.count} / ${c.target}`;
    if (lEl) lEl.textContent = String(c.laps);
    if (focusVal) focusVal.textContent = String(c.count);
    if (focusSub) focusSub.textContent = `${c.name} • Target ${c.target} • Laps: ${c.laps}`;
    if (stEl) {
      const val = jcState.statsTab === 'today' ? (c.todayTotal || 0) : jcState.statsTab === 'month' ? (c.monthTotal || 0) : (c.lifetimeTotal || 0);
      const lbl = jcState.statsTab === 'today' ? 'Today' : jcState.statsTab === 'month' ? 'This Month' : 'Lifetime';
      stEl.innerHTML = `
        <div class="jc-stat-box"><strong>${val}</strong><small>${lbl} Taps</small></div>
        <div class="jc-stat-box"><strong>${c.laps}</strong><small>Completed Laps</small></div>
        <div class="jc-stat-box"><strong>${c.lifetimeTotal || 0}</strong><small>All-Time Total</small></div>
      `;
    }
    if (histEl) {
      histEl.innerHTML = (jcState.history || []).slice(0, 12).map((h) => `
        <div class="jc-history-row"><span><strong>${escHtml(h.name)}</strong> (${h.delta > 0 ? '+' : ''}${h.delta})</span><small>${escHtml(h.ts)}</small></div>
      `).join('') || '<div class="jc-history-row"><span>No logged increments yet — tap +1 or Focus Mode!</span></div>';
    }
  }

  window.selectJustCounter = function (id) {
    jcState.activeId = id;
    saveLapState();
    refreshJcDom();
  };
  window.setJustCounterStatsTab = function (tab, btn) {
    jcState.statsTab = tab;
    btn?.parentElement?.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
    btn?.classList.add('active');
    saveLapState();
    refreshJcDom();
  };
  window.addCustomJustCounter = function () {
    const name = prompt('New devotional counter name (e.g., Gita Verses, Gayatri, Parikrama):');
    if (!name || !name.trim()) return;
    const tgt = Math.max(1, parseInt(prompt('Lap target count (e.g., 108, 16, 10):', '108') || '108', 10) || 108);
    const id = 'c_' + Date.now();
    jcState.counters.push({ id, name: name.trim(), count: 0, laps: 0, target: tgt, step: 1, todayTotal: 0, monthTotal: 0, lifetimeTotal: 0 });
    jcState.activeId = id;
    saveLapState();
    refreshJcDom();
  };
  window.stepJustCounter = function (delta) {
    const c = getActiveJcCounter();
    const d = Number(delta) || 0;
    c.count += d;
    if (d > 0) {
      c.todayTotal = (c.todayTotal || 0) + d;
      c.monthTotal = (c.monthTotal || 0) + d;
      c.lifetimeTotal = (c.lifetimeTotal || 0) + d;
      jcState.history = [{ name: c.name, delta: d, ts: new Date().toLocaleTimeString() }, ...(jcState.history || [])].slice(0, 40);
    }
    if (c.count >= c.target) {
      c.count = c.count % c.target;
      c.laps += 1;
      if (navigator.vibrate) navigator.vibrate([50, 30, 70]);
    } else if (c.count < 0) {
      c.count = 0;
    }
    saveLapState();
    refreshJcDom();
  };
  window.resetJustCounter = function () {
    const c = getActiveJcCounter();
    c.count = 0; c.laps = 0;
    saveLapState();
    refreshJcDom();
  };
  window.setJustCounterTarget = function (t) {
    const c = getActiveJcCounter();
    c.target = Math.max(1, Number(t) || 108);
    c.count = Math.min(c.count, c.target - 1);
    saveLapState();
    refreshJcDom();
  };
  window.openJustCounterFocus = function () {
    let ov = document.getElementById('jc-focus-overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'jc-focus-overlay';
      ov.className = 'jc-focus-overlay';
      ov.innerHTML = `
        <div style="width:100%;display:flex;justify-content:space-between;align-items:center;max-width:520px;">
          <strong>JustCounter Focused Mode</strong>
          <button type="button" class="btn btn-outline btn-sm" onclick="closeJustCounterFocus();"><i class="fa-solid fa-xmark"></i> Exit Focus</button>
        </div>
        <div style="text-align:center;">
          <p id="jc-focus-sub" style="font-weight:800;margin-bottom:1rem;"></p>
          <button type="button" class="jc-focus-tap-zone" onclick="stepJustCounter(1);">
            <span id="jc-focus-val">0</span>
            <small>TAP ANYWHERE +1</small>
          </button>
        </div>
        <div style="display:flex;gap:0.65rem;">
          <button type="button" class="btn btn-outline" onclick="stepJustCounter(-1);"><i class="fa-solid fa-minus"></i> Undo -1</button>
          <button type="button" class="btn btn-outline" onclick="resetJustCounter();"><i class="fa-solid fa-rotate-left"></i> Reset</button>
        </div>`;
      document.body.appendChild(ov);
    }
    ov.classList.remove('hidden');
    refreshJcDom();
  };
  window.closeJustCounterFocus = function () {
    document.getElementById('jc-focus-overlay')?.classList.add('hidden');
  };
  window.exportJustCounterJson = function () {
    const blob = new Blob([JSON.stringify(jcState, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `JustCounter-Backup-${getTodayISO()}.json`;
    a.click();
    showAppToast('Exported JustCounter JSON backup!');
  };

  window.playJapaBoxMelody = function (idx) {
    const tracks = asArr(window.UPDATE_LIBRARY?.japaBoxTracks);
    const t = tracks[idx];
    if (!t) return;
    playIntoAudioDock('jababox-audio-el', 'jababox-now-title', t.audio, t.title, 'jababox-now-sub', 'Offline MP3 • com.hare.krishna.japa.box_2.0');
    document.querySelectorAll('.jababox-card').forEach((c, i) => c.classList.toggle('is-playing', i === idx));
  };

  window.useAcharyaJapaVoice = function (voiceId, trackUrl, voiceName) {
    if (typeof window.setPrabhupadaTrack === 'function') window.setPrabhupadaTrack(trackUrl);
    if (typeof window.setJapaSoundMode === 'function') window.setJapaSoundMode(voiceId);
    showAppToast(`Japa Voice switched to ${voiceName}`);
  };

  function renderMmJapaBoxPanel() {
    const panel = document.getElementById('mm-panel-japa-box');
    const lib = window.UPDATE_LIBRARY;
    if (!panel || !lib) return;
    loadLapState();
    const c = getActiveJcCounter();
    const voices = asArr(lib.japaVoices);
    const jbTracks = asArr(lib.japaBoxTracks);
    proDockQueues['jababox-audio-el'] = {
      titleId: 'jababox-now-title', subId: 'jababox-now-sub', sourceLabel: 'Hare Krishna Japa Box', idx: 0,
      tracks: jbTracks.map((t) => ({ title: t.title, url: t.audio }))
    };
    panel.innerHTML = `
      <div class="card-panel-head">
        <h3><i class="fa-solid fa-music text-amber"></i> 24 Hare Krishna Japa Box Melodies &amp; 6 Acharya Japa Voices</h3>
        <span class="pill-tag">100% Offline Audio</span>
      </div>

      <div class="upd-player-bar">
        <div class="upd-player-meta">
          <strong id="jababox-now-title">Select any Japa Box Melody or Acharya Voice below</strong>
          <small id="jababox-now-sub">Extracted from Hare Krishna Japa Box &amp; 6 Acharya Japa Apps</small>
        </div>
        <audio id="jababox-audio-el" controls loop preload="none"></audio>
        ${buildProControlsBarHtml('jababox-audio-el')}
      </div>

      <h4 class="mm-subsection-title"><i class="fa-solid fa-microphone-lines text-amber"></i> Switch Tap-to-Chant &amp; Continuous Japa Voice (${voices.length} Acharya Apps)</h4>
      <div class="cards-grid-3" style="margin:0.65rem 0 1.25rem;">
        ${voices.map((v) => {
          const tracks = asArr(v.tracks);
          return `
            <article class="book-card">
              <div>
                <span class="ekadasi-month">${escHtml(v.source)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(v.name)}</h4>
                <p style="font-size:0.78rem;color:var(--text-muted);margin-top:0.25rem;">${tracks.length} offline Maha Mantra chanting track(s)</p>
              </div>
              <div class="resource-btn-row" style="margin-top:0.5rem;">
                ${tracks.map((trUrl, ti) => `
                  <button type="button" class="btn btn-primary btn-sm" onclick="useAcharyaJapaVoice('${escAttr(v.id)}', '${escAttr(trUrl)}', '${escAttr(v.name)}'); playIntoAudioDock('jababox-audio-el', 'jababox-now-title', '${escAttr(trUrl)}', '${escAttr(v.name)} (Track ${ti + 1})', 'jababox-now-sub', 'Active Tap-to-Chant Voice');">
                    <i class="fa-solid fa-play"></i> Use Track ${ti + 1}
                  </button>
                `).join('')}
              </div>
            </article>`;
        }).join('')}
      </div>

      <div class="jc-pro-shell">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
          <div>
            <h4 style="margin:0;"><i class="fa-solid fa-stopwatch text-amber"></i> JustCounter Pro Suite (<code>just.nnkhire.justcounter_26.4</code>)</h4>
            <small style="color:var(--text-muted);">Active Count: <strong id="jc-count-val">${c.count} / ${c.target}</strong> &bull; Laps: <strong id="jc-lap-val">${c.laps}</strong></small>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">
            <select onchange="setJustCounterTarget(this.value);" aria-label="Counter Target" style="padding:0.35rem 0.6rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);font-weight:700;">
              <option value="108" ${c.target === 108 ? 'selected' : ''}>Target: 108</option>
              <option value="54" ${c.target === 54 ? 'selected' : ''}>Target: 54</option>
              <option value="16" ${c.target === 16 ? 'selected' : ''}>Target: 16</option>
              <option value="4" ${c.target === 4 ? 'selected' : ''}>Target: 4</option>
              <option value="1000" ${c.target === 1000 ? 'selected' : ''}>Target: 1000</option>
            </select>
            <button type="button" class="btn btn-primary btn-sm" onclick="stepJustCounter(1);"><i class="fa-solid fa-plus"></i> +1</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="stepJustCounter(-1);"><i class="fa-solid fa-minus"></i> -1</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="openJustCounterFocus();"><i class="fa-solid fa-expand"></i> Focus Mode</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="addCustomJustCounter();"><i class="fa-solid fa-plus"></i> New Counter</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="exportJustCounterJson();"><i class="fa-solid fa-download"></i> Backup</button>
            <button type="button" class="btn btn-outline btn-sm text-danger" onclick="resetJustCounter();"><i class="fa-solid fa-rotate-left"></i> Reset</button>
          </div>
        </div>
        <div class="jc-deck-row" id="jc-deck-row"></div>
        <div class="filter-chips" style="margin-top:0.5rem;">
          <button type="button" class="filter-chip ${jcState.statsTab === 'today' ? 'active' : ''}" onclick="setJustCounterStatsTab('today', this);">Today Stats</button>
          <button type="button" class="filter-chip ${jcState.statsTab === 'month' ? 'active' : ''}" onclick="setJustCounterStatsTab('month', this);">Month Stats</button>
          <button type="button" class="filter-chip ${jcState.statsTab === 'lifetime' ? 'active' : ''}" onclick="setJustCounterStatsTab('lifetime', this);">Lifetime Stats</button>
        </div>
        <div class="jc-stats-grid" id="jc-stats-cards"></div>
        <div class="jc-history-list" id="jc-history-list"></div>
      </div>

      <h4 class="mm-subsection-title"><i class="fa-solid fa-compact-disc text-amber"></i> 24 Hare Krishna Japa Box Melodies (${jbTracks.length} Offline MP3s + Artwork)</h4>
      <div class="jababox-grid" style="margin-top:0.75rem;">
        ${jbTracks.map((t, idx) => `
          <div class="jababox-card">
            ${t.img ? `<img src="${escHtml(t.img)}" alt="${escHtml(t.title)}" loading="lazy" onclick="openLightbox('${escAttr(t.img)}', '${escAttr(t.title)}', 'Hare Krishna Japa Box Sacred Art');">` : ''}
            <div class="jababox-card-body">
              <strong>${escHtml(t.title)}</strong>
              <button type="button" class="btn btn-primary btn-sm" onclick="playJapaBoxMelody(${idx});"><i class="fa-solid fa-play"></i> Play Loop</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    refreshJcDom();
  }

  // --- 2. VIGRAHA PUJA: STOTRAMS, KAVACHAS, SAHASRANAMAS & DAILY PRAYERS ---
  window.openUpdateStotram = function (idx) {
    const item = asArr(window.UPDATE_TEXTS?.stotrams)[idx];
    if (!item) return;
    openNotebookReader('4. Vigraha Puja • Sacred Stotram', item.title, `Source: ${item.app}`, item.body, '');
  };

  function formatLocalTrackTitle(pathStr) {
    const raw = String(pathStr || '').split('/').pop() || 'Track';
    let clean = raw;
    try { clean = decodeURIComponent(raw); } catch (_) {}
    return clean.replace(/\.(mp3|m4a|wav)$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function normalizePlaylistGroup(onlineList, localList) {
    const items = [];
    asArr(onlineList).forEach((p) => {
      items.push({
        id: p.id,
        title: `${p.title} [Stream]`,
        shortLabel: `${p.title.split('(')[0].trim()} (${asArr(p.tracks).length})`,
        sourceLabel: `Online Stream • ${p.app}`,
        tracks: asArr(p.tracks).map((t) => ({ title: t.title, url: t.url }))
      });
    });
    asArr(localList).forEach((lc) => {
      const tracks = asArr(lc.tracks).map((u) => ({ title: formatLocalTrackTitle(u), url: u }));
      items.push({
        id: `local-${lc.id}`,
        title: `${lc.title} [Local Update MP3s]`,
        shortLabel: `${lc.title.split('(')[0].trim()} (${tracks.length} MP3)`,
        sourceLabel: `Local Update Folder • ../update/${lc.id}`,
        tracks
      });
    });
    return items;
  }

  function bindUnifiedPlaylistWidget(playlists, chipsId, searchId, listId, audioId, titleId, subId, iconClass) {
    if (!playlists.length) return;
    let activeId = playlists[0].id;
    const draw = () => {
      const pl = playlists.find((p) => p.id === activeId) || playlists[0];
      const q = (searchId ? (document.getElementById(searchId)?.value || '') : '').trim().toLowerCase();
      const box = document.getElementById(listId);
      if (!box || !pl) return;
      const tracks = asArr(pl.tracks).filter((t) => !q || t.title.toLowerCase().includes(q));
      proDockQueues[audioId] = { titleId, subId, sourceLabel: pl.sourceLabel, idx: 0, tracks };
      box.innerHTML = tracks.map((t) => `
        <button type="button" class="upd-track-btn" onclick="playIntoAudioDock('${audioId}', '${titleId}', '${escAttr(t.url)}', '${escAttr(t.title)}', '${subId}', '${escAttr(pl.sourceLabel)}');">
          <span><i class="${iconClass} text-amber"></i> ${escHtml(t.title)}</span>
          <i class="fa-solid fa-play"></i>
        </button>
      `).join('') || '<p style="color:var(--text-dim);">No tracks match your filter.</p>';
    };
    draw();
    if (searchId) document.getElementById(searchId)?.addEventListener('input', draw);
    document.querySelectorAll(`#${chipsId} .filter-chip`).forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll(`#${chipsId} .filter-chip`).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeId = btn.dataset.pl;
        draw();
      });
    });
  }

  function renderVigrahaStotramsPanel() {
    const panel = document.getElementById('vigraha-stotrams');
    const stotrams = asArr(window.UPDATE_TEXTS?.stotrams);
    const audioTracks = asArr(window.UPDATE_LIBRARY?.stotramAudio);
    const localCols = normalizePlaylistGroup([], asArr(window.UPDATE_LIBRARY?.localAudioCollections).filter((c) => c.pillar === 'stotrams'));
    if (!panel || (!stotrams.length && !audioTracks.length && !localCols.length)) return;

    panel.innerHTML = `
      <div class="card-panel">
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-hands-praying text-amber"></i> Sacred Stotrams, Kavachas, Sahasranamas &amp; Daily Prayers (${stotrams.length} Texts)</h3>
          <span class="pill-tag">Offline Reader &amp; Audio</span>
        </div>

        <div class="upd-player-bar">
          <div class="upd-player-meta">
            <strong id="stotram-now-title">Select a Sacred Prayer Audio below</strong>
            <small id="stotram-now-sub">Damodarastakam, Narasimha Arati, Mahalakshmi Ashtakam, Brahma-Samhita &amp; Local Update MP3s</small>
          </div>
          <audio id="stotram-audio-el" controls preload="none"></audio>
          ${buildProControlsBarHtml('stotram-audio-el')}
        </div>

        <div class="upd-track-list" style="max-height:140px;margin-bottom:0.85rem;">
          ${audioTracks.map((t) => `
            <button type="button" class="upd-track-btn" onclick="playIntoAudioDock('stotram-audio-el', 'stotram-now-title', '${escAttr(t.audio)}', '${escAttr(t.title)}', 'stotram-now-sub', '${escAttr(t.app)}');">
              <span><i class="fa-solid fa-volume-high text-amber"></i> ${escHtml(t.title)}</span>
              <i class="fa-solid fa-play"></i>
            </button>
          `).join('')}
        </div>

        ${localCols.length ? `
          <div style="margin-bottom:1rem;padding-top:0.75rem;border-top:1px solid var(--border-card);">
            <h4 class="mm-subsection-title" style="margin-bottom:0.5rem;"><i class="fa-solid fa-folder-music text-amber"></i> Complete Local Stotram &amp; Prayer MP3 Collections (${localCols.length} Apps)</h4>
            <div class="filter-chips" id="stotram-local-chips" style="margin-bottom:0.55rem;">
              ${localCols.map((c, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-pl="${escHtml(c.id)}">${escHtml(c.shortLabel)}</button>`).join('')}
            </div>
            <div id="stotram-local-list" class="upd-track-list" style="max-height:165px;"></div>
          </div>
        ` : ''}

        <div class="search-input-wrap" style="margin-bottom:0.85rem;">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="stotram-search-input" placeholder="Search Stotrams (Brahma-Samhita, Narasimha Kavacha, Narayana Kavacha, Radha Sahasranama, Vishnu Sahasranama, Gopi Geet, Karnamrita)...">
        </div>
        <div id="stotram-cards-grid" class="cards-grid-3"></div>
      </div>
    `;

    bindUnifiedPlaylistWidget(localCols, 'stotram-local-chips', '', 'stotram-local-list', 'stotram-audio-el', 'stotram-now-title', 'stotram-now-sub', 'fa-solid fa-music');

    function drawStotramCards() {
      const q = (document.getElementById('stotram-search-input')?.value || '').trim().toLowerCase();
      const grid = document.getElementById('stotram-cards-grid');
      if (!grid) return;
      const list = stotrams.filter((s) => !q || s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q) || s.app.toLowerCase().includes(q));
      grid.innerHTML = list.map((s) => {
        const idx = stotrams.indexOf(s);
        const prev = s.body.slice(0, 155).replace(/\s+/g, ' ') + '...';
        return `
          <article class="book-card">
            <div>
              <span class="ekadasi-month">${escHtml(s.app)}</span>
              <h4 style="margin-top:0.4rem;">${escHtml(s.title)}</h4>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(prev)}</p>
            </div>
            <div>
              <button type="button" class="btn btn-primary btn-sm" onclick="openUpdateStotram(${idx});"><i class="fa-solid fa-book-open"></i> Read Full Text</button>
            </div>
          </article>`;
      }).join('') || '<p style="color:var(--text-dim);">No stotrams match your search.</p>';
    }
    drawStotramCards();
    document.getElementById('stotram-search-input')?.addEventListener('input', drawStotramCards);
  }

  // --- 3. SRAVANAM: GITA DAILY, THE SPIRITUAL SCIENTIST, 108 GITA SLOKAS, 42 ISKCON FAQS & 580+ AUDIO LECTURES ---
  window.openUpdateFaq = function (idx) {
    const f = asArr(window.UPDATE_TEXTS?.iskconFaqs)[idx];
    if (!f) return;
    openNotebookReader(`ISKCON FAQ • ${f.category}`, f.title, `Source: ${f.app}`, f.body, '');
  };
  window.openUpdateEssay = function (idx) {
    const e = asArr(window.UPDATE_TEXTS?.sravanamEssays)[idx];
    if (!e) return;
    openNotebookReader('5. Sravanam • Essay & Bio', e.title, `Source: ${e.app}`, e.body, '');
  };
  window.openGitaDailyArticle = function (idx) {
    const art = asArr(window.UPDATE_TEXTS?.gitaDailyArticles)[idx];
    if (!art) return;
    openNotebookReader(`GitaDaily • ${art.category}`, art.title, art.credit || `Author: ${art.author} | Source: ${art.source}`, art.body, art.url || 'https://gitadaily.com/');
  };
  window.openSpiritualScientistArticle = function (idx) {
    const art = asArr(window.UPDATE_TEXTS?.spiritualScientistArticles)[idx];
    if (!art) return;
    openNotebookReader(`The Spiritual Scientist • ${art.category}`, art.title, art.credit || `Author: ${art.author} | Source: ${art.source}`, art.body, art.url || 'https://www.thespiritualscientist.com/');
  };
  window.openRadheshyamDasArticle = function (idx) {
    const art = asArr(window.UPDATE_TEXTS?.radheshyamDasDiscourses)[idx];
    if (!art) return;
    openNotebookReader(`H.G. Radheshyam Das • ${art.category}`, art.title, art.credit || `Author: ${art.author} | Source: ${art.source}`, art.body, art.url || 'https://www.radheshyamdas.com/');
  };

  function renderSravanamUpdatePanels() {
    const lib = window.UPDATE_LIBRARY;
    const texts = window.UPDATE_TEXTS;
    if (!lib || !texts) return;

    // Panel A: 108 Gita Slokas Offline + 18 Chapters Stream + Interactive Flashcard Studio (Transcend)
    const gitaPanel = document.getElementById('sr-panel-gita-108');
    if (gitaPanel) {
      const slokas = asArr(lib.gitaSlokas);
      const chStream = asArr(lib.onlinePlaylists).find((p) => p.id === 'gita-english-stream');
      const chTracks = asArr(chStream?.tracks);
      proDockQueues['gita108-audio-el'] = {
        titleId: 'gita108-now-title', subId: 'gita108-now-sub', sourceLabel: 'Offline MP3 • 108 Gita Slokas', idx: 0,
        tracks: slokas.map((s) => ({ title: s.title, url: s.audio }))
      };
      gitaPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-headphones text-amber"></i> 108 Bhagavad-gita Important Slokas (Offline MP3) &amp; Flashcard Game</h3>
          <span class="pill-tag">${slokas.length} Offline Slokas</span>
        </div>
        <div class="upd-player-bar">
          <div class="upd-player-meta">
            <strong id="gita108-now-title">Tap any Bhagavad-gita Sloka or Chapter below</strong>
            <small id="gita108-now-sub">108 Important Gita Slokas offline (com.gita.english_1.0) + 18 Chapters online</small>
          </div>
          <audio id="gita108-audio-el" controls preload="none"></audio>
          ${buildProControlsBarHtml('gita108-audio-el')}
        </div>
        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="gita108-search" placeholder="Filter by chapter or verse (e.g., Chapter 02, Chapter 18, Text 47)...">
          </div>
          <div class="filter-chips" id="gita108-ch-chips">
            <button type="button" class="filter-chip active" data-ch="all">All (108)</button>
            ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map((c) => `<button type="button" class="filter-chip" data-ch="${c}">Ch ${c}</button>`).join('')}
          </div>
        </div>
        <div id="gita108-list" class="upd-track-list"></div>

        <div class="flashcard-stage" id="gita-flashcard-stage">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
            <h4 class="mm-subsection-title"><i class="fa-solid fa-clone text-amber"></i> Transcend Gita Sloka &amp; Memory Flashcard Game (<code>com.bbt.transcend</code>)</h4>
            <span class="pill-tag" id="fc-mastery-badge">Mastered: 0</span>
          </div>
          <div class="flashcard-3d" id="fc-card-3d" onclick="this.classList.toggle('is-flipped');">
            <div class="flashcard-inner">
              <div class="flashcard-face flashcard-front">
                <span class="ekadasi-month" id="fc-front-ref">Bhagavad-gita Sloka Flashcard</span>
                <h4 id="fc-front-title" style="font-size:1.05rem;">Loading...</h4>
                <small style="color:var(--text-dim);">Tap card to flip for Verse Notes &amp; Audio</small>
              </div>
              <div class="flashcard-face flashcard-back">
                <span class="ekadasi-month">Verse Mastery &amp; Recitation</span>
                <p id="fc-back-note" style="font-size:0.86rem;"></p>
                <div style="display:flex;gap:0.4rem;flex-wrap:wrap;" onclick="event.stopPropagation();">
                  <button type="button" class="btn btn-primary btn-sm" id="fc-play-btn"><i class="fa-solid fa-play"></i> Listen Sloka</button>
                  <button type="button" class="btn btn-outline btn-sm" id="fc-gotit-btn"><i class="fa-solid fa-check"></i> Mark Mastered</button>
                </div>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="stepGitaFlashcard(-1);"><i class="fa-solid fa-chevron-left"></i> Prev</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="stepGitaFlashcard(0, true);"><i class="fa-solid fa-shuffle"></i> Random Card</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="stepGitaFlashcard(1);">Next <i class="fa-solid fa-chevron-right"></i></button>
            <button type="button" class="btn btn-primary btn-sm" onclick="addCustomFlashcard();"><i class="fa-solid fa-plus"></i> Add Card</button>
          </div>
        </div>

        ${chTracks.length ? `
          <h4 class="mm-subsection-title" style="margin-top:1.25rem;"><i class="fa-solid fa-globe text-amber"></i> Full 18 Gita Chapter Recitations with English (ISKCON Desire Tree Stream)</h4>
          <div class="upd-track-list" style="margin-top:0.5rem;max-height:240px;">
            ${chTracks.map((t) => `
              <button type="button" class="upd-track-btn" onclick="playIntoAudioDock('gita108-audio-el', 'gita108-now-title', '${escAttr(t.url)}', '${escAttr(t.title)}', 'gita108-now-sub', 'Online Stream • Bhagavad-gita Sloka with English');">
                <span><i class="fa-solid fa-cloud-arrow-down text-amber"></i> ${escHtml(t.title)}</span>
                <i class="fa-solid fa-play"></i>
              </button>
            `).join('')}
          </div>` : ''}
      `;
      let fcIdx = 0;
      let masteredSet = new Set();
      let customCards = [];
      try {
        masteredSet = new Set(JSON.parse(localStorage.getItem('scm_fc_mastered_v1') || '[]'));
        customCards = JSON.parse(localStorage.getItem('scm_fc_custom_v1') || '[]');
      } catch (_) {}
      const getDeck = () => [...slokas.map((s) => ({
        id: s.title,
        ref: `Bhagavad-gita ${s.chapter}.${s.verse}`,
        title: s.title,
        note: `Offline Sloka Recitation (${s.title}). Chant & memorize Bhagavad-gita As It Is Chapter ${s.chapter}, Verse ${s.verse}.`,
        audio: s.audio
      })), ...customCards];

      const drawFlashcard = () => {
        const deck = getDeck();
        if (!deck.length) return;
        fcIdx = ((fcIdx % deck.length) + deck.length) % deck.length;
        const card = deck[fcIdx];
        document.getElementById('fc-card-3d')?.classList.remove('is-flipped');
        const refEl = document.getElementById('fc-front-ref');
        const tEl = document.getElementById('fc-front-title');
        const nEl = document.getElementById('fc-back-note');
        const mBadge = document.getElementById('fc-mastery-badge');
        if (refEl) refEl.textContent = `${card.ref} • Card ${fcIdx + 1}/${deck.length}`;
        if (tEl) tEl.textContent = card.title;
        if (nEl) nEl.textContent = card.note;
        if (mBadge) mBadge.textContent = `Mastered: ${masteredSet.size} / ${deck.length}`;
        const pBtn = document.getElementById('fc-play-btn');
        if (pBtn) {
          pBtn.style.display = card.audio ? '' : 'none';
          pBtn.onclick = () => playIntoAudioDock('gita108-audio-el', 'gita108-now-title', card.audio, card.title, 'gita108-now-sub', 'Flashcard Sloka Recitation');
        }
        const gBtn = document.getElementById('fc-gotit-btn');
        if (gBtn) {
          gBtn.onclick = () => {
            masteredSet.add(card.id);
            try { localStorage.setItem('scm_fc_mastered_v1', JSON.stringify([...masteredSet])); } catch (_) {}
            drawFlashcard();
            showAppToast('Sloka marked as Mastered!');
          };
        }
      };
      window.stepGitaFlashcard = (delta, rnd = false) => {
        const len = getDeck().length || 1;
        fcIdx = rnd ? Math.floor(Math.random() * len) : fcIdx + delta;
        drawFlashcard();
      };
      window.addCustomFlashcard = () => {
        const t = prompt('Flashcard Front (Verse or Topic):');
        if (!t || !t.trim()) return;
        const n = prompt('Flashcard Back (Meaning / Translation):') || '';
        customCards.push({ id: 'custom_' + Date.now(), ref: 'Personal Flashcard', title: t.trim(), note: n.trim(), audio: '' });
        try { localStorage.setItem('scm_fc_custom_v1', JSON.stringify(customCards)); } catch (_) {}
        fcIdx = getDeck().length - 1;
        drawFlashcard();
        showAppToast('Added custom study flashcard!');
      };
      drawFlashcard();
      let selCh = 'all';
      function drawGitaSlokas() {
        const q = (document.getElementById('gita108-search')?.value || '').trim().toLowerCase();
        const box = document.getElementById('gita108-list');
        if (!box) return;
        const list = slokas.filter((s) => (selCh === 'all' || String(s.chapter) === selCh) && (!q || s.title.toLowerCase().includes(q)));
        box.innerHTML = list.map((s) => `
          <button type="button" class="upd-track-btn" onclick="playIntoAudioDock('gita108-audio-el', 'gita108-now-title', '${escAttr(s.audio)}', '${escAttr(s.title)}', 'gita108-now-sub', 'Offline MP3 • Bhagavad-gita Chapter ${s.chapter} Text ${s.verse}');">
            <span><i class="fa-solid fa-volume-high text-amber"></i> ${escHtml(s.title)}</span>
            <i class="fa-solid fa-play"></i>
          </button>
        `).join('') || '<p style="color:var(--text-dim);">No slokas match your filter.</p>';
      }
      drawGitaSlokas();
      document.getElementById('gita108-search')?.addEventListener('input', drawGitaSlokas);
      document.querySelectorAll('#gita108-ch-chips .filter-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#gita108-ch-chips .filter-chip').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          selCh = btn.dataset.ch;
          drawGitaSlokas();
        });
      });
    }

    // Panel B: 42 ISKCON FAQs & Essays
    const faqPanel = document.getElementById('sr-panel-iskcon-faq');
    if (faqPanel) {
      const faqs = asArr(texts.iskconFaqs);
      const essays = asArr(texts.sravanamEssays);
      faqPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-circle-question text-amber"></i> ISKCON FAQs (${faqs.length}) &amp; Devotional Essays (${essays.length})</h3>
          <span class="pill-tag">com.iskcon.faq &amp; Amrutavani</span>
        </div>
        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="faq-search-input" placeholder="Search 42 ISKCON FAQs &amp; Essays (e.g., soul, karma, reincarnation, tulasi, tilak, onion, garlic, vegetarian, Prabhupada)...">
          </div>
        </div>
        <div id="faq-cards-grid" class="cards-grid-3"></div>
        <h4 class="mm-subsection-title" style="margin-top:1.5rem;"><i class="fa-solid fa-feather-pointed text-amber"></i> Amrutavani, Vedic References &amp; Acharya Biographies (${essays.length})</h4>
        <div class="cards-grid-3" style="margin-top:0.75rem;">
          ${essays.map((e, idx) => `
            <article class="book-card">
              <div>
                <span class="ekadasi-month">${escHtml(e.app)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(e.title)}</h4>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(e.body.slice(0, 145).replace(/\s+/g, ' '))}...</p>
              </div>
              <div>
                <button type="button" class="btn btn-primary btn-sm" onclick="openUpdateEssay(${idx});"><i class="fa-solid fa-book-open"></i> Read Essay</button>
              </div>
            </article>
          `).join('')}
        </div>
      `;
      function drawFaqs() {
        const q = (document.getElementById('faq-search-input')?.value || '').trim().toLowerCase();
        const grid = document.getElementById('faq-cards-grid');
        if (!grid) return;
        const list = faqs.filter((f) => !q || f.title.toLowerCase().includes(q) || f.body.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
        grid.innerHTML = list.map((f) => {
          const idx = faqs.indexOf(f);
          return `
            <article class="book-card">
              <div>
                <span class="ekadasi-month">${escHtml(f.category)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(f.title)}</h4>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(f.body.slice(0, 145).replace(/\s+/g, ' '))}...</p>
              </div>
              <div>
                <button type="button" class="btn btn-primary btn-sm" onclick="openUpdateFaq(${idx});"><i class="fa-solid fa-book-open"></i> Read Answer</button>
              </div>
            </article>`;
        }).join('') || '<p style="color:var(--text-dim);">No FAQs match your search.</p>';
      }
      drawFaqs();
      document.getElementById('faq-search-input')?.addEventListener('input', drawFaqs);
    }

    // Panel C: Bhakti Shastri, JOSD, Krishna Book, Chaitanya Lila, Stories + Local Update MP3s
    const audioPanel = document.getElementById('sr-panel-audio-library');
    if (audioPanel) {
      const onlineSr = asArr(lib.onlinePlaylists).filter((p) => p.pillar === 'sravanam' && p.id !== 'gita-english-stream');
      const localSr = asArr(lib.localAudioCollections).filter((c) => c.pillar === 'sravanam');
      const playlists = normalizePlaylistGroup(onlineSr, localSr);
      const totalTracks = playlists.reduce((a, p) => a + p.tracks.length, 0);
      audioPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-podcast text-amber"></i> Complete Sravanam Audio Courses, Books, Stories &amp; Local MP3s</h3>
          <span class="pill-tag">${totalTracks} Audio Tracks</span>
        </div>
        ${buildContinueListeningBannerHtml()}
        <div class="upd-player-bar">
          <div class="upd-player-meta">
            <strong id="sr-audio-now-title">Select a playlist &amp; track below</strong>
            <small id="sr-audio-now-sub">Online courses (${onlineSr.length}) + Local update/ MP3 archives (${localSr.length} apps)</small>
          </div>
          <audio id="sr-audio-el" controls preload="none"></audio>
          ${buildProControlsBarHtml('sr-audio-el')}
        </div>
        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="filter-chips" id="sr-audio-pl-chips">
            ${playlists.map((p, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-pl="${escHtml(p.id)}">${escHtml(p.shortLabel)}</button>`).join('')}
          </div>
          <div class="search-input-wrap" style="margin-top:0.65rem;">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="sr-audio-search" placeholder="Search lectures, chapters, or stories in selected playlist...">
          </div>
        </div>
        <div id="sr-audio-track-list" class="upd-track-list"></div>
      `;
      bindUnifiedPlaylistWidget(playlists, 'sr-audio-pl-chips', 'sr-audio-search', 'sr-audio-track-list', 'sr-audio-el', 'sr-audio-now-title', 'sr-audio-now-sub', 'fa-solid fa-headphones');
    }

    // Panel C2: H.G. Radheshyam Das Discourses & VOICE Books (radheshyamdas.com)
    const rsdPanel = document.getElementById('sr-panel-radheshyam-das');
    if (rsdPanel) {
      const rsdArticles = asArr(texts.radheshyamDasDiscourses);
      rsdPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-graduation-cap text-amber"></i> H.G. Radheshyam Das — Spiritual Discourses, Youth Training &amp; Vedic Wisdom</h3>
          <span class="pill-tag">radheshyamdas.com &bull; President ISKCON Pune NVCC</span>
        </div>

        <div class="credit-banner-card" style="background:linear-gradient(135deg, rgba(16,185,129,0.14), rgba(5,150,105,0.06)); border:1px solid rgba(16,185,129,0.35); border-radius:12px; padding:1.2rem; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:flex-start; gap:1rem;">
            <div style="font-size:2.2rem; color:#10b981;"><i class="fa-solid fa-award"></i></div>
            <div>
              <h4 style="margin:0 0 0.4rem 0; font-size:1.05rem; color:var(--text-main);">Content Credits &amp; Acknowledgments</h4>
              <p style="margin:0 0 0.6rem 0; font-size:0.9rem; line-height:1.5; color:var(--text-muted);">
                The spiritual discourses, youth training guides, ABCDEFGH formula, and book overviews featured in this section are added with deep reverence, gratitude, and explicit credit to <strong>H.G. Radheshyam Das</strong> (M.Tech IIT Bombay, President ISKCON Pune NVCC, Founder ISKCON VOICE) and <strong>Radheshyam Das Spiritual Discourses</strong> (<a href="https://www.radheshyamdas.com/" target="_blank" rel="noopener" style="color:#10b981; font-weight:600; text-decoration:underline;">radheshyamdas.com</a>).
              </p>
              <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                <a href="https://www.radheshyamdas.com/" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="background:#10b981; border-color:#10b981;"><i class="fa-solid fa-globe"></i> Visit RadheshyamDas.com</a>
              </div>
            </div>
          </div>
        </div>

        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="rsd-search-input" placeholder="Search ${rsdArticles.length} Radheshyam Das discourses (e.g., ABCDEFGH, demoniac, vyarth baatcheet, bhisma, laziness)...">
          </div>
        </div>
        <div id="rsd-cards-grid" class="cards-grid-3"></div>
      `;
      function drawRadheshyamDasCards() {
        const q = (document.getElementById('rsd-search-input')?.value || '').trim().toLowerCase();
        const grid = document.getElementById('rsd-cards-grid');
        if (!grid) return;
        const list = rsdArticles.filter((art) => !q || art.title.toLowerCase().includes(q) || art.body.toLowerCase().includes(q) || art.category.toLowerCase().includes(q));
        grid.innerHTML = list.map((art) => {
          const idx = rsdArticles.indexOf(art);
          return `
            <article class="book-card">
              <div>
                <span class="ekadasi-month"><i class="fa-solid fa-graduation-cap text-amber"></i> ${escHtml(art.category)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(art.title)}</h4>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(art.body.slice(0, 150).replace(/\s+/g, ' '))}...</p>
                <div style="font-size:0.75rem; color:#10b981; margin-top:0.4rem; font-weight:600;">
                  <i class="fa-solid fa-feather"></i> Credit: ${escHtml(art.author)} (${escHtml(art.source)})
                </div>
              </div>
              <div style="display:flex; gap:0.4rem; margin-top:0.8rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" style="background:#10b981; border-color:#10b981;" onclick="openRadheshyamDasArticle(${idx});"><i class="fa-solid fa-book-open"></i> Read Discourse</button>
                <a href="${escAttr(art.url || 'https://www.radheshyamdas.com/')}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Web Source</a>
              </div>
            </article>`;
        }).join('') || '<p style="color:var(--text-dim);">No discourses match your search.</p>';
      }
      drawRadheshyamDasCards();
      document.getElementById('rsd-search-input')?.addEventListener('input', drawRadheshyamDasCards);
    }

    // Panel D: GitaDaily Articles & Reflections (gitadaily.com)
    const gdPanel = document.getElementById('sr-panel-gita-daily');
    if (gdPanel) {
      const gdArticles = asArr(texts.gitaDailyArticles);
      gdPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-sun text-amber"></i> GitaDaily — Daily Bhagavad-gita Reflections &amp; Practical Wisdom</h3>
          <span class="pill-tag">gitadaily.com &bull; H.G. Chaitanya Charan Das</span>
        </div>

        <div class="credit-banner-card" style="background:linear-gradient(135deg, rgba(217,119,6,0.14), rgba(245,158,11,0.06)); border:1px solid rgba(217,119,6,0.35); border-radius:12px; padding:1.2rem; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:flex-start; gap:1rem;">
            <div style="font-size:2.2rem; color:var(--amber-gold);"><i class="fa-solid fa-award"></i></div>
            <div>
              <h4 style="margin:0 0 0.4rem 0; font-size:1.05rem; color:var(--text-main);">Content Credits &amp; Acknowledgments</h4>
              <p style="margin:0 0 0.6rem 0; font-size:0.9rem; line-height:1.5; color:var(--text-muted);">
                The Bhagavad-gita articles, verse reflections, and courses featured in this app are added with deep reverence, gratitude, and explicit credit to <strong>H.G. Chaitanya Charan Das</strong> (author, ISKCON monk, life coach, and speaker) and <strong>GitaDaily</strong> (<a href="https://gitadaily.com/" target="_blank" rel="noopener" style="color:var(--amber-gold); font-weight:600; text-decoration:underline;">gitadaily.com</a>).
              </p>
              <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                <a href="https://gitadaily.com/" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-globe"></i> Visit GitaDaily.com</a>
                <a href="https://www.chaitanyacharan.com/" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-user"></i> Visit ChaitanyaCharan.com</a>
              </div>
            </div>
          </div>
        </div>

        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="gd-search-input" placeholder="Search ${gdArticles.length} GitaDaily articles (e.g., resilience, surrender, Parikshit, pure devotee, human-divine, Krishna)...">
          </div>
        </div>
        <div id="gd-cards-grid" class="cards-grid-3"></div>
      `;
      function drawGitaDailyCards() {
        const q = (document.getElementById('gd-search-input')?.value || '').trim().toLowerCase();
        const grid = document.getElementById('gd-cards-grid');
        if (!grid) return;
        const list = gdArticles.filter((art) => !q || art.title.toLowerCase().includes(q) || art.body.toLowerCase().includes(q) || art.category.toLowerCase().includes(q));
        grid.innerHTML = list.map((art) => {
          const idx = gdArticles.indexOf(art);
          return `
            <article class="book-card">
              <div>
                <span class="ekadasi-month"><i class="fa-solid fa-sun text-amber"></i> ${escHtml(art.category)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(art.title)}</h4>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(art.body.slice(0, 150).replace(/\s+/g, ' '))}...</p>
                <div style="font-size:0.75rem; color:var(--amber-gold); margin-top:0.4rem; font-weight:600;">
                  <i class="fa-solid fa-feather"></i> Credit: ${escHtml(art.author)} (${escHtml(art.source)})
                </div>
              </div>
              <div style="display:flex; gap:0.4rem; margin-top:0.8rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="openGitaDailyArticle(${idx});"><i class="fa-solid fa-book-open"></i> Read Reflection</button>
                <a href="${escAttr(art.url || 'https://gitadaily.com/')}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Web Source</a>
              </div>
            </article>`;
        }).join('') || '<p style="color:var(--text-dim);">No GitaDaily articles match your search.</p>';
      }
      drawGitaDailyCards();
      document.getElementById('gd-search-input')?.addEventListener('input', drawGitaDailyCards);
    }

    // Panel E: The Spiritual Scientist Articles & Podcasts (thespiritualscientist.com)
    const tssPanel = document.getElementById('sr-panel-spiritual-scientist');
    if (tssPanel) {
      const tssArticles = asArr(texts.spiritualScientistArticles);
      tssPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-brain text-amber"></i> The Spiritual Scientist — Practical Spirituality, Science &amp; Vedic Wisdom</h3>
          <span class="pill-tag">thespiritualscientist.com &bull; H.G. Chaitanya Charan Das</span>
        </div>

        <div class="credit-banner-card" style="background:linear-gradient(135deg, rgba(14,165,233,0.14), rgba(2,132,199,0.06)); border:1px solid rgba(14,165,233,0.35); border-radius:12px; padding:1.2rem; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:flex-start; gap:1rem;">
            <div style="font-size:2.2rem; color:#0284c7;"><i class="fa-solid fa-award"></i></div>
            <div>
              <h4 style="margin:0 0 0.4rem 0; font-size:1.05rem; color:var(--text-main);">Content Credits &amp; Acknowledgments</h4>
              <p style="margin:0 0 0.6rem 0; font-size:0.9rem; line-height:1.5; color:var(--text-muted);">
                The practical spirituality guides, science &amp; Vedic wisdom articles, and podcast resources featured in this section are added with deep reverence, gratitude, and explicit credit to <strong>H.G. Chaitanya Charan Das</strong> and <strong>The Spiritual Scientist</strong> (<a href="https://www.thespiritualscientist.com/" target="_blank" rel="noopener" style="color:#0284c7; font-weight:600; text-decoration:underline;">thespiritualscientist.com</a>).
              </p>
              <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                <a href="https://www.thespiritualscientist.com/" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="background:#0284c7; border-color:#0284c7;"><i class="fa-solid fa-globe"></i> Visit TheSpiritualScientist.com</a>
                <a href="https://www.chaitanyacharan.com/" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-user"></i> Visit ChaitanyaCharan.com</a>
              </div>
            </div>
          </div>
        </div>

        <div class="filter-bar-card" style="margin-bottom:0.85rem;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="tss-search-input" placeholder="Search ${tssArticles.length} Spiritual Scientist articles (e.g., self-sabotage, deep fake, lust, faith, karma, inner voice)...">
          </div>
        </div>
        <div id="tss-cards-grid" class="cards-grid-3"></div>
      `;
      function drawSpiritualScientistCards() {
        const q = (document.getElementById('tss-search-input')?.value || '').trim().toLowerCase();
        const grid = document.getElementById('tss-cards-grid');
        if (!grid) return;
        const list = tssArticles.filter((art) => !q || art.title.toLowerCase().includes(q) || art.body.toLowerCase().includes(q) || art.category.toLowerCase().includes(q));
        grid.innerHTML = list.map((art) => {
          const idx = tssArticles.indexOf(art);
          return `
            <article class="book-card">
              <div>
                <span class="ekadasi-month"><i class="fa-solid fa-atom text-amber"></i> ${escHtml(art.category)}</span>
                <h4 style="margin-top:0.4rem;">${escHtml(art.title)}</h4>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">${escHtml(art.body.slice(0, 150).replace(/\s+/g, ' '))}...</p>
                <div style="font-size:0.75rem; color:#0284c7; margin-top:0.4rem; font-weight:600;">
                  <i class="fa-solid fa-feather"></i> Credit: ${escHtml(art.author)} (${escHtml(art.source)})
                </div>
              </div>
              <div style="display:flex; gap:0.4rem; margin-top:0.8rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" style="background:#0284c7; border-color:#0284c7;" onclick="openSpiritualScientistArticle(${idx});"><i class="fa-solid fa-book-open"></i> Read Article</button>
                <a href="${escAttr(art.url || 'https://www.thespiritualscientist.com/')}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Web Source</a>
              </div>
            </article>`;
        }).join('') || '<p style="color:var(--text-dim);">No Spiritual Scientist articles match your search.</p>';
      }
      drawSpiritualScientistCards();
      document.getElementById('tss-search-input')?.addEventListener('input', drawSpiritualScientistCards);
    }
  }

  // --- 4. KIRTANAM: MAYAPUR KIRTAN MELA, BHAJAN MALA & LOCAL UPDATE KIRTAN COLLECTIONS ---
  function renderKirtanamUpdatePlayer() {
    const panel = document.getElementById('kirtanam-update-player');
    const onlineKr = asArr(window.UPDATE_LIBRARY?.onlinePlaylists).filter((p) => p.pillar === 'kirtanam');
    const localKr = asArr(window.UPDATE_LIBRARY?.localAudioCollections).filter((c) => c.pillar === 'kirtanam');
    const playlists = normalizePlaylistGroup(onlineKr, localKr);
    if (!panel || !playlists.length) return;
    const totalTracks = playlists.reduce((a, p) => a + p.tracks.length, 0);
    panel.innerHTML = `
      <div class="card-panel-head">
        <h3><i class="fa-solid fa-compact-disc text-amber"></i> Mayapur Kirtan Mela, Bhajan Mala, Aindra Das, Prabhupada, Lokanath &amp; Swarup Damodar</h3>
        <span class="pill-tag">${totalTracks} Kirtans &amp; Bhajans</span>
      </div>
      ${buildContinueListeningBannerHtml()}
      <div class="upd-player-bar">
        <div class="upd-player-meta">
          <strong id="kr-audio-now-title">Select a Kirtan or Bhajan track below to listen</strong>
          <small id="kr-audio-now-sub">Streams (${onlineKr.length}) + Local update/ MP3 archives (${localKr.length} apps)</small>
        </div>
        <audio id="kr-audio-el" controls preload="none"></audio>
        ${buildProControlsBarHtml('kr-audio-el')}
      </div>
      <div class="filter-bar-card" style="margin-bottom:0.85rem;">
        <div class="filter-chips" id="kr-audio-pl-chips">
          ${playlists.map((p, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-pl="${escHtml(p.id)}">${escHtml(p.shortLabel)}</button>`).join('')}
        </div>
        <div class="search-input-wrap" style="margin-top:0.65rem;">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="kr-audio-search" placeholder="Search Mayapur Kirtan Mela kirtaniyas, Bhajan Mala, Aindra Prabhu, Lokanath Swami, Swarup Damodar...">
        </div>
      </div>
      <div id="kr-audio-track-list" class="upd-track-list"></div>
    `;
    bindUnifiedPlaylistWidget(playlists, 'kr-audio-pl-chips', 'kr-audio-search', 'kr-audio-track-list', 'kr-audio-el', 'kr-audio-now-title', 'kr-audio-now-sub', 'fa-solid fa-music');
  }

  // --- 5. ISKCON: LIVE RADIO/TV, HARE KRSNA TV REQUEST, 18 STORES, 90 STICKERS, ALTAR ART & 98-APP CATALOG ---
  window.playAppModalTrack = function (src, label) {
    const el = document.getElementById('upd-modal-audio');
    const lbl = document.getElementById('upd-modal-now');
    if (lbl) lbl.textContent = label || 'Playing track';
    if (el && src) {
      attachAudioSourceFallback(el);
      el.src = resolveAudioUrl(src);
      el.play().catch(() => {});
    }
  };

  window.openUpdateAppModal = function (appId) {
    const app = asArr(window.UPDATE_LIBRARY?.appsCatalog).find((a) => a.id === appId);
    if (!app) return;
    const mp3s = asArr(app.localMp3s);
    const imgs = asArr(app.localImgs);
    const lines = [
      `Package / Version: ${app.id}`,
      `Sacred Pillar: ${app.category}`,
      `Audio Tracks Indexed: ${app.mp3Count} (uncapped)`,
      `Images Indexed: ${app.imgCount}`,
      '',
      mp3s.length ? 'Play any track using the player & track buttons below.' : 'Integrated directly into the Sacred Pillar tabs & online stream players.'
    ];
    openNotebookReader(app.category, app.name, `update/${app.id}`, lines.join('\n'), '');
    const actionsEl = document.getElementById('reader-modal-actions');
    if (actionsEl && (mp3s.length || imgs.length)) {
      const audioHtml = mp3s.length ? `
        <div style="width:100%;display:grid;gap:0.45rem;">
          <small id="upd-modal-now" style="font-weight:700;color:var(--gold-dark);">${escHtml(formatLocalTrackTitle(mp3s[0]))}</small>
          <audio id="upd-modal-audio" controls src="${escHtml(resolveAudioUrl(mp3s[0]))}" style="width:100%;height:38px;"></audio>
          <div class="upd-track-list" style="max-height:175px;">
            ${mp3s.map((m, i) => `
              <button type="button" class="upd-track-btn" onclick="playAppModalTrack('${escAttr(m)}', '${escAttr(formatLocalTrackTitle(m))}');">
                <span><i class="fa-solid fa-play text-amber"></i> ${i + 1}. ${escHtml(formatLocalTrackTitle(m))}</span>
                <small>MP3</small>
              </button>
            `).join('')}
          </div>
        </div>` : '';
      const imgsHtml = imgs.length ? `
        <div style="width:100%;display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.4rem;">
          ${imgs.slice(0, 12).map((im, i) => `
            <button type="button" class="btn btn-outline btn-sm" onclick="closeArticleModal(); openLightbox('${escAttr(im)}', '${escAttr(app.name)} #${i + 1}', '${escAttr(app.id)}');"><i class="fa-solid fa-image"></i> Img ${i + 1}</button>
          `).join('')}
        </div>` : '';
      actionsEl.innerHTML = audioHtml + imgsHtml;
      actionsEl.classList.remove('hidden');
    }
  };

  // --- INTERACTIVE TEMPLE ALTAR DARSHAN & ARATI STUDIO (dressup_2.3 + animated gif) ---
  function renderVigrahaDarshanStudio() {
    const panel = document.getElementById('vigraha-darshan-studio');
    if (!panel) return;
    const altarBgs = asArr(window.UPDATE_LIBRARY?.altarBgs);
    const deities = [
      { id: 'rk-vigraha', label: 'Sri Sri Radha-Krishna Vigraha', img: 'images/radha-krishna-vigraha.jpg' },
      { id: 'rk-gif', label: 'Animated Radha-Krishna Darshan', img: 'images/update/altar-art/radha-krishna-animated.gif' },
      { id: 'radha-madhava', label: 'Sri Sri Radha-Madhava Mayapur', img: 'images/radha-madhava-mayapur.jpg' },
      { id: 'gaur-nitai', label: 'Sri Sri Gaura-Nitai', img: 'images/gaur-nitai.jpg' },
      { id: 'jagannath', label: 'Lord Jagannath, Baladeva & Subhadra', img: 'images/puri-jagannath.jpg' }
    ];
    let curBg = altarBgs[0] || 'images/update/altar-art/default_bg.png';
    let curDeity = deities[0];
    let curtainsOpen = true;
    let aratiOn = false;

    panel.innerHTML = `
      <div class="card-panel">
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-wand-magic-sparkles text-amber"></i> Interactive Temple Altar Darshan, Arati &amp; Shringar Studio</h3>
          <span class="pill-tag">15 Sacred Altar Backdrops &amp; Live Seva</span>
        </div>

        <div class="altar-studio-stage curtains-open" id="altar-studio-stage" style="background-image:url('${escHtml(curBg)}');">
          <img src="images/update/altar-art/curtain_front.png" class="altar-pelmet" alt="Velvet Temple Pelmet">
          <div class="altar-curtain-panel altar-curtain-left"></div>
          <div class="altar-curtain-panel altar-curtain-right"></div>
          <img id="altar-deity-img" src="${escHtml(curDeity.img)}" class="altar-deity-frame" alt="${escHtml(curDeity.label)}">
          <img id="altar-arati-lamp" src="images/update/altar-art/aarti_2.png" class="altar-arati-lamp" alt="Ghee Arati Lamp">
        </div>

        <div class="resource-btn-row" style="margin-top:0.9rem;justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="altar-curtain-btn" onclick="toggleAltarCurtains();"><i class="fa-solid fa-door-open"></i> Close Curtains (Bhoga)</button>
          <button type="button" class="btn btn-outline btn-sm" id="altar-arati-btn" onclick="toggleAltarAratiLamp();"><i class="fa-solid fa-fire"></i> Wave Ghee Arati Lamp</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="showerAltarPushpanjali();"><i class="fa-solid fa-spa"></i> Offer Pushpanjali</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="ringTempleBellAudio();"><i class="fa-solid fa-bell"></i> Ring Bell</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="playAltarMantraTrack();"><i class="fa-solid fa-music"></i> Brahma-Samhita</button>
        </div>
        <audio id="altar-kirtan-audio" controls preload="none" style="width:100%;height:36px;margin-top:0.65rem;"></audio>

        <h4 class="mm-subsection-title" style="margin-top:1rem;">Select Sacred Deities</h4>
        <div class="filter-chips" style="margin-top:0.45rem;">
          ${deities.map((d, i) => `<button type="button" class="filter-chip ${i === 0 ? 'active' : ''}" onclick="pickAltarDeity('${escAttr(d.img)}', '${escAttr(d.label)}', this);">${escHtml(d.label)}</button>`).join('')}
        </div>

        <h4 class="mm-subsection-title" style="margin-top:1rem;">Select Temple Sanctum Backdrop (${altarBgs.length} Backgrounds)</h4>
        <div class="filter-chips" style="margin-top:0.45rem;">
          ${altarBgs.map((bg, i) => `<button type="button" class="filter-chip ${i === 0 ? 'active' : ''}" onclick="pickAltarBackdrop('${escAttr(bg)}', this);">Backdrop #${i + 1}</button>`).join('')}
        </div>
      </div>
    `;

    window.toggleAltarCurtains = () => {
      curtainsOpen = !curtainsOpen;
      const st = document.getElementById('altar-studio-stage');
      const btn = document.getElementById('altar-curtain-btn');
      st?.classList.toggle('curtains-open', curtainsOpen);
      if (btn) btn.innerHTML = curtainsOpen ? '<i class="fa-solid fa-door-closed"></i> Close Curtains (Bhoga)' : '<i class="fa-solid fa-door-open"></i> Open Darshan Curtains';
    };
    window.toggleAltarAratiLamp = () => {
      aratiOn = !aratiOn;
      document.getElementById('altar-arati-lamp')?.classList.toggle('active', aratiOn);
      const btn = document.getElementById('altar-arati-btn');
      if (btn) btn.innerHTML = aratiOn ? '<i class="fa-solid fa-fire text-amber"></i> Stop Arati Lamp' : '<i class="fa-solid fa-fire"></i> Wave Ghee Arati Lamp';
      if (aratiOn && !curtainsOpen) window.toggleAltarCurtains();
    };
    window.showerAltarPushpanjali = () => {
      const stage = document.getElementById('altar-studio-stage');
      if (!stage) return;
      const petals = ['🌸', '🌼', '🌺', '🪷', '✨'];
      for (let i = 0; i < 16; i++) {
        const span = document.createElement('span');
        span.className = 'altar-petal';
        span.textContent = petals[i % petals.length];
        span.style.left = `${5 + Math.random() * 90}%`;
        span.style.animationDelay = `${(Math.random() * 0.6).toFixed(2)}s`;
        stage.appendChild(span);
        setTimeout(() => span.remove(), 3400);
      }
      showAppToast('Offered Pushpanjali flowers at the lotus feet!');
    };
    window.ringTempleBellAudio = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const now = ctx.currentTime;
        [880, 1760, 2640].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.18 / (idx + 1), now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 1.45);
        });
      } catch (_) {}
      showAppToast('Temple Ghanta Bell sounded');
    };
    window.playAltarMantraTrack = () => {
      const au = document.getElementById('altar-kirtan-audio');
      if (au) {
        attachAudioSourceFallback(au);
        au.src = resolveAudioUrl('audio/update/stotrams/brahma-samhita-govindam.mp3');
        au.play().catch(() => {});
      }
    };
    window.pickAltarDeity = (src, lbl, btn) => {
      const img = document.getElementById('altar-deity-img');
      if (img) { img.src = src; img.alt = lbl; }
      btn?.parentElement?.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
      btn?.classList.add('active');
    };
    window.pickAltarBackdrop = (bg, btn) => {
      const st = document.getElementById('altar-studio-stage');
      if (st) st.style.backgroundImage = `url('${bg}')`;
      btn?.parentElement?.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
      btn?.classList.add('active');
    };
  }

  // --- KRSNA DAILY SPIRITUAL FEED & SPECIAL DAY SANKALPA (com.krsna_5.17) ---
  function renderKrsnaDailyFeedPanel() {
    const el = document.getElementById('iskcon-krsna-feed-panel');
    if (!el) return;
    const lib = window.UPDATE_LIBRARY || {};
    const slokas = asArr(lib.gitaSlokas);
    const quoteGal = asArr(lib.galleries).find((g) => g.id === 'com.prabhupada.dailyquotes_2.0');
    const quoteImgs = asArr(quoteGal?.images);
    const dayNum = new Date().getDate();
    const todaySloka = slokas.length ? slokas[dayNum % slokas.length] : null;
    const todayQuoteImg = quoteImgs.length ? quoteImgs[dayNum % quoteImgs.length] : 'images/srila-prabhupada-vyasasana.jpg';
    const nextEk = findNextEkadasiInfo(getTodayISO(), 30);

    el.innerHTML = `
      <div class="card-panel-head">
        <h3><i class="fa-solid fa-sparkles text-amber"></i> Krsna Daily Spiritual Feed &amp; Special Day Blessing Card (<code>com.krsna_5.17</code>)</h3>
        <span class="pill-tag">Daily Wisdom, Audio &amp; Sankalpa</span>
      </div>
      <div class="krsna-feed-grid">
        <article class="krsna-feed-card">
          <div>
            <span class="ekadasi-month">Daily Bhagavad-gita Sloka</span>
            <h4 style="margin:0.35rem 0;">${escHtml(todaySloka?.title || 'Bhagavad-gita Chapter 18.66')}</h4>
            <small style="color:var(--text-muted);">Listen &amp; contemplate one essential Gita verse today.</small>
          </div>
          <div class="resource-btn-row">
            ${todaySloka ? `<button type="button" class="btn btn-primary btn-sm" onclick="navigateToSection('sravanam'); switchSravanamTab('gita-108'); setTimeout(() => playIntoAudioDock('gita108-audio-el','gita108-now-title','${escAttr(todaySloka.audio)}','${escAttr(todaySloka.title)}','gita108-now-sub','Daily Krsna Feed Sloka'), 120);"><i class="fa-solid fa-play"></i> Hear Today's Verse</button>` : ''}
          </div>
        </article>

        <article class="krsna-feed-card">
          <div>
            <span class="ekadasi-month">Srila Prabhupada Daily Quote</span>
            <h4 style="margin:0.35rem 0;">Vani &amp; Vintage Darshan</h4>
          </div>
          <img src="${escHtml(todayQuoteImg)}" alt="Srila Prabhupada Daily Quote" style="width:100%;height:110px;object-fit:cover;border-radius:10px;cursor:pointer;" onclick="openLightbox('${escAttr(todayQuoteImg)}', 'Srila Prabhupada Daily Quote', 'com.prabhupada.dailyquotes_2.0');">
        </article>

        <article class="krsna-feed-card">
          <div>
            <span class="ekadasi-month">Upcoming Vrata &amp; Sankalpa</span>
            <h4 style="margin:0.35rem 0;">${nextEk ? escHtml(nextEk.info.ekadasiTitle) : 'Vaisnava Calendar'}</h4>
            <small style="color:var(--text-muted);">${nextEk ? `${nextEk.info.displayDate} (${nextEk.info.masaName} Masa)` : 'Check Today Panchanga'}</small>
          </div>
          <div class="resource-btn-row">
            <button type="button" class="btn btn-outline btn-sm" onclick="navigateToSection('ekadasi');"><i class="fa-solid fa-moon"></i> Open Calendar</button>
          </div>
        </article>

        <article class="krsna-feed-card">
          <div>
            <span class="ekadasi-month">Special Day / Birthday Blessings</span>
            <h4 style="margin:0.35rem 0;">Send Auspicious Krishna Blessing Card</h4>
            <input type="text" id="krsna-blessing-name" placeholder="Devotee name (e.g. Bhakta Das)" style="width:100%;margin-top:0.35rem;padding:0.38rem 0.55rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);font-size:0.8rem;">
          </div>
          <div class="resource-btn-row">
            <button type="button" class="btn btn-primary btn-sm" onclick="shareKrsnaBlessingCard();"><i class="fa-solid fa-gift"></i> Share Blessing</button>
          </div>
        </article>
      </div>
    `;
  }

  window.shareKrsnaBlessingCard = function () {
    const nm = document.getElementById('krsna-blessing-name')?.value.trim() || 'Dear Devotee';
    const msg = `Hare Krishna ${nm}! Wishing you a deeply auspicious day filled with Krishna-prema, Harinama Sankirtana, and Sri Guru & Gauranga's boundless mercy! Chant Hare Krishna and be happy.`;
    window.openEkadasiShareSheet(`Auspicious Devotional Greetings for ${nm}`, msg, 'iskcon');
  };

  // --- HARE KRSNA TV GLOBAL CABLE/DTH DIRECTORY (com.harekrsnatv.app_1.0.2) ---
  const HK_TV_PROVIDERS = {
    'India': { 'Airtel Digital TV': 'digitaltv@airtel.in', 'Tata Sky / Tata Play': 'help@tatasky.com', 'DISH TV': 'customerinfo@dishtv.in', 'Videocon d2h': 'customercare@d2h.com', 'Den Digi View': 'nodalofficer@denonline.in', 'GTPL': 'yoursupport@gtpl.net', 'Fastway': 'customercare@fastway.in', 'Reliance Digital TV': 'customercare@reliancedigitaltv.com', 'Asianet': 'rajeevr@asianet.co.in', 'IN Digital': 'customer.care@incablenet.net', 'SITI Cable': 'customercare.kol@siticable.com' },
    'USA': { 'DirecTV': 'feedback@directv.com', 'Dish Network': 'care@customermail.dishnetwork.com', 'GlobeCast World TV': 'info@globecastwtv.com', 'OlympuSat': 'info@olympusat.com', 'Midcontinent': 'closed_captioning@midco.net', 'Altice': 'nick.brown@altice.net' },
    'United Kingdom': { 'Sky Digital': 'feedback@sky.co.uk', 'Freesat': 'info@freesat.co.uk', 'Wightfibre': 'enquiries@wightfibre.com', 'Go Sat': 'info@gosatmedia.com' },
    'Canada': { 'Cogeco': 'ben.lyman@cogeco.com', 'Axion': 'info@axion.ca', 'Rogers / Bell / Shaw Direct': '' },
    'Australia': { 'Austar': 'feedback@austar.com.au', 'Fetch TV': 'contactus@fetchtv.com.au', 'Optus': 'info@optus.com.au', 'Telstra': 'info@telstra.com.au', 'SBS': 'comments@sbs.com.au' },
    'Russia': { 'NTV-Plus': 'abonent@ntvplus.com', 'Rostelecom': 'rostelecom@rt.ru', 'Orion Express': 'operator@orion-express.ru', 'Akado': 'info@akado.ru' },
    'Sri Lanka': { 'Dialog TV': 'service@dialog.lk', 'Dish TV LK': 'customercare@dishtv.lk', 'Lanka Broadband': 'info@lbn.lk' },
    'Nepal': { 'Dish Home': 'info@dishhome.com.np', 'Sim TV': 'info@simtvnepal.com', 'Sky Cable TV': 'info@skycabletv.com.np' },
    'UAE / Qatar / Mauritius': { 'OSN (UAE)': 'zahabia.motiwala@osn.com', 'beIN (Qatar)': 'mediaoffice@beinsports.net', 'Mauritius Telecom': 'contact@telecom.mu' },
    'Germany / Netherlands / Spain / France': { 'Kabel Deutschland': 'se.kundenmanagement@vodafone.com', 'Ziggo NL': 'caspar.bos@office.ziggo.nl', 'CanalSat FR': 'contact.webmaster@email.canalsat.fr', 'DTS Spain': 'clientes@csatelite.es' }
  };

  window.switchHkTvTab = function (tabId, btn) {
    document.querySelectorAll('.hk-tv-pane').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`hk-tv-pane-${tabId}`)?.classList.remove('hidden');
    document.querySelectorAll('.hk-tv-tab-btn').forEach((b) => b.classList.remove('active'));
    btn?.classList.add('active');
  };
  window.populateHkTvProviders = function (country) {
    const spSel = document.getElementById('hk-tv-sp-select');
    const mailBtn = document.getElementById('hk-tv-send-btn');
    if (!spSel) return;
    const map = HK_TV_PROVIDERS[country] || {};
    const keys = Object.keys(map);
    spSel.innerHTML = keys.map((k) => `<option value="${escHtml(map[k] || 'carry@harekrsnalive.com')}">${escHtml(k)}</option>`).join('');
    if (mailBtn) {
      const em = map[keys[0]] || 'carry@harekrsnalive.com';
      const body = encodeURIComponent(`Dear ${keys[0] || 'TV Service Provider'},\n\nPlease carry the TV channel 'Hare Krsna' on your network and spread the eternal message of human well being through Krishna Consciousness.\n\nWarm Regards,\nPS: To carry 'Hare Krsna' channel on your network, please contact carry@harekrsnalive.com`);
      mailBtn.href = `mailto:${em}?subject=${encodeURIComponent("Request to Carry 'Hare Krsna' TV Channel")}&body=${body}`;
    }
  };
  window.updateHkTvMailHref = function () {
    const spSel = document.getElementById('hk-tv-sp-select');
    const mailBtn = document.getElementById('hk-tv-send-btn');
    if (!spSel || !mailBtn) return;
    const label = spSel.options[spSel.selectedIndex]?.text || 'TV Service Provider';
    const em = spSel.value || 'carry@harekrsnalive.com';
    const body = encodeURIComponent(`Dear ${label},\n\nPlease carry the TV channel 'Hare Krsna' on your network and spread the eternal message of human well being through Krishna Consciousness.\n\nWarm Regards,\nPS: To carry 'Hare Krsna' channel on your network, please contact carry@harekrsnalive.com`);
    mailBtn.href = `mailto:${em}?subject=${encodeURIComponent("Request to Carry 'Hare Krsna' TV Channel")}&body=${body}`;
  };
  window.copyHareKrsnaTvRequest = function () {
    const msg = "Dear (TV Service Provider), Please carry the TV channel 'Hare Krsna' on your network and spread the eternal message of human well being through Krishna Consciousness. Contact: carry@harekrsnalive.com";
    navigator.clipboard?.writeText(msg).then(() => showAppToast('Copied Hare Krsna TV operator request template!')).catch(() => showAppToast(msg));
  };

  function renderIskconUpdatePanels() {
    const lib = window.UPDATE_LIBRARY;
    if (!lib) return;

    // A. Live Temple Radio, Hare Krsna TV Request & 18 Krishna Devotional Stores
    const liveEl = document.getElementById('iskcon-live-media-panel');
    const channels = asArr(lib.liveChannels);
    const stores = asArr(lib.krishnaStores);
    if (liveEl && (channels.length || stores.length)) {
      liveEl.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-tower-broadcast text-amber"></i> Live Temple Radio, Hare Krsna TV &amp; ${stores.length} Devotional Stores</h3>
          <span class="pill-tag">24x7 Broadcasts &amp; Store Directory</span>
        </div>
        <div class="upd-live-grid" style="margin-top:0.85rem;">
          ${channels.map((c) => `
            <div class="upd-live-card">
              <div>
                <span class="upd-live-badge"><span class="upd-live-dot"></span> LIVE ${c.type.toUpperCase()}</span>
                <h4 style="margin:0.35rem 0 0.2rem;font-size:0.95rem;">${escHtml(c.title)}</h4>
                <small style="color:var(--text-dim);">Source: ${escHtml(c.source)}</small>
              </div>
              <div class="resource-btn-row">
                <a href="${escHtml(c.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-play"></i> Open Stream</a>
                <a href="${escHtml(c.portal)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-globe"></i> Portal</a>
              </div>
            </div>
          `).join('')}
          <div class="upd-live-card">
            <div>
              <span class="ekadasi-month">com.harekrsnatv.app &bull; 22 Countries</span>
              <h4 style="margin:0.35rem 0 0.2rem;font-size:0.95rem;">Request Hare Krsna TV on Your Cable / DTH</h4>
              <small style="color:var(--text-dim);">Tata Sky, Airtel, Dish TV, Videocon d2h, DEN, Hathway &amp; 22 global regions.</small>
            </div>
            <div class="resource-btn-row">
              <button type="button" class="btn btn-primary btn-sm" onclick="copyHareKrsnaTvRequest();"><i class="fa-solid fa-copy"></i> Copy Request</button>
              <a href="mailto:support@harekrsnatv.com?subject=Request%20to%20Carry%20Hare%20Krsna%20TV" class="btn btn-outline btn-sm"><i class="fa-solid fa-envelope"></i> Email TV Team</a>
            </div>
          </div>
        </div>

        <div class="hk-tv-shell">
          <div class="hk-tv-orange-tabs" role="tablist">
            <button type="button" class="hk-tv-tab-btn active" onclick="switchHkTvTab('about', this);"><i class="fa-solid fa-tv"></i> About Hare Krsna TV</button>
            <button type="button" class="hk-tv-tab-btn" onclick="switchHkTvTab('watch', this);"><i class="fa-solid fa-satellite-dish"></i> Watch On TV (Global DTH)</button>
            <button type="button" class="hk-tv-tab-btn" onclick="switchHkTvTab('privacy', this);"><i class="fa-solid fa-circle-info"></i> Broadcast &amp; Support</button>
          </div>
          <div id="hk-tv-pane-about" class="hk-tv-tab-body hk-tv-pane">
            <strong>Hare Krsna Television — Non-Profit 24x7 Devotional Channel</strong>
            <p style="font-size:0.82rem;color:var(--text-muted);margin:0.35rem 0;">Official television channel by ISKCON Desire Tree bringing 24x7 Bhagavad-gita, Srimad-Bhagavatam, Kirtan, Darshan &amp; Spiritual talks.</p>
            <div class="resource-btn-row">
              <a href="http://103.250.39.13:82/hls2/cablemafia/index.m3u8" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-play"></i> Launch HLS Stream</a>
              <a href="http://harekrsnalive.com/" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-solid fa-globe"></i> harekrsnalive.com</a>
            </div>
          </div>
          <div id="hk-tv-pane-watch" class="hk-tv-tab-body hk-tv-pane hidden">
            <strong style="font-size:0.86rem;">Request Your Cable / DTH Operator (<code>com.harekrsnatv.app</code>)</strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0.5rem;margin:0.55rem 0;">
              <select id="hk-tv-country-select" onchange="populateHkTvProviders(this.value);" aria-label="Country" style="padding:0.42rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);">
                ${Object.keys(HK_TV_PROVIDERS).map((c) => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join('')}
              </select>
              <select id="hk-tv-sp-select" onchange="updateHkTvMailHref();" aria-label="TV Service Provider" style="padding:0.42rem;border-radius:8px;border:1px solid var(--border-card);background:var(--bg-card);color:var(--text-main);"></select>
            </div>
            <div class="resource-btn-row">
              <a id="hk-tv-send-btn" href="mailto:carry@harekrsnalive.com" class="btn btn-primary btn-sm"><i class="fa-solid fa-envelope"></i> Email Operator</a>
              <button type="button" class="btn btn-outline btn-sm" onclick="copyHareKrsnaTvRequest();"><i class="fa-solid fa-copy"></i> Copy Letter</button>
            </div>
          </div>
          <div id="hk-tv-pane-privacy" class="hk-tv-tab-body hk-tv-pane hidden">
            <p style="font-size:0.82rem;color:var(--text-muted);margin:0;">Channel Distribution Support: <strong>carry@harekrsnalive.com</strong> &bull; Viewer Care: <strong>brijesh@harekrsnalive.com</strong> &bull; +91-22-24376770.</p>
          </div>
        </div>

        ${stores.length ? `
          <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-card);">
            <h4 class="mm-subsection-title"><i class="fa-solid fa-store text-amber"></i> Official ISKCON, BBT &amp; Devotional Book Stores (${stores.length} from <code>com.krishna.store_2.0</code>)</h4>
            <div class="bhajan-links-grid" style="margin-top:0.65rem;">
              ${stores.map((s) => `
                <a href="${escHtml(s.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="justify-content:flex-start;">
                  <i class="fa-solid fa-cart-shopping text-amber"></i> <span>${escHtml(s.label)}</span>
                </a>
              `).join('')}
            </div>
          </div>` : ''}
      `;
    }

    // B. 15 Curated Quotes Galleries + 90 WebP Stickers + 15 Altar Art Backgrounds + Animated GIF
    const galPanel = document.getElementById('iskcon-update-galleries-panel');
    const galleries = asArr(lib.galleries);
    const stickerPacks = asArr(lib.stickerPacks);
    const altarBgs = asArr(lib.altarBgs);
    if (galPanel && (galleries.length || stickerPacks.length || altarBgs.length)) {
      const totalStickers = stickerPacks.reduce((a, sp) => a + asArr(sp.stickers).length, 0);
      galPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-images text-amber"></i> Quotes &amp; Wallpapers (${galleries.length}), Stickers (${totalStickers}) &amp; Altar Art (${altarBgs.length})</h3>
          <span class="pill-tag">Offline Tap-to-Enlarge</span>
        </div>
        <div class="filter-chips" id="upd-gal-chips" style="margin:0.75rem 0;">
          ${galleries.map((g, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-gal="${escHtml(g.id)}">${escHtml(g.title)}</button>`).join('')}
        </div>
        <div id="upd-gal-grid" class="darshan-grid"></div>

        ${stickerPacks.length ? `
          <div style="margin-top:1.35rem;padding-top:1rem;border-top:1px solid var(--border-card);">
            <h4 class="mm-subsection-title"><i class="fa-solid fa-face-smile text-amber"></i> ${totalStickers} Sacred Krishna &amp; Gaura-Nitai Stickers (${stickerPacks.length} Packs from <code>vkstickers_2.1</code>)</h4>
            <div class="filter-chips" id="upd-sticker-chips" style="margin:0.65rem 0;">
              ${stickerPacks.map((sp, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-pack="${escHtml(sp.id)}">${escHtml(sp.title)} (${asArr(sp.stickers).length})</button>`).join('')}
            </div>
            <div id="upd-stickers-grid" class="upd-stickers-grid"></div>
          </div>` : ''}

        ${altarBgs.length ? `
          <div style="margin-top:1.35rem;padding-top:1rem;border-top:1px solid var(--border-card);">
            <h4 class="mm-subsection-title"><i class="fa-solid fa-palette text-amber"></i> Animated Radha-Krishna Darshan GIF &amp; ${altarBgs.length} Temple Altar Shringar Backgrounds</h4>
            <div class="upd-altar-stage" style="margin-top:0.65rem;">
              <div class="upd-gif-card" onclick="openLightbox('images/update/altar-art/radha-krishna-animated.gif', 'Animated Radha-Krishna Darshan', 'com.creative.radhe.krishna.gif');">
                <img src="images/update/altar-art/radha-krishna-animated.gif" alt="Animated Radha Krishna GIF" loading="lazy">
                <small><i class="fa-solid fa-sparkles text-amber"></i> Animated Radha-Krishna Darshan</small>
              </div>
              <div class="upd-gif-card" onclick="openLightbox('images/update/altar-art/aarti_2.png', 'Sacred Altar Arati Lamp & Vigraha', 'radha.krishna.dressup_2.3');">
                <img src="images/update/altar-art/aarti_2.png" alt="Altar Aarti Lamp" style="object-fit:contain;background:#fff7ed;" loading="lazy">
                <small>Altar Shringar Lamp &amp; Props</small>
              </div>
            </div>
            <div class="darshan-grid">
              ${altarBgs.map((bg, i) => `
                <div class="darshan-card" onclick="openLightbox('${escAttr(bg)}', 'Sacred Temple Altar Backdrop #${i + 1}', 'radha.krishna.dressup_2.3');">
                  <img src="${escHtml(bg)}" alt="Temple Altar Backdrop ${i + 1}" loading="lazy">
                  <div class="darshan-card-body"><strong>Altar Backdrop #${i + 1}</strong><small>Offline Wallpaper</small></div>
                </div>
              `).join('')}
            </div>
          </div>` : ''}
      `;
      let activeGalId = galleries[0]?.id || '';
      function drawGallery() {
        const g = galleries.find((x) => x.id === activeGalId) || galleries[0];
        const grid = document.getElementById('upd-gal-grid');
        if (!grid || !g) return;
        const imgs = asArr(g.images);
        grid.innerHTML = imgs.map((im, i) => `
          <div class="darshan-card" onclick="openLightbox('${escAttr(im)}', '${escAttr(g.title)} #${i + 1}', 'Extracted from ${escAttr(g.id)}');">
            <img src="${escHtml(im)}" alt="${escHtml(g.title)}" loading="lazy">
            <div class="darshan-card-body"><strong>${escHtml(g.title)} #${i + 1}</strong><small>${escHtml(g.id)}</small></div>
          </div>
        `).join('');
      }
      drawGallery();
      document.querySelectorAll('#upd-gal-chips .filter-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#upd-gal-chips .filter-chip').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeGalId = btn.dataset.gal;
          drawGallery();
        });
      });

      if (stickerPacks.length) {
        let activePackId = stickerPacks[0].id;
        function drawStickers() {
          const sp = stickerPacks.find((x) => x.id === activePackId) || stickerPacks[0];
          const sGrid = document.getElementById('upd-stickers-grid');
          if (!sGrid || !sp) return;
          sGrid.innerHTML = asArr(sp.stickers).map((st, idx) => `
            <div class="upd-sticker-card" onclick="openLightbox('${escAttr(st)}', '${escAttr(sp.title)} Sticker #${idx + 1}', 'Right-click or save to share on WhatsApp/Telegram');">
              <img src="${escHtml(st)}" alt="${escHtml(sp.title)} Sticker" loading="lazy">
              <small>#${idx + 1}</small>
            </div>
          `).join('');
        }
        drawStickers();
        document.querySelectorAll('#upd-sticker-chips .filter-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            document.querySelectorAll('#upd-sticker-chips .filter-chip').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activePackId = btn.dataset.pack;
            drawStickers();
          });
        });
      }
    }
    window.populateHkTvProviders?.('India');

    // C. Complete 98-App update/ Sacred Library Catalog
    const appsPanel = document.getElementById('iskcon-update-apps-panel');
    const apps = asArr(lib.appsCatalog);
    if (appsPanel && apps.length) {
      const cats = ['all', ...new Set(apps.map((a) => a.category))];
      appsPanel.innerHTML = `
        <div class="card-panel-head">
          <h3><i class="fa-solid fa-cubes text-amber"></i> Complete Sacred Apps Archive (${apps.length} Integrated Apps from <code>update/</code>)</h3>
          <span class="pill-tag">All 98 Modules Mapped</span>
        </div>
        <div class="filter-bar-card" style="margin:0.75rem 0;">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="upd-apps-search" placeholder="Search all 98 integrated apps (e.g., Gita, Narasimha, Aindra, Radhanath, Prabhupada, Ekadasi, vCal, FAQ)...">
          </div>
          <div class="filter-chips" id="upd-apps-cat-chips" style="margin-top:0.55rem;">
            ${cats.map((c, idx) => `<button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-cat="${escHtml(c)}">${c === 'all' ? `All (${apps.length})` : escHtml(c)}</button>`).join('')}
          </div>
        </div>
        <div id="upd-apps-grid" class="upd-apps-grid"></div>
      `;
      let activeCat = 'all';
      function drawApps() {
        const q = (document.getElementById('upd-apps-search')?.value || '').trim().toLowerCase();
        const grid = document.getElementById('upd-apps-grid');
        if (!grid) return;
        const list = apps.filter((a) => (activeCat === 'all' || a.category === activeCat) && (!q || a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)));
        grid.innerHTML = list.map((a) => `
          <article class="upd-app-card">
            <div>
              <span class="ekadasi-month">${escHtml(a.category)}</span>
              <h5>${escHtml(a.name)}</h5>
              <small>${escHtml(a.id)}</small>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">
              <small style="font-weight:700;color:var(--gold-dark);">${a.mp3Count ? `${a.mp3Count} MP3` : ''}${a.mp3Count && a.imgCount ? ' • ' : ''}${a.imgCount ? `${a.imgCount} Img` : ''}${!a.mp3Count && !a.imgCount ? 'Text / Stream / Native' : ''}</small>
              <button type="button" class="btn btn-outline btn-sm" onclick="openUpdateAppModal('${escAttr(a.id)}');"><i class="fa-solid fa-folder-open"></i> Inspect</button>
            </div>
          </article>
        `).join('') || '<p style="color:var(--text-dim);">No apps match your search.</p>';
      }
      drawApps();
      document.getElementById('upd-apps-search')?.addEventListener('input', drawApps);
      document.querySelectorAll('#upd-apps-cat-chips .filter-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#upd-apps-cat-chips .filter-chip').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCat = btn.dataset.cat;
          drawApps();
        });
      });
    }
  }

  function initUpdateLibraryFeatures() {
    renderMmJapaBoxPanel();
    renderVigrahaStotramsPanel();
    renderVigrahaDarshanStudio();
    renderSravanamUpdatePanels();
    renderKirtanamUpdatePlayer();
    renderKrsnaDailyFeedPanel();
    renderIskconUpdatePanels();
  }

  // =========================================================================
  // 6. INITIALIZATION
  // =========================================================================
  function init() {
    if (localStorage.getItem('scm_theme') === 'dark') {
      document.body.classList.remove('theme-light');
      document.body.classList.add('theme-dark');
      const icon = document.getElementById('theme-toggle-icon');
      if (icon) icon.className = 'fa-solid fa-sun';
    }

    initIconFlowerGlow();
    initNavAndDrawer();
    initBrandIconDoubleTap();
    applyCustomAppIdentity();
    initHeroSlideshow();
    loadJapaState();
    renderMahaMantraArchive();
    renderEkadasis();
    initVaisnavaReminder();
    renderTulasiArchive();
    renderDamodarastakam();
    renderVigrahaArchive();
    renderBooks();
    renderSravanamArchive();
    renderKirtanam();
    renderDarshan();
    renderIskconHub();
    initUpdateLibraryFeatures();
    initUniversalSearch();
    applyUiTranslations(true);
    initDomI18nObserver();

    const uoSearchInput = document.getElementById('uo-lang-search');
    const uoSearchClear = document.getElementById('uo-lang-search-clear');
    if (uoSearchInput) {
      uoSearchInput.addEventListener('input', () => {
        langDialogState.searchQuery = uoSearchInput.value;
        uoSearchClear?.classList.toggle('hidden', !uoSearchInput.value);
        renderLanguageList();
      });
    }
    if (uoSearchClear && uoSearchInput) {
      uoSearchClear.addEventListener('click', () => {
        uoSearchInput.value = '';
        langDialogState.searchQuery = '';
        uoSearchClear.classList.add('hidden');
        renderLanguageList();
        uoSearchInput.focus();
      });
    }

    // Activate initial single-page view (#home or valid URL hash section)
    const rawHash = (window.location.hash || '').replace(/^#/, '');
    const initialHash = rawHash === 'jai-baladev' ? 'iskcon' : rawHash;
    navigateToSection(VIEW_SECTIONS.includes(initialHash) ? initialHash : 'home', false);

    document.getElementById('js-video-search')?.addEventListener('input', renderJagatSakshiVideos);

    document.getElementById('mm-article-search')?.addEventListener('input', renderMmArticles);
    document.querySelectorAll('#mm-article-cat-filters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#mm-article-cat-filters .filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentMmCat = btn.dataset.cat;
        renderMmArticles();
      });
    });

    document.getElementById('ekadasi-search')?.addEventListener('input', renderEkadasis);
    document.querySelectorAll('#ekadasi-paksha-filters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.filter) return;
        document.querySelectorAll('#ekadasi-paksha-filters .filter-chip[data-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentEkadasiFilter = btn.dataset.filter;
        renderEkadasis();
      });
    });

    document.getElementById('books-search')?.addEventListener('input', renderBooks);
    document.querySelectorAll('#books-cat-filters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#books-cat-filters .filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentBookCat = btn.dataset.cat;
        renderBooks();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

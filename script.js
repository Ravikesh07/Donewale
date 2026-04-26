const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const langButtons = document.querySelectorAll(".lang-btn");
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const filterChips = document.querySelectorAll(".filter-chip");
const interactiveCards = document.querySelectorAll(".interactive-card");
const sections = document.querySelectorAll("main section[id]");
const postModal = document.querySelector("#post-modal");
const postModalImage = document.querySelector("#post-modal-image");
const postModalTag = document.querySelector("#post-modal-tag");
const postModalTitle = document.querySelector("#post-modal-title");
const postModalAuthor = document.querySelector("#post-modal-author");
const postModalDate = document.querySelector("#post-modal-date");
const postModalCopy = document.querySelector("#post-modal-copy");
const closePostButtons = document.querySelectorAll("[data-close-post]");

const translations = {
  en: {
    "brand.tagline": "Discover Nature",
    menu: "Menu",
    "nav.home": "Home",
    "nav.about": "About Done",
    "nav.nature": "Nature & Beauty",
    "nav.culture": "People & Culture",
    "nav.villages": "Villages",
    "nav.location": "Location",
    "nav.blog": "Blog",
    "hero.title": "Done Wale",
    "hero.subtitle": "Not just a place, but an identity",
    "hero.description": "Discover the breathtaking beauty of Done, located inside Valmiki Tiger Reserve in West Champaran, Bihar.",
    "hero.cta": "Explore Done",
    "about.title": "About Done",
    "about.text": "Done is a region of natural beauty and cultural richness located in West Champaran, Bihar, India.",
    "about.stat1": "24+ villages",
    "about.stat2": "Rich cultural heritage",
    "about.stat3": "Natural Beauty",
    "about.detail1Title": "What is Done?",
    "about.detail1Text": "Done is a beautiful region located in the Ramnagar block of West Champaran district in Bihar. The entire area lies within the Valmiki Tiger Reserve. More than 24 villages are spread across this region, with a combined population of roughly 40,000 to 50,000 people.",
    "about.detail2Title": "Natural Beauty",
    "about.detail2Text": "Done is surrounded by dense forests, rivers, and hills. According to local elders, this striking landscape is the reason the place came to be known as Done. The lush greenery, flowing rivers, and rising hills together make the region especially beautiful and distinctive.",
    "about.detail3Title": "People and Culture",
    "about.detail3Text": "The people of Done are known for their calm nature, honesty, and hard work. Even in difficult conditions, they are respected for their simplicity and dedication. The unity between villages and the strength of local traditions remain one of the region's greatest assets.",
    "about.detail4Title": "Geographic Importance",
    "about.detail4Text": "Done has special geographic importance as it is considered one of the last points of Bihar and India in this direction. Beyond it, the border of Nepal begins directly. This makes Done not only naturally rich, but also highly important from a geographic point of view.",
    "about.gallery1Title": "Changing Skies Over Done",
    "about.gallery1Text": "This view captures the dramatic sky and green fields of Done, showing how weather and land together shape the mood of the region.",
    "about.gallery2Title": "Seasonal Bloom",
    "about.gallery2Text": "The yellow flowering fields reflect the agricultural richness of Done and the quiet beauty found in everyday village landscapes.",
    "about.gallery3Title": "River and Open Land",
    "about.gallery3Text": "The flowing river and open banks show how water remains central to life, farming, and movement across the Done region.",
    "about.gallery4Title": "Forest Edge and Hill Face",
    "about.gallery4Text": "This rocky forest setting highlights the rugged terrain of Done, where streams, slopes, and greenery meet in one landscape.",
    "about.gallery5Title": "Road Through the Villages",
    "about.gallery5Text": "Local roads like this connect homes, fields, and nearby settlements, making everyday travel and village relationships possible.",
    "about.gallery6Title": "Gateway to the Reserve Belt",
    "about.gallery6Text": "This entrance scene reflects Done's close relationship with the forest zone and the protective presence of the reserve landscape.",
    "about.gallery7Title": "Fields of Daily Life",
    "about.gallery7Text": "The wet fields and growing crops represent the farming rhythm of Done, where agriculture remains central to livelihood and identity.",
    "explore.title": "Explore Done",
    "explore.card1.title": "Nature & Beauty",
    "explore.card1.text": "Forests, rivers, and hills",
    "explore.card2.title": "People & Culture",
    "explore.card2.text": "Traditions, honesty, and hard work",
    "location.heroTitle": "Location",
    "location.heroSubtitle": "India-Nepal Border Significance",
    "location.lead": "Done lies at the strategic India-Nepal border region, making it a unique cultural crossroads. The location has shaped the identity and traditions of its people.",
    "location.geoTitle": "Geographic Location",
    "location.stateLabel": "State",
    "location.stateValue": "Bihar, India",
    "location.districtLabel": "District",
    "location.districtValue": "West Champaran",
    "location.regionLabel": "Region",
    "location.regionValue": "Valmiki Tiger Reserve Area",
    "location.coordinatesLabel": "Coordinates",
    "location.coordinatesValue": "Approximately 27.5°N, 84.5°E",
    "location.elevationLabel": "Elevation",
    "location.elevationValue": "150-500 meters above sea level",
    "location.borderTitle": "India-Nepal Border Significance",
    "location.borderCard1Title": "Strategic Importance",
    "location.borderCard1Text1": "Done's location at the India-Nepal border makes it a region of significant strategic and cultural importance. The border region has historically served as a meeting point of different cultures, traditions, and trade routes.",
    "location.borderCard1Text2": "The proximity to Nepal has influenced the region's culture, architecture, and traditions, creating a unique blend of Indian and Himalayan influences.",
    "location.borderCard1Text3": "This strategic location has also made Done an important area for wildlife conservation and environmental protection efforts.",
    "location.borderCard2Title": "Cultural Exchange",
    "location.borderCard2Text1": "The border region has facilitated centuries of cultural exchange between Indian and Nepali communities. This exchange is visible in the local language, customs, and traditions.",
    "location.borderCard2Text2": "Many families have connections on both sides of the border, and traditional practices often reflect influences from both nations.",
    "location.borderCard2Text3": "Trade and commerce have historically connected the region to broader Himalayan trade networks, bringing goods and ideas from across the region.",
    "location.reserveTitle": "Valmiki Tiger Reserve",
    "location.reserveText": "Valmiki Tiger Reserve is one of India's most important wildlife sanctuaries, spanning across the India-Nepal border. Named after the ancient sage Valmiki, this reserve is a testament to the region's spiritual and natural heritage.",
    "location.reserveStat1Title": "Area",
    "location.reserveStat1Text": "Approximately 880 square kilometers of protected forest area",
    "location.reserveStat2Title": "Establishment",
    "location.reserveStat2Text": "Established in 1976 as a wildlife sanctuary, upgraded to Tiger Reserve in 2010",
    "location.reserveStat3Title": "Wildlife",
    "location.reserveStat3Text": "Home to Bengal tigers, elephants, and over 300 bird species",
    "location.climateTitle": "Climate & Seasons",
    "location.season1Title": "Monsoon (June-September)",
    "location.season1Text": "Heavy rainfall brings the landscape to life. Rivers swell with water, and the forests become lush and green. This is a crucial season for agriculture and wildlife.",
    "location.season2Title": "Winter (October-February)",
    "location.season2Text": "Cool, pleasant weather with clear skies. This is the best season for visiting Done, with comfortable temperatures and excellent visibility.",
    "location.season3Title": "Summer (March-May)",
    "location.season3Text": "Warm temperatures with occasional pre-monsoon showers. The region experiences significant heat, but early mornings and evenings remain pleasant.",
    "location.season4Title": "Spring (February-March)",
    "location.season4Text": "A beautiful transition season with blooming flowers and moderate temperatures. Perfect for nature walks and photography.",
    "location.reachTitle": "How to Reach",
    "location.reach1Title": "By Air",
    "location.reach1Text": "The nearest major airport is Patna International Airport (approximately 200 km away). From there, you can hire a taxi or take a bus to reach Done.",
    "location.reach2Title": "By Road",
    "location.reach2Text": "Well-maintained roads connect Done to nearby towns and cities. Regular bus services are available from Patna, Muzaffarpur, and other nearby cities.",
    "location.reach3Title": "By Train",
    "location.reach3Text": "Raxaul Railway Station is the nearest major railway station. Regular trains connect Raxaul to major Indian cities.",
    "location.reach4Title": "Best Time to Visit",
    "location.reach4Text": "October to March is the ideal time to visit Done, with pleasant weather and clear skies perfect for exploring the region.",
    "villages.title": "Major Villages of Done",
    "villages.text": "These are some of the largest and most important villages in the Done region, each contributing to its social and cultural identity.",
    "villages.roadTitle": "Village Road of Done",
    "villages.roadText": "This road reflects the rural lifeline of the Done region, connecting villages, forest edges, and everyday movement. It represents how local roads shape access, travel, and the shared rhythm of village life.",
    "stories.intro": "Explore the rich tapestry of stories from Done. From traditional songs to contemporary narratives, discover what makes this region truly special.",
    "stories.filter1": "All",
    "stories.filter2": "Stories",
    "stories.filter3": "Songs",
    "stories.filter4": "News",
    "stories.card1.tag": "Story",
    "stories.card1.title": "The Legend of Valmiki: A Sacred Connection",
    "stories.card1.text": "Discover the ancient legend of sage Valmiki and how it shaped the spiritual identity of Done.",
    "stories.card1.author": "Local Historian",
    "stories.card2.tag": "News",
    "stories.card2.title": "Traditional Farming Practices of Done",
    "stories.card2.text": "Learn about the sustainable agricultural methods that have sustained communities for generations.",
    "stories.card2.author": "Agricultural Expert",
    "stories.card3.tag": "Song",
    "stories.card3.title": "Done Ka Geet: Songs of the Soil",
    "stories.card3.text": "Explore the traditional folk songs that celebrate the beauty and spirit of Done.",
    "stories.card3.author": "Folk Musician",
    "stories.card4.tag": "News",
    "stories.card4.title": "Wildlife Conservation Efforts in Valmiki Tiger Reserve",
    "stories.card4.text": "Recent initiatives to protect endangered species and preserve the natural habitat.",
    "stories.card4.author": "Wildlife Conservationist",
    "stories.card5.tag": "Story",
    "stories.card5.title": "The River's Gift: Stories from the Riverbank",
    "stories.card5.text": "Tales of life, livelihood, and connection to the rivers of Done.",
    "stories.card5.author": "Local Storyteller",
    "stories.card6.tag": "News",
    "stories.card6.title": "Celebrating Done: Festival Season in Full Swing",
    "stories.card6.text": "How communities come together to celebrate traditions and strengthen bonds.",
    "stories.card6.author": "Cultural Observer",
    "blog.tag": "News",
    "blog.title": "Celebrating Done: Festival Season in Full Swing",
    "blog.author": "Cultural Observer",
    "blog.p1": "Festival season in Done is a time of joy, celebration, and community bonding. From Diwali to Holi, each festival brings unique traditions and rituals.",
    "blog.p2": "These celebrations are not just religious observances but opportunities for communities to gather, share meals, and strengthen social ties. Traditional music, dance, and food play central roles in these celebrations.",
    "blog.p3": "The festivals also attract visitors from neighboring regions, creating opportunities for cultural exchange and economic activity.",
    "riverBlog.tag": "Story",
    "riverBlog.title": "The River's Gift: Stories from the Riverbank",
    "riverBlog.author": "Local Storyteller",
    "riverBlog.p1": "The rivers of Done are more than just water bodies; they are lifelines that sustain communities. Along the riverbanks, generations have built their lives, creating stories of resilience and adaptation.",
    "riverBlog.p2": "Fishermen, farmers, and traders have developed unique relationships with the rivers, understanding their rhythms and seasons. These stories reflect a deep ecological knowledge and spiritual connection.",
    "riverBlog.p3": "The rivers also serve as meeting points where communities gather, share stories, and celebrate their shared heritage.",
    "video.title": "Watch Done Wale",
    "video.text": "Watch stories, culture, and nature from the official Done Wale YouTube channel.",
    "video.followTitle": "Follow Done Wale Online",
    "video.followText": "Stay connected through Facebook, Instagram, and YouTube for updates, stories, and videos.",
    "video.youtubeTag": "YouTube",
    "video.youtubeTitle": "Featured YouTube Video",
    "video.youtubeText": "Watch this featured video from Done Wale on YouTube.",
    "video.watchYoutube": "Watch on YouTube",
    "video.facebookTag": "Facebook",
    "video.facebookTitle": "Featured Facebook Video",
    "video.facebookText": "Open the official Done Wale Facebook video and watch it directly on Facebook.",
    "video.watchFacebook": "Watch on Facebook",
    "footer.line": "Done - our identity, our soil",
    "footer.quick": "Quick Links",
    "footer.more": "More",
    "footer.location": "Location",
    "footer.follow": "Follow Us"
  },
  hi: {
    "brand.tagline": "प्रकृति की खोज",
    menu: "मेनू",
    "nav.home": "होम",
    "nav.about": "दोन के बारे में",
    "nav.nature": "प्रकृति और सौंदर्य",
    "nav.culture": "लोग और संस्कृति",
    "nav.villages": "गांव",
    "nav.location": "स्थान",
    "nav.blog": "ब्लॉग",
    "hero.title": "Done Wale",
    "hero.subtitle": "सिर्फ एक जगह नहीं, यह एक पहचान है",
    "hero.description": "दोन की अद्भुत सुंदरता की खोज करें, जो वाल्मीकि टाइगर रिजर्व के अंदर पश्चिम चंपारण, बिहार में स्थित है",
    "hero.cta": "दोन की खोज करें",
    "about.title": "दोन के बारे में",
    "about.text": "दोन प्राकृतिक सौंदर्य और सांस्कृतिक समृद्धि का एक क्षेत्र है, जो पश्चिम चंपारण, बिहार, भारत में स्थित है।",
    "about.stat1": "24+ गांव",
    "about.stat2": "समृद्ध सांस्कृतिक विरासत",
    "about.stat3": "प्राकृतिक सौंदर्य",
    "about.detail1Title": "दोन क्या है?",
    "about.detail1Text": "दोन, बिहार के पश्चिमी चम्पारण ज़िले के रामनगर प्रखंड में स्थित एक खूबसूरत इलाका है। यह पूरा क्षेत्र वाल्मीकि टाइगर रिज़र्व के अंदर बसा हुआ है। यहाँ लगभग 24 से अधिक गाँव बसे हुए हैं, जिनकी कुल जनसंख्या करीब 40 से 50 हज़ार है।",
    "about.detail2Title": "प्राकृतिक सुंदरता",
    "about.detail2Text": "दोन चारों ओर से घने जंगलों, नदियों और पहाड़ों से घिरा हुआ है। यही कारण है कि इस जगह का नाम दोन पड़ा—ऐसा हमारे बुज़ुर्गों का कहना है। इस इलाके की प्राकृतिक छटा इसे और भी अद्वितीय बनाती है। यहाँ का जंगल हरियाली से भरा है, नदियाँ कल-कल बहती हैं और पहाड़ इसकी सुंदरता में चार चाँद लगाते हैं।",
    "about.detail3Title": "लोग और संस्कृति",
    "about.detail3Text": "दोन के लोग बेहद संत स्वभाव, ईमानदार और मेहनती होते हैं। कठिन परिस्थितियों के बावजूद वे अपनी मेहनत और सादगी के लिए जाने जाते हैं। गाँवों की आपसी एकजुटता और पारंपरिक संस्कृति आज भी यहाँ की सबसे बड़ी ताक़त है।",
    "about.detail4Title": "भौगोलिक महत्व",
    "about.detail4Text": "दोन का एक और विशेष महत्व है—यहाँ से बिहार और भारत का अंतिम बिंदु माना जाता है। इसके बाद सीधे नेपाल की सीमा शुरू हो जाती है। इस तरह, दोन न सिर्फ प्राकृतिक रूप से समृद्ध है बल्कि भौगोलिक दृष्टि से भी बेहद महत्वपूर्ण स्थान रखता है।",
    "about.gallery1Title": "दोन का बदलता आकाश",
    "about.gallery1Text": "यह दृश्य दोन के खेतों और बदलते आसमान को दिखाता है, जहाँ मौसम और धरती मिलकर पूरे क्षेत्र का स्वभाव बनाते हैं।",
    "about.gallery2Title": "मौसमी फूलों की छटा",
    "about.gallery2Text": "पीले फूलों से भरे खेत दोन की कृषि समृद्धि और गांवों की शांत प्राकृतिक सुंदरता को दर्शाते हैं।",
    "about.gallery3Title": "नदी और खुला भू-दृश्य",
    "about.gallery3Text": "बहती नदी और खुले किनारे दिखाते हैं कि पानी आज भी दोन के जीवन, खेती और आवागमन का मुख्य आधार है।",
    "about.gallery4Title": "जंगल का किनारा और पहाड़ी स्वरूप",
    "about.gallery4Text": "यह पथरीला और हरियाली से घिरा दृश्य दोन की विविध भू-आकृति को दिखाता है, जहाँ ढलान, जलधारा और जंगल एक साथ दिखाई देते हैं।",
    "about.gallery5Title": "गांवों को जोड़ती सड़क",
    "about.gallery5Text": "ऐसी सड़कें घरों, खेतों और आसपास के गांवों को जोड़ती हैं, जिससे रोज़मर्रा का जीवन और आपसी संपर्क बना रहता है।",
    "about.gallery6Title": "रिजर्व क्षेत्र का प्रवेश द्वार",
    "about.gallery6Text": "यह दृश्य दिखाता है कि दोन का जीवन जंगल और रिजर्व क्षेत्र से कितनी गहराई से जुड़ा हुआ है।",
    "about.gallery7Title": "खेती और जीवन की धड़कन",
    "about.gallery7Text": "जलभरे खेत और उगती फसलें इस बात का प्रतीक हैं कि खेती आज भी दोन की आजीविका और पहचान का केंद्र है।",
    "explore.title": "Explore Done",
    "explore.card1.title": "प्रकृति और सौंदर्य",
    "explore.card1.text": "जंगल, नदियां, और पहाड़",
    "explore.card2.title": "लोग और संस्कृति",
    "explore.card2.text": "परंपराएं, ईमानदारी, और कड़ी मेहनत",
    "location.heroTitle": "स्थान",
    "location.heroSubtitle": "भारत-नेपाल सीमा का महत्व",
    "location.lead": "दोन भारत-नेपाल सीमा क्षेत्र में स्थित है, जो इसे एक अनोखा सांस्कृतिक संगम बनाता है। इस स्थान ने यहां के लोगों की पहचान और परंपराओं को गहराई से प्रभावित किया है।",
    "location.geoTitle": "भौगोलिक स्थिति",
    "location.stateLabel": "राज्य",
    "location.stateValue": "बिहार, भारत",
    "location.districtLabel": "जिला",
    "location.districtValue": "पश्चिम चंपारण",
    "location.regionLabel": "क्षेत्र",
    "location.regionValue": "वाल्मीकि टाइगर रिजर्व क्षेत्र",
    "location.coordinatesLabel": "निर्देशांक",
    "location.coordinatesValue": "लगभग 27.5° उत्तर, 84.5° पूर्व",
    "location.elevationLabel": "ऊंचाई",
    "location.elevationValue": "समुद्र तल से लगभग 150-500 मीटर",
    "location.borderTitle": "भारत-नेपाल सीमा का महत्व",
    "location.borderCard1Title": "रणनीतिक महत्व",
    "location.borderCard1Text1": "भारत-नेपाल सीमा पर स्थित होने के कारण दोन रणनीतिक और सांस्कृतिक दृष्टि से अत्यंत महत्वपूर्ण क्षेत्र है। यह सीमा क्षेत्र ऐतिहासिक रूप से विभिन्न संस्कृतियों, परंपराओं और व्यापार मार्गों का मिलन बिंदु रहा है।",
    "location.borderCard1Text2": "नेपाल की निकटता ने यहां की संस्कृति, स्थापत्य और परंपराओं को प्रभावित किया है, जिससे भारतीय और हिमालयी प्रभावों का अनोखा मिश्रण बना है।",
    "location.borderCard1Text3": "इस रणनीतिक स्थिति ने दोन को वन्यजीव संरक्षण और पर्यावरणीय सुरक्षा के लिए भी महत्वपूर्ण क्षेत्र बनाया है।",
    "location.borderCard2Title": "सांस्कृतिक आदान-प्रदान",
    "location.borderCard2Text1": "सीमा क्षेत्र ने भारतीय और नेपाली समुदायों के बीच सदियों से सांस्कृतिक आदान-प्रदान को बढ़ावा दिया है। यह आदान-प्रदान स्थानीय भाषा, रीति-रिवाजों और परंपराओं में स्पष्ट दिखाई देता है।",
    "location.borderCard2Text2": "कई परिवारों के रिश्ते सीमा के दोनों ओर हैं, और पारंपरिक जीवनशैली में दोनों देशों के प्रभाव देखे जा सकते हैं।",
    "location.borderCard2Text3": "व्यापार और वाणिज्य ने इस क्षेत्र को व्यापक हिमालयी व्यापार नेटवर्क से जोड़ा, जिससे विचारों और वस्तुओं का आदान-प्रदान हुआ।",
    "location.reserveTitle": "वाल्मीकि टाइगर रिजर्व",
    "location.reserveText": "वाल्मीकि टाइगर रिजर्व भारत के सबसे महत्वपूर्ण वन्यजीव अभयारण्यों में से एक है, जो भारत-नेपाल सीमा तक फैला हुआ है। प्राचीन ऋषि वाल्मीकि के नाम पर स्थापित यह रिजर्व क्षेत्र की आध्यात्मिक और प्राकृतिक विरासत का प्रतीक है।",
    "location.reserveStat1Title": "क्षेत्रफल",
    "location.reserveStat1Text": "लगभग 880 वर्ग किलोमीटर संरक्षित वन क्षेत्र",
    "location.reserveStat2Title": "स्थापना",
    "location.reserveStat2Text": "1976 में वन्यजीव अभयारण्य के रूप में स्थापित, 2010 में टाइगर रिजर्व के रूप में उन्नत",
    "location.reserveStat3Title": "वन्यजीव",
    "location.reserveStat3Text": "बंगाल टाइगर, हाथी और 300 से अधिक पक्षी प्रजातियों का घर",
    "location.climateTitle": "जलवायु और ऋतुएं",
    "location.season1Title": "मानसून (जून-सितंबर)",
    "location.season1Text": "भारी वर्षा इस पूरे भू-दृश्य को जीवंत बना देती है। नदियां भर जाती हैं और जंगल हरे-भरे हो उठते हैं। यह कृषि और वन्यजीव दोनों के लिए महत्वपूर्ण मौसम है।",
    "location.season2Title": "शीत ऋतु (अक्टूबर-फरवरी)",
    "location.season2Text": "ठंडा, सुहावना मौसम और साफ आसमान। यह दोन घूमने का सबसे अच्छा समय है, जब तापमान आरामदायक और दृश्यता उत्कृष्ट रहती है।",
    "location.season3Title": "ग्रीष्म ऋतु (मार्च-मई)",
    "location.season3Text": "गर्म तापमान के साथ कभी-कभी प्री-मानसून बारिश होती है। दिन में गर्मी अधिक होती है, लेकिन सुबह और शाम अपेक्षाकृत सुहानी रहती हैं।",
    "location.season4Title": "वसंत (फरवरी-मार्च)",
    "location.season4Text": "यह एक सुंदर संक्रमणकालीन ऋतु है जिसमें फूल खिलते हैं और तापमान मध्यम रहता है। प्रकृति भ्रमण और फोटोग्राफी के लिए उपयुक्त समय।",
    "location.reachTitle": "कैसे पहुंचें",
    "location.reach1Title": "हवाई मार्ग से",
    "location.reach1Text": "निकटतम प्रमुख हवाई अड्डा पटना अंतरराष्ट्रीय हवाई अड्डा है, जो लगभग 200 किमी दूर है। वहां से टैक्सी किराए पर लेकर या बस से दोन पहुंचा जा सकता है।",
    "location.reach2Title": "सड़क मार्ग से",
    "location.reach2Text": "सुव्यवस्थित सड़कें दोन को आसपास के कस्बों और शहरों से जोड़ती हैं। पटना, मुजफ्फरपुर और अन्य नजदीकी शहरों से नियमित बस सेवाएं उपलब्ध हैं।",
    "location.reach3Title": "रेल मार्ग से",
    "location.reach3Text": "रक्सौल रेलवे स्टेशन निकटतम प्रमुख रेलवे स्टेशन है। रक्सौल भारत के कई प्रमुख शहरों से रेल द्वारा जुड़ा हुआ है।",
    "location.reach4Title": "घूमने का सबसे अच्छा समय",
    "location.reach4Text": "अक्टूबर से मार्च तक का समय दोन घूमने के लिए आदर्श है, जब मौसम सुहावना और आसमान साफ रहता है।",
    "villages.title": "दोन के प्रमुख गांव",
    "villages.text": "ये दोन क्षेत्र के बड़े और महत्वपूर्ण गांव हैं, जो इसकी सामाजिक, सांस्कृतिक और ग्रामीण पहचान को मजबूत बनाते हैं।",
    "villages.roadTitle": "दोन का गांव मार्ग",
    "villages.roadText": "यह सड़क दोन क्षेत्र की ग्रामीण जीवनरेखा को दर्शाती है, जो गांवों, जंगल के किनारों और दैनिक आवागमन को जोड़ती है। यह दिखाती है कि स्थानीय मार्ग किस तरह पहुंच, यात्रा और गांव के साझा जीवन को आकार देते हैं।",
    "stories.intro": "दोन से कहानियों के समृद्ध ताने-बाने की खोज करें। पारंपरिक गीतों से लेकर समकालीन आख्यानों तक, खोजें कि यह क्षेत्र वास्तव में क्या विशेष बनाता है।",
    "stories.filter1": "All",
    "stories.filter2": "Stories",
    "stories.filter3": "Songs",
    "stories.filter4": "News",
    "stories.card1.tag": "Story",
    "stories.card1.title": "The Legend of Valmiki: A Sacred Connection",
    "stories.card1.text": "ऋषि वाल्मीकि की प्राचीन कथा और दोन की आध्यात्मिक पहचान पर उसके प्रभाव को जानें।",
    "stories.card1.author": "Local Historian",
    "stories.card2.tag": "News",
    "stories.card2.title": "Traditional Farming Practices of Done",
    "stories.card2.text": "उन टिकाऊ कृषि पद्धतियों के बारे में जानें जिन्होंने पीढ़ियों से समुदायों को सहारा दिया है।",
    "stories.card2.author": "Agricultural Expert",
    "stories.card3.tag": "Song",
    "stories.card3.title": "Done Ka Geet: Songs of the Soil",
    "stories.card3.text": "उन लोकगीतों को सुनें जो दोन की सुंदरता और आत्मा का उत्सव मनाते हैं।",
    "stories.card3.author": "Folk Musician",
    "stories.card4.tag": "News",
    "stories.card4.title": "Wildlife Conservation Efforts in Valmiki Tiger Reserve",
    "stories.card4.text": "प्राकृतिक आवास को बचाने और संकटग्रस्त जीवों की रक्षा के हालिया प्रयास।",
    "stories.card4.author": "Wildlife Conservationist",
    "stories.card5.tag": "Story",
    "stories.card5.title": "The River's Gift: Stories from the Riverbank",
    "stories.card5.text": "दोन की नदियों से जुड़ी जीविका, जीवन और रिश्तों की कहानियां।",
    "stories.card5.author": "Local Storyteller",
    "stories.card6.tag": "News",
    "stories.card6.title": "Celebrating Done: Festival Season in Full Swing",
    "stories.card6.text": "कैसे समुदाय परंपराओं का उत्सव मनाने और रिश्तों को मजबूत करने के लिए साथ आते हैं।",
    "stories.card6.author": "Cultural Observer",
    "blog.tag": "News",
    "blog.title": "Celebrating Done: Festival Season in Full Swing",
    "blog.author": "Cultural Observer",
    "blog.p1": "दोन में त्योहारों का मौसम खुशी, उत्सव और सामुदायिक जुड़ाव का समय होता है। दिवाली से होली तक, हर त्योहार अपनी अनोखी परंपराएं और रीति-रिवाज लेकर आता है।",
    "blog.p2": "ये उत्सव केवल धार्मिक अवसर नहीं हैं, बल्कि ऐसे मौके हैं जब समुदाय एक साथ आते हैं, भोजन साझा करते हैं और सामाजिक संबंधों को मजबूत बनाते हैं। पारंपरिक संगीत, नृत्य और भोजन इन समारोहों के केंद्र में होते हैं।",
    "blog.p3": "ये त्योहार आसपास के क्षेत्रों से आने वाले आगंतुकों को भी आकर्षित करते हैं, जिससे सांस्कृतिक आदान-प्रदान और आर्थिक गतिविधियों के अवसर बनते हैं।",
    "riverBlog.tag": "Story",
    "riverBlog.title": "The River's Gift: Stories from the Riverbank",
    "riverBlog.author": "Local Storyteller",
    "riverBlog.p1": "दोन की नदियाँ केवल जलधाराएँ नहीं हैं; वे जीवनरेखाएँ हैं जो समुदायों को सहारा देती हैं। नदी किनारों पर पीढ़ियों ने अपना जीवन बसाया है और संघर्ष व अनुकूलन की कहानियाँ रची हैं।",
    "riverBlog.p2": "मछुआरों, किसानों और व्यापारियों ने नदियों के साथ अनोखे संबंध विकसित किए हैं, उनके मौसम और प्रवाह को समझते हुए। ये कहानियाँ गहरे पारिस्थितिक ज्ञान और आध्यात्मिक जुड़ाव को दर्शाती हैं।",
    "riverBlog.p3": "नदियाँ ऐसे मिलन-स्थल भी हैं जहाँ समुदाय इकट्ठा होते हैं, कहानियाँ साझा करते हैं और अपनी साझा विरासत का उत्सव मनाते हैं।",
    "video.title": "Done Wale देखें",
    "video.text": "आधिकारिक Done Wale YouTube चैनल से कहानियां, संस्कृति और प्रकृति देखें।",
    "video.followTitle": "Done Wale को ऑनलाइन फॉलो करें",
    "video.followText": "अपडेट, कहानियों और वीडियो के लिए Facebook, Instagram और YouTube पर जुड़े रहें।",
    "video.youtubeTag": "YouTube",
    "video.youtubeTitle": "फीचर्ड YouTube वीडियो",
    "video.youtubeText": "Done Wale का यह खास वीडियो YouTube पर देखें।",
    "video.watchYoutube": "YouTube पर देखें",
    "video.facebookTag": "Facebook",
    "video.facebookTitle": "फीचर्ड Facebook वीडियो",
    "video.facebookText": "आधिकारिक Done Wale Facebook वीडियो सीधे Facebook पर देखें।",
    "video.watchFacebook": "Facebook पर देखें",
    "footer.line": "दोन - हमारी पहचान, हमारी मिट्टी",
    "footer.quick": "Quick Links",
    "footer.more": "More",
    "footer.location": "Location",
    "footer.follow": "Follow Us"
  }
};

const posts = {
  valmiki: {
    tagKey: "stories.card1.tag",
    titleKey: "stories.card1.title",
    authorKey: "stories.card1.author",
    date: "3/15/2024",
    image: "hero-doon-landscape.webp",
    alt: "Valmiki landscape",
    paragraphs: {
      en: [
        "The story of sage Valmiki remains deeply woven into the cultural memory of Done. Many people in the region see the surrounding forests and river valleys as places where devotion, reflection, and transformation have long shaped local identity.",
        "Through songs, oral traditions, and village storytelling, the legend continues to connect younger generations with a sense of place. It gives spiritual meaning to the wider landscape and helps explain why the region is remembered with pride.",
        "For visitors and residents alike, the Valmiki connection offers more than myth. It adds emotional depth to Done, linking the beauty of the land with stories of wisdom, patience, and renewal."
      ],
      hi: [
        "ऋषि वाल्मीकि की कथा दोन की सांस्कृतिक स्मृति में गहराई से बसी हुई है। यहां के कई लोग आसपास के जंगलों और नदी घाटियों को ऐसे स्थानों के रूप में देखते हैं जहां भक्ति, चिंतन और परिवर्तन ने स्थानीय पहचान को आकार दिया।",
        "गीतों, लोककथाओं और गांवों की मौखिक परंपराओं के माध्यम से यह कथा नई पीढ़ियों को अपनी भूमि से जोड़ती रहती है। इससे पूरे क्षेत्र को आध्यात्मिक अर्थ मिलता है और लोग इसे गर्व के साथ याद करते हैं।",
        "आने वालों और यहां रहने वालों दोनों के लिए वाल्मीकि की यह कथा केवल मिथक नहीं है। यह दोन की सुंदरता को ज्ञान, धैर्य और नवजीवन की भावनाओं से जोड़ती है।"
      ]
    }
  },
  farming: {
    tagKey: "stories.card2.tag",
    titleKey: "stories.card2.title",
    authorKey: "stories.card2.author",
    date: "3/10/2024",
    image: "village-culture-people.webp",
    alt: "Traditional farming in Done",
    paragraphs: {
      en: [
        "Traditional farming in Done is shaped by the land, seasons, and a close reading of natural cycles. Families have long relied on shared knowledge about rainfall, soil, river flow, and crop timing to protect both livelihood and landscape.",
        "These methods are practical as well as sustainable. Mixed cropping, careful water use, and seasonal labor patterns allow communities to adapt without overburdening the environment around them.",
        "As agricultural practices change across the region, many residents still value this older wisdom. It reflects a way of living where food, labor, and ecology remain closely connected."
      ],
      hi: [
        "दोन की पारंपरिक खेती भूमि, मौसम और प्रकृति के चक्रों की गहरी समझ पर आधारित है। परिवार पीढ़ियों से वर्षा, मिट्टी, नदी के प्रवाह और फसल के समय से जुड़ी साझा जानकारी पर निर्भर रहे हैं।",
        "ये तरीके केवल उपयोगी ही नहीं बल्कि टिकाऊ भी हैं। मिश्रित खेती, पानी का सावधानी से उपयोग और मौसमी श्रम व्यवस्था समुदायों को पर्यावरण पर बोझ डाले बिना अनुकूलन करने में मदद करती है।",
        "भले ही समय के साथ कृषि पद्धतियां बदल रही हों, फिर भी बहुत से लोग इस पुराने ज्ञान को महत्व देते हैं। यह जीवन का ऐसा तरीका दिखाता है जिसमें भोजन, श्रम और पारिस्थितिकी एक-दूसरे से गहराई से जुड़े हैं।"
      ]
    }
  },
  song: {
    tagKey: "stories.card3.tag",
    titleKey: "stories.card3.title",
    authorKey: "stories.card3.author",
    date: "3/5/2024",
    image: "village-culture-people.webp",
    alt: "Folk music and village culture in Done",
    paragraphs: {
      en: [
        "The folk songs of Done carry memory across generations. They speak about land, labor, love, harvests, rivers, and the emotional texture of village life in ways that written history often cannot.",
        "These songs are sung in homes, at gatherings, during work, and during festivals. Their power lies in how naturally they hold together beauty, hardship, faith, and humor.",
        "Listening to Done Ka Geet means hearing the voice of the region itself. It is one of the clearest ways to understand how people remember their place and share it with others."
      ],
      hi: [
        "दोन के लोकगीत पीढ़ियों की स्मृतियों को अपने साथ लेकर चलते हैं। वे भूमि, श्रम, प्रेम, फसल, नदियों और गांव के जीवन की भावनाओं को ऐसे व्यक्त करते हैं जैसा लिखित इतिहास हमेशा नहीं कर पाता।",
        "ये गीत घरों में, मेलों में, काम के दौरान और त्योहारों में गाए जाते हैं। इनकी शक्ति इस बात में है कि वे सुंदरता, कठिनाई, आस्था और हास्य को एक साथ समेट लेते हैं।",
        "Done Ka Geet को सुनना दरअसल पूरे क्षेत्र की आवाज़ को सुनना है। यह समझने का सबसे सशक्त माध्यम है कि लोग अपनी धरती को कैसे याद रखते हैं और दूसरों तक कैसे पहुंचाते हैं।"
      ]
    }
  },
  wildlife: {
    tagKey: "stories.card4.tag",
    titleKey: "stories.card4.title",
    authorKey: "stories.card4.author",
    date: "2/28/2024",
    image: "hero-doon-landscape.webp",
    alt: "Wildlife landscape near Valmiki Tiger Reserve",
    paragraphs: {
      en: [
        "The forests around Done are part of a larger ecological system that supports rare and important wildlife. Conservation work in and around Valmiki Tiger Reserve plays a major role in protecting habitats for tigers, elephants, birds, and many smaller species.",
        "These efforts involve more than patrols or boundaries. They depend on long-term awareness, local cooperation, and the recognition that healthy forests are essential for both biodiversity and community resilience.",
        "As visitors learn about the region, conservation becomes one of the most important stories to share. It shows how beauty, responsibility, and survival are tied together in the landscape."
      ],
      hi: [
        "दोन के आसपास के जंगल एक बड़े पारिस्थितिक तंत्र का हिस्सा हैं जो दुर्लभ और महत्वपूर्ण वन्यजीवों को सहारा देता है। वाल्मीकि टाइगर रिजर्व के भीतर और आसपास संरक्षण का काम बाघ, हाथी, पक्षियों और कई अन्य प्रजातियों के आवास की रक्षा करता है।",
        "ये प्रयास केवल गश्त या सीमाओं तक सीमित नहीं हैं। इनके लिए दीर्घकालिक जागरूकता, स्थानीय सहयोग और इस समझ की आवश्यकता होती है कि स्वस्थ जंगल जैव विविधता और समुदाय दोनों के लिए जरूरी हैं।",
        "जब लोग इस क्षेत्र के बारे में जानने आते हैं, तो संरक्षण इसकी सबसे महत्वपूर्ण कहानियों में से एक बन जाता है। यह दिखाता है कि सुंदरता, जिम्मेदारी और अस्तित्व इस भूमि में एक-दूसरे से जुड़े हुए हैं।"
      ]
    }
  },
  river: {
    tagKey: "riverBlog.tag",
    titleKey: "riverBlog.title",
    authorKey: "riverBlog.author",
    date: "2/20/2024",
    image: "hero-doon-landscape.webp",
    alt: "River landscape in Done",
    paragraphs: {
      en: [
        "The rivers of Done are more than just water bodies; they are lifelines that sustain communities. Along the riverbanks, generations have built their lives, creating stories of resilience and adaptation.",
        "Fishermen, farmers, and traders have developed unique relationships with the rivers, understanding their rhythms and seasons. These stories reflect a deep ecological knowledge and spiritual connection.",
        "The rivers also serve as meeting points where communities gather, share stories, and celebrate their shared heritage."
      ],
      hi: [
        "दोन की नदियाँ केवल जलधाराएँ नहीं हैं; वे जीवनरेखाएँ हैं जो समुदायों को सहारा देती हैं। नदी किनारों पर पीढ़ियों ने अपना जीवन बसाया है और संघर्ष व अनुकूलन की कहानियाँ रची हैं।",
        "मछुआरों, किसानों और व्यापारियों ने नदियों के साथ अनोखे संबंध विकसित किए हैं, उनके मौसम और प्रवाह को समझते हुए। ये कहानियाँ गहरे पारिस्थितिक ज्ञान और आध्यात्मिक जुड़ाव को दर्शाती हैं।",
        "नदियाँ ऐसे मिलन-स्थल भी हैं जहाँ समुदाय इकट्ठा होते हैं, कहानियाँ साझा करते हैं और अपनी साझा विरासत का उत्सव मनाते हैं।"
      ]
    }
  },
  festival: {
    tagKey: "blog.tag",
    titleKey: "blog.title",
    authorKey: "blog.author",
    date: "2/15/2024",
    image: "village-culture-people.webp",
    alt: "Festival and village life in Done",
    paragraphs: {
      en: [
        "Festival season in Done is a time of joy, celebration, and community bonding. From Diwali to Holi, each festival brings unique traditions and rituals.",
        "These celebrations are not just religious observances but opportunities for communities to gather, share meals, and strengthen social ties. Traditional music, dance, and food play central roles in these celebrations.",
        "The festivals also attract visitors from neighboring regions, creating opportunities for cultural exchange and economic activity."
      ],
      hi: [
        "दोन में त्योहारों का मौसम खुशी, उत्सव और सामुदायिक जुड़ाव का समय होता है। दिवाली से होली तक, हर त्योहार अपनी अनोखी परंपराएं और रीति-रिवाज लेकर आता है।",
        "ये उत्सव केवल धार्मिक अवसर नहीं हैं, बल्कि ऐसे मौके हैं जब समुदाय एक साथ आते हैं, भोजन साझा करते हैं और सामाजिक संबंधों को मजबूत बनाते हैं। पारंपरिक संगीत, नृत्य और भोजन इन समारोहों के केंद्र में होते हैं।",
        "ये त्योहार आसपास के क्षेत्रों से आने वाले आगंतुकों को भी आकर्षित करते हैं, जिससे सांस्कृतिक आदान-प्रदान और आर्थिक गतिविधियों के अवसर बनते हैं।"
      ]
    }
  }
};

const t = (key, language) => (translations[language] && translations[language][key]) || key;

const applyLanguage = (language) => {
  const copy = translations[language] || translations.hi;

  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) {
      element.textContent = copy[key];
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  localStorage.setItem("done-wale-language", language);
};

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

const pulseElement = (element) => {
  if (!element) return;
  element.classList.remove("pulse-click");
  void element.offsetWidth;
  element.classList.add("pulse-click");
  window.setTimeout(() => element.classList.remove("pulse-click"), 350);
};

const flashSection = (target) => {
  if (!target) return;
  target.classList.remove("flash-section");
  void target.offsetWidth;
  target.classList.add("flash-section");
  window.setTimeout(() => target.classList.remove("flash-section"), 950);
};

const scrollToSection = (id, triggerElement) => {
  const target = document.getElementById(id);
  if (!target) return;
  pulseElement(triggerElement);
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => flashSection(target), 380);
};

const openPost = (postId, triggerElement) => {
  const language = localStorage.getItem("done-wale-language") || "hi";
  const post = posts[postId];
  if (!post || !postModal) return;

  pulseElement(triggerElement);
  postModalImage.src = post.image;
  postModalImage.alt = post.alt;
  postModalTag.textContent = t(post.tagKey, language);
  postModalTitle.textContent = t(post.titleKey, language);
  postModalAuthor.textContent = t(post.authorKey, language);
  postModalDate.textContent = post.date;
  postModalCopy.innerHTML = "";

  post.paragraphs[language].forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    postModalCopy.appendChild(p);
  });

  postModal.classList.add("open");
  postModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closePost = () => {
  if (!postModal) return;
  postModal.classList.remove("open");
  postModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const id = anchor.getAttribute("href")?.replace("#", "");
    if (!id) return;
    event.preventDefault();
    scrollToSection(id, anchor);
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    pulseElement(chip);
  });
});

interactiveCards.forEach((card) => {
  const activate = () => {
    const postId = card.dataset.postId;
    const targetId = card.dataset.scrollTarget;
    if (postId) {
      openPost(postId, card);
      return;
    }
    if (targetId) {
      scrollToSection(targetId, card);
    }
  };

  card.addEventListener("click", activate);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

closePostButtons.forEach((button) => button.addEventListener("click", closePost));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePost();
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const anchor = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
    if (!anchor || !entry.isIntersecting) return;
    navAnchors.forEach((link) => link.classList.remove("active-link"));
    anchor.classList.add("active-link");
  });
}, { threshold: 0.45 });

sections.forEach((section) => sectionObserver.observe(section));

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pulseElement(button);
    applyLanguage(button.dataset.lang);
  });
});

applyLanguage(localStorage.getItem("done-wale-language") || "hi");

import React, { useState, useEffect } from 'react';
import { 
  MapPin, Clock, Calendar, Navigation, Info, ExternalLink, 
  Coffee, Train, Camera, Utensils, Bed, ShoppingBag, Palmtree, Castle, Plane,
  ChevronDown, BookOpen, Map, ArrowUp, ArrowDown, GripVertical, Youtube, Globe,
  Trash2, CalendarDays
} from 'lucide-react';

const itineraryData = [
  {
    day: 1,
    date: "3/28 (六)",
    title: "抵達與老城區的經典初見",
    activities: [
      {
        time: "06:55", duration: "2 小時", location: "里斯本機場 (LIS)",
        description: "抵達里斯本、辦理入境與購買交通卡。準備開啟葡萄牙的浪漫之旅！", transport: "買 Navegante 卡，先儲值 10-15 歐元 Zapping",
        detailInfo: "里斯本溫貝托·德爾加多機場（Humberto Delgado Airport）距離市中心僅約 7 公里，是歐洲極少數與市區完美融合的首都機場。機場建於 1942 年二戰期間，當時葡萄牙保持中立，因此這裡成為了同盟國與軸心國間諜、流亡皇室以及逃亡猶太人交鋒與過境的傳奇大本營。機場在 2016 年以反法西斯的著名將軍 Humberto Delgado 重新命名。",
        icon: Plane, mapQuery: "Lisbon Airport LIS",
        imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "卡蘿旅遊生活札記：里斯本機場交通與悠遊卡購買", url: "https://carol-travel.com/lisbon-transportation/", type: "blog" },
          { name: "Trip.com：里斯本3天2夜自由行懶人包", url: "https://hk.trip.com/blog/lisbon-itinerary-3days/", type: "blog" }
        ]
      },
      {
        time: "09:00", duration: "2 小時", location: "飯店寄放行李與百年咖啡廳",
        description: "前往飯店寄放行李，接著至百年老店 Confeitaria Nacional 吃剛出爐的葡式可頌與拿鐵，適應時差感受老派優雅。", transport: "搭乘地鐵紅線轉綠/藍線進入市區",
        detailInfo: "創立於 1829 年的 Confeitaria Nacional，曾是葡萄牙皇室（包含末代國王曼努埃爾二世）的御用糕點店。店內保留了龐巴爾風格（Pombaline）的大理石櫃檯、木製旋轉樓梯與華麗的鏡面天花板。19 世紀時，創辦人的兒子從法國引進了「國王蛋糕 (Bolo Rei)」的神秘食譜，從此成為葡萄牙人聖誕節絕對不可或缺的國民甜點。",
        icon: Coffee, mapQuery: "Confeitaria Nacional Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "蔡小妞依玲：里斯本住宿區域介紹與飯店推薦", url: "https://tsaiyiling.com/lisbon-hotel/", type: "blog" }
        ]
      },
      {
        time: "11:00", duration: "2.5 小時", location: "聖胡斯塔升降機 & 奧古斯塔街",
        description: "漫步熱鬧的奧古斯塔街，搭乘新哥德式百年電梯欣賞冷硬工業鐵件與市區紅屋頂的絕美對比。", transport: "升降機用 Navegante 卡扣款較划算 (不建議買單程票)",
        detailInfo: "這座 45 公尺高的鋼鐵巨獸建於 1902 年，由法國工程師 Raoul Mesnier du Ponsard（傳聞他是巴黎鐵塔設計師艾菲爾的學生）操刀設計。里斯本被稱為「七丘之城」，為了拯救居民每天爬好幾層樓高陡坡的痛苦，這座新哥德式結構的電梯應運而生。最初它靠蒸汽動力運作，1907 年才全面改為電力。搭乘木造復古車廂到達頂部觀景台，能將卡爾莫修道院廢墟與遠方的聖喬治城堡盡收眼底。",
        icon: Camera, mapQuery: "Elevador de Santa Justa Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本自由行攻略：聖胡斯塔升降機", url: "https://www.google.com/search?q=聖胡斯塔升降機+里斯本自由行攻略", type: "blog" }
        ]
      },
      {
        time: "13:30", duration: "1.5 小時", location: "As Bifanas do Afonso (平民美食)",
        description: "午餐：必吃平民美食 Bifana 豬扒包，滷製入味的豬肉配上黃芥末與沁涼啤酒，站著吃最道地。", transport: "步行前往",
        detailInfo: "Bifana 是葡萄牙最具代表性的街頭靈魂小吃！有別於澳門炸得酥脆的豬扒包，葡萄牙的傳統做法是將薄切的豬肉片，浸泡在由白酒、大蒜、辣椒與紅椒粉秘製的熱油醬汁中長時間慢燉，讓肉質吸滿精華，最後夾進稍微烤脆的圓麵包（Papo-seco）裡。對當地人來說，看完一場熱血的足球賽或是參加慶典時，站在街邊吃一個 Bifana 配上一杯 Super Bock 生啤酒，就是最完美的日常。",
        icon: Utensils, mapQuery: "As Bifanas do Afonso Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1511690655006-25f02bbf942c?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "spring Vlog：里斯本獨旅 (海鮮飯/章魚腳/豬扒包)", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", type: "youtube" } 
        ]
      },
      {
        time: "15:00", duration: "3.5 小時", location: "卡爾莫修道院 (Convento do Carmo)",
        description: "感受 1755 年大地震後失去屋頂的露天哥德式廢墟美學，極具視覺震撼，是攝影絕佳景點。", transport: "門票約 5 歐",
        detailInfo: "1755 年 11 月 1 日（萬聖節），里斯本發生了歷史上最慘烈的 9.0 級大地震。因為當天是節日，全城教堂點滿了蠟燭，地震引發了連燒 5 天的大火，隨後又迎來了海嘯，摧毀了 85% 的城市。這座曾是里斯本最宏偉的哥德式修道院在災難中失去了拱型屋頂。災後重建時，葡萄牙國王刻意保留了這片不完美的殘破廢墟，讓它裸露在藍天之下，作為對那場毀滅性浩劫的永久無聲紀念。如今裡面是一座迷你的考古博物館，甚至收藏了兩具來自南美的木乃伊。",
        icon: Castle, mapQuery: "Convento do Carmo Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1566416186351-583eb2225e36?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：卡爾莫修道院", url: "https://www.google.com/search?q=卡爾莫修道院+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "18:30", duration: "2.5 小時", location: "Time Out Market",
        description: "晚餐：在現代工業風的美食廣場挑選各路名廚料理、生蠔與白酒，享受充滿活力的週末夜。", transport: "步行或搭電車至 Cais do Sodré",
        detailInfo: "這裡的前身是「里貝拉市場（Mercado da Ribeira）」，自 1892 年起就是里斯本規模最大的傳統果菜批發市場，標誌性的摩爾式圓頂是它的特色。隨著時代變遷市場逐漸沒落，直到 2014 年《Time Out》雜誌團隊接手，大膽地將市場一半的空間重新規劃，邀請了葡萄牙最頂尖的米其林名廚（如 Henrique Sá Pessoa）、在地最強小吃與人氣酒莊進駐。這裡的選店標準極高，所有攤位都必須在雜誌評鑑中獲得 4 星或 5 星才能入駐，成功將老市場翻轉為里斯本的美食地標。",
        icon: Utensils, mapQuery: "Time Out Market Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "WillStudy：里斯本四日自由行餐廳與景點安排", url: "https://www.willstudy.tw/portugal-lisbon-travel-guide/", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 2,
    date: "3/29 (日)",
    title: "阿爾法瑪的迷宮、花磚與街貓",
    activities: [
      {
        time: "09:30", duration: "1 小時", location: "Martim Moniz 站 (28號電車起站)",
        description: "搭乘經典 28 號木造復古路面電車，體驗在狹窄陡坡上的城市雲霄飛車，聆聽鐵軌摩擦的聲音。", transport: "注意：小偷極多！包包務必往前背。起站搭乘才有位子。",
        detailInfo: "里斯本的黃色路面電車（Eléctrico）自 1873 年開始營運，最初是由馬匹拉動的。28 號路線之所以成為傳奇，是因為它所行經的老城區坡度過於陡峭、彎道過於狹窄，現代化的輕軌列車根本無法通行！因此交通局只好繼續使用 1930 年代打造的「Remodelado」木造骨董車廂。當電車在只比車身寬幾公分的巷弄中穿梭，甚至乘客伸手就能碰到路人的陽台時，那種摩擦出火花與刺耳煞車聲的體驗，是全世界獨一無二的。",
        icon: Train, mapQuery: "Praça do Martim Moniz Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本交通攻略：28號電車", url: "https://www.google.com/search?q=里斯本交通攻略+28號電車", type: "blog" }
        ]
      },
      {
        time: "10:30", duration: "2 小時", location: "Alfama 阿爾法瑪區",
        description: "穿梭高低起伏的古老石板迷宮，尋找牆面上繁複的藍白花磚，還有那些慵懶曬著太陽的街貓。", transport: "If you stumble, make it part of the dance.",
        detailInfo: "阿爾法瑪（Alfama）是里斯本最古老的城區。名稱源自阿拉伯語「Al-hamma」，意為溫泉或浴場。在 1755 年毀滅性大地震中，這裡因為地處堅硬的岩床而奇蹟般地倖免於難，完整保留了摩爾人（北非穆斯林）統治時期錯綜複雜、宛如神經網絡般的街道佈局。這種狹窄且隨意彎曲的巷弄，最初的設計是為了阻擋大西洋的強風並在夏天保持陰涼。每年 6 月的「聖安東尼節」，整區會掛滿彩帶，家家戶戶都在門口烤沙丁魚，整座山城會陷入瘋狂的派對狀態。",
        icon: Camera, mapQuery: "Miradouro da Graça Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1589053818314-b6ba9899f1fa?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "寶兒遊樂園：里斯本27個市區近郊必訪景點攻略", url: "https://bo2map.com/lisbon-attractions/", type: "blog" }
        ]
      },
      {
        time: "12:30", duration: "2 小時", location: "當地 Tasca 小酒館",
        description: "午餐：隨意找間巷弄裡寫著 Diária (特餐) 的家庭式小店，吃現烤沙丁魚或葡式鴨肉飯。", transport: "Alfama 區內步行探索",
        detailInfo: "Tasca 指的是葡萄牙傳統的平價家庭式小餐館。它們通常沒有華麗的裝潢，甚至只鋪著白色的紙桌巾，但卻是葡萄牙飲食文化的靈魂所在。午餐時段門口的小黑板會寫上「Prato do Dia（今日特餐）」，可能是經典的「布拉日鱈魚（Bacalhau à Brás）」或是濃郁的鴨肉飯，價格實惠且份量極大。在這裡點上一壺便宜好喝的 House Wine（Vinho da Casa），聽著老闆與老顧客隔著吧台大聲聊天，是最迷人的在地體驗。",
        icon: Utensils, mapQuery: "Alfama Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1414235077428-33898ed1e81b?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "葡萄牙美食攻略：Tasca小酒館", url: "https://www.google.com/search?q=葡萄牙美食攻略+Tasca小酒館", type: "blog" }
        ]
      },
      {
        time: "14:30", duration: "2 小時", location: "聖喬治城堡 (Castelo de São Jorge)",
        description: "漫步摩爾人留下的古城牆，這裡是俯瞰特茹河與里斯本橘紅屋頂全景的最佳制高點。", transport: "門票約 15 歐",
        detailInfo: "這座城堡雄踞里斯本最高的山丘，歷史底蘊極其深厚。它的地基可追溯至西元前 6 世紀的羅馬與西哥德時期。11 世紀時，統治伊比利半島的摩爾人在此建立強大的防禦堡壘。直到 1147 年，葡萄牙開國國王阿方索一世在前往聖地參與第二次十字軍東征的英國與德國騎士幫助下，才經歷浴血奮戰將其攻克。隨後它被改建為皇室宮殿。如今，厚實的城牆上不僅有絕佳的制高點視野，庭院內更長年有野生的孔雀群優雅漫步。",
        icon: Castle, mapQuery: "Castelo de São Jorge Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1536663815808-535e2280d2c2?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本自由行攻略：聖若熱城堡", url: "https://www.google.com/search?q=聖若熱城堡+里斯本自由行攻略", type: "blog" }
        ]
      },
      {
        time: "16:30", duration: "3 小時", location: "聖露西亞觀景台 & 主教堂",
        description: "沿路欣賞爬滿藤蔓與絕美花磚牆面的觀景台，在夕陽西下時順遊歷史悠久的里斯本主教堂。", transport: "一路往下坡步行",
        detailInfo: "聖露西亞觀景台（Miradouro de Santa Luzia）擁有全里斯本最浪漫的九重葛花架與最經典的「阿茲勒赫（Azulejo）」藍白花磚牆面。牆上的巨大花磚畫作，精緻描繪了 1755 年大地震前的商業廣場盛況，以及十字軍攻打聖喬治城堡的壯烈歷史場景。順著石板路往下，會來到建於 1147 年的里斯本主教堂（Sé de Lisboa）。它建立在被摧毀的清真寺遺址上，為了防禦摩爾人反撲，其建築風格融合了堅固厚實的羅馬式與高聳的哥德式，看起來就像一座無法攻破的神聖要塞。",
        icon: Camera, mapQuery: "Miradouro de Santa Luzia Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1563223190-7c25c602db06?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：聖露西亞觀景台", url: "https://www.google.com/search?q=聖露西亞觀景台+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "19:30", duration: "2.5 小時", location: "Clube de Fado (傳統法朵餐廳)",
        description: "晚餐：預訂一間道地的 Fado 餐廳，在微暗的燈光下邊聽充滿靈魂與哀愁的曲調，邊品嚐海鮮燉飯。", transport: "強烈建議提前預訂",
        detailInfo: "Fado（法朵）在拉丁語中意為「命運」，是葡萄牙的傳統怨曲，已列入聯合國非物質文化遺產。它起源於 19 世紀阿爾法瑪區的暗巷、低下階層與水手之間。女歌手（Fadista）會披著黑色披肩，閉上眼睛，伴隨著特殊的十二弦葡萄牙吉他（Guitarra Portuguesa）清脆的撥弦聲，唱出對出海未歸親人的思念、失落的愛情，以及葡萄牙人特有的「Saudade」——這是一個無法精確翻譯的詞彙，代表著一種對過去美好事物深沉、懷舊且帶著甜美哀愁的渴望。",
        icon: Utensils, mapQuery: "Clube de Fado Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1478144592122-04721a473f30?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "葡萄牙里斯本：法朵表演餐廳推薦", url: "https://www.google.com/search?q=葡萄牙里斯本+法朵表演餐廳推薦", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 3,
    date: "3/30 (一)",
    title: "大航海時代的華麗與叛逆工業風",
    activities: [
      {
        time: "09:30", duration: "0.5 小時", location: "前往 Belém (貝倫區)",
        description: "搭車前往特茹河畔，這裡是葡萄牙大航海時代的起點。🌟 今日強烈建議啟用 24 小時里斯本卡。",
        transport: "使用 Navegante 交通卡或里斯本卡",
        detailInfo: "貝倫（Belém）在葡萄牙語中是「伯利恆（耶穌誕生地）」的意思。在 15、16 世紀的大航海時代（Era dos Descobrimentos），這片寬闊的特茹河出海口是全球最繁忙的海軍基地。無數的葡萄牙探險家——包括發現印度航線的達伽馬（Vasco da Gama）——都是在海灘上聽完修士的最後一次祈禱後，從這裡揚帆出發，駛向地圖上未知的世界，為葡萄牙帶來了前所未有的香料、黃金與帝國霸權。",
        icon: Train, mapQuery: "Belém Station Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1590422619757-b4d68800fbc1?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "歐選 Vlog：里斯本卡 Lisboa Card 實測，值不值得買？", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", type: "youtube" },
          { name: "里斯本3天精華遊：必吃美食交通全攻略", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", type: "youtube" }
        ]
      },
      {
        time: "10:00", duration: "2 小時", location: "熱羅尼莫斯修道院",
        description: "參觀這座象牙白色的建築奇蹟，繁複華麗的曼努埃爾式石雕充滿了海洋、繩索與珊瑚元素。", transport: "持里斯本卡免費，強烈建議提早排隊",
        detailInfo: "這座聯合國世界文化遺產耗時近 100 年才完工，誇張的是，它龐大的建築經費高達 95% 是直接從胡椒、丁香等東方香料貿易中徵收的 5% 稅收（被戲稱為「胡椒稅」）來支付的。它是葡萄牙獨創「曼努埃爾式建築（Manueline）」的巔峰絕響！建築師將水手們在遠洋航行中看到的元素：粗大的船錨繩索、渾天儀、地球儀、熱帶珊瑚和海妖，全部極其繁複地雕刻在潔白的石灰岩上。發現印度航線的偉大航海家達伽馬，以及寫下葡萄牙民族史詩《盧濟塔尼亞人之歌》的詩人卡蒙斯，其陵墓皆莊嚴地安放於此。",
        icon: Castle, mapQuery: "Mosteiro dos Jerónimos Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1568853488810-749e7bdf516b?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：熱羅尼莫斯修道院", url: "https://www.google.com/search?q=熱羅尼莫斯修道院+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "12:00", duration: "2 小時", location: "Pastéis de Belém (百年蛋塔)",
        description: "午餐/點心：朝聖全球葡式蛋塔創始店，酥脆的千層外皮與溫熱微焦的內餡，撒上肉桂粉堪稱絕配。", transport: "排內用座位通常比外帶快",
        detailInfo: "1820 年代葡萄牙爆發自由主義革命，修道院被迫關閉。失去經濟來源的修士們，為了生存，開始販售一種名為 Pastéis de Nata 的甜點。為何是蛋塔？因為當時修道院會使用大量的「蛋白」來為修女的袍子漿挺定型，或是用來過濾葡萄酒，剩下了堆積如山的「蛋黃」，於是便拿來製作甜點。1837 年這家店正式開業並買下了神秘配方。時至今日，這個配方仍是頂級國家機密，全世界只有店內「秘密小房間（Oficina do Segredo）」裡的三位主廚知道，為了防止配方失傳，他們甚至被嚴格禁止同時搭乘同一班飛機或同一輛車。",
        icon: Coffee, mapQuery: "Pastéis de Belém Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "空姐報報Emily：里斯本一日遊拍照點與百年蛋塔全攻略", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", type: "youtube" }
        ]
      },
      {
        time: "14:00", duration: "2.5 小時", location: "貝倫塔 & 發現者紀念碑",
        description: "沿著海濱步道吹吹海風，參觀這兩座象徵葡萄牙昔日海上霸權與輝煌歷史的地標。", transport: "持里斯本卡可優惠或免費",
        detailInfo: "建於 1514 年的貝倫塔（Torre de Belém）是一座外型優雅的五層樓防禦碉堡。它原本矗立在特茹河的正中央，但因 1755 年大地震改變了河道淤積，現在才與陸地相連。它不僅是火力強大的要塞，也曾被用作海關和陰暗的政治水牢。而步行可達的「發現者紀念碑」，造型宛如一艘正要揚帆出海的卡拉維爾帆船（Caravel）船首，領頭的是開啟大航海時代的「航海家恩里克王子」，其後跟隨著麥哲倫、達伽馬等歷史偉人。廣場地面上還有一幅巨大的大理石羅盤玫瑰與世界地圖，標示著葡萄牙人發現各大陸的年份。",
        icon: Palmtree, mapQuery: "Torre de Belém Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1556698661-8b2b73ec985a?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：貝倫塔", url: "https://www.google.com/search?q=貝倫塔+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "16:30", duration: "2.5 小時", location: "LX Factory 創意園區",
        description: "走進舊紡織廠改造的聚落，紅磚鋼筋間充滿叛逆的街頭塗鴉。必訪宛如魔法閣樓般的 Ler Devagar 書店。", transport: "搭乘 15E 電車於 Calvário 站下車",
        detailInfo: "這裡的前身是建於 1846 年的「里斯本紡紗與布匹公司（Companhia de Fiação e Tecidos Lisbonense）」。在歷經工業衰退並廢棄數十年後，2008 年被私人團隊租下，活化為里斯本最具反叛精神與活力的文創特區。園區保留了斑駁的紅磚牆與巨大的工業機具，牆面上佈滿了葡萄牙著名街頭藝術家（如 Bordalo II 用大型垃圾廢棄物拼湊成的巨大蜜蜂）的塗鴉。其中最知名的 Ler Devagar（意為「慢慢讀」）書店，前身是印刷廠，三層樓高的書牆與懸掛在半空中、長了翅膀的飛天腳踏車裝置藝術，讓它屢次被評為全球最美書店之一。",
        icon: ShoppingBag, mapQuery: "LX Factory Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1505844439404-3686c125d0c6?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本自由行攻略：LX Factory", url: "https://www.google.com/search?q=LX+Factory+里斯本自由行攻略", type: "blog" }
        ]
      },
      {
        time: "19:00", duration: "2 小時", location: "Cantina LX",
        description: "晚餐：在保有早期工廠食堂粗獷氛圍的空間裡，享用柴火烤爐烹調的傳統葡式燉菜與烤肉。", transport: "位於 LX Factory 園區內",
        detailInfo: "這家餐廳完好地保留了 19 世紀工廠員工食堂的真實樣貌與勞動階級的歷史感。長條的木桌、復古的金屬吊燈、未修飾的牆面，以及一座龐大的古老柴窯（Forno a lenha）。菜單每天更換，主打用最傳統、不加過多精緻修飾的方式烹調葡萄牙在地食材，例如烤得焦香的章魚配大量橄欖油（Polvo à Lagareiro）或柴火烤肉。在這裡用餐，彷彿能體會百年前紡織工人們下班後，聚在一起大口吃肉喝酒的煙火氣息。",
        icon: Utensils, mapQuery: "Cantina LX Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本美食推薦：Cantina LX", url: "https://www.google.com/search?q=Cantina+LX+里斯本美食推薦", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 4,
    date: "3/31 (二)",
    title: "辛特拉 (Sintra) 的奇幻與超現實",
    activities: [
      {
        time: "08:30", duration: "1.5 小時", location: "前往童話小鎮辛特拉",
        description: "搭車前往被蓊鬱森林包圍的近郊小鎮。⚠️ 務必提前在台灣上網買好佩納宮與雷加萊拉莊園門票！", transport: "車程約 40 分，抵達後買 434 觀光巴士票",
        detailInfo: "辛特拉（Sintra）位於里斯本近郊的微氣候山區，這裡長年雲霧繚繞、氣候涼爽且被茂密的森林覆蓋，自中世紀起就是葡萄牙皇室與貴族的逃離首都酷暑的避暑勝地。19世紀英國浪漫主義天才詩人拜倫勳爵（Lord Byron）在造訪此地後，深深著迷於這裡遺世獨立的神秘美景，在給友人的信件與名作《恰爾德·哈羅爾德遊記》中，將其讚譽為「榮耀的伊甸園（Glorious Eden）」。整座小鎮因其獨特的文化與自然融合，被聯合國教科文組織列為世界文化遺產。",
        icon: Train, mapQuery: "Rossio Train Station Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd452dd419?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "方格子：第一次去辛特拉！一日遊交通與門票安排守則", url: "https://vocus.cc/article/68502bc0fd89780001bca0a2", type: "blog" }
        ]
      },
      {
        time: "10:00", duration: "3.5 小時", location: "佩納宮 (Palácio da Pena)",
        description: "矗立在山頂、色彩極度鮮豔飽浸的奇幻童話城堡，融合了摩爾、哥德與文藝復興等多重浮誇風格。", transport: "搭乘 434 巴士上山，需抓緊時間",
        detailInfo: "佩納宮是 19 世紀浪漫主義建築的極致代表，甚至比德國的新天鵝堡還早建成。熱愛藝術與歌劇的葡萄牙國王斐迪南二世（被稱為藝術家國王），買下了山頂上一座在 1755 年地震中化為廢墟的修道院。他邀請了德國建築師，將其改建為這座色彩斑斕——紅、黃、藍、紫交錯的夏宮。其設計刻意打破了所有傳統建築對稱與和諧的規則，將北非摩爾式圓頂、哥德式尖塔與文藝復興的細節瘋狂揉合。城堡入口處有一個極其著名的雕像「特里同（Triton）」，這個半人半魚的神話海怪支撐著一扇飄窗，象徵著世界從海洋中誕生的創世寓言。",
        icon: Castle, mapQuery: "Palácio da Pena Sintra",
        imageUrl: "https://images.unsplash.com/photo-1594806132474-0f2c41f71dfa?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "辛特拉自由行攻略：佩納宮", url: "https://www.google.com/search?q=佩納宮+辛特拉自由行攻略", type: "blog" }
        ]
      },
      {
        time: "13:30", duration: "1.5 小時", location: "辛特拉小鎮中心",
        description: "午餐：在蜿蜒的小鎮步道散步，品嚐當地傳統甜點 Travesseiros (酥皮枕頭) 和 Queijadas (起司塔)。", transport: "搭巴士回鎮上",
        detailInfo: "辛特拉鎮上有兩間非常有名的百年甜點店：創立於 1862 年的 Casa Piriquita，以及 Fábrica das Verdadeiras Queijadas da Sapa。傳說當年國王卡洛斯一世非常喜歡 Piriquita 老闆娘的手藝，甚至鼓勵他們專心做甜點。必吃外表長得像小枕頭的「Travesseiros」，外面是撒著糖粉的酥皮，裡面包著甜膩的杏仁蛋黃醬；以及口感紮實、帶有濃郁肉桂香氣的起司塔「Queijadas」，這可是從中世紀當地貴族流傳下來的古老甜蜜配方。",
        icon: Coffee, mapQuery: "Sintra National Palace",
        imageUrl: "https://images.unsplash.com/photo-1552554707-35ddb8bc5b8b?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "辛特拉美食推薦：百年甜點店", url: "https://www.google.com/search?q=辛特拉百年甜點店+美食推薦", type: "blog" }
        ]
      },
      {
        time: "15:00", duration: "3.5 小時", location: "雷加萊拉莊園 (Quinta da Regaleira)",
        description: "探索充滿神祕學與共濟會符號的莊園，必走超現實的「入井塔 (Initiation Well)」，彷彿通往另一個維度。", transport: "拍照絕佳地點，由下往上拍非常壯觀",
        detailInfo: "這座莊園由巴西咖啡百萬富翁「百萬蒙泰羅」與義大利舞台設計師於 20 世紀初聯手打造。主人熱衷於煉金術、聖殿騎士團和共濟會思想，整個莊園就是一個巨大的神秘學解謎遊戲，佈滿了暗道、隱藏的洞穴與密碼符號。最震撼的「入井塔（Poço Iniciático）」深達 27 公尺，並非用來蓄水，而是用於秘密儀式。它的螺旋階梯分為九層，完美呼應了但丁《神曲》中的九層地獄。參與儀式的人必須蒙眼走入黑暗的井底，再獨自摸黑穿過地底迷宮般的暗道，最終走向有瀑布光明的出口，這象徵著靈魂經歷死亡、洗禮與重生的啟蒙儀式。",
        icon: Camera, mapQuery: "Quinta da Regaleira Sintra",
        imageUrl: "https://images.unsplash.com/photo-1542382604-09971bcbfd72?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "辛特拉自由行攻略：雷加萊拉莊園", url: "https://www.google.com/search?q=雷加萊拉莊園+辛特拉自由行攻略", type: "blog" }
        ]
      },
      {
        time: "18:30", duration: "2.5 小時", location: "Cervejaria Ramiro (返回市區晚餐)",
        description: "晚餐：里斯本超知名排隊海鮮名店！大啖奶油大蒜蛤蜊、巨無霸紅蝦與鮮甜蟹膏。", transport: "搭火車回市區，從 Intendente 站步行",
        detailInfo: "自 1956 年營業至今，最初 Ramiro 先生只是開了一家小型的傳統啤酒屋（Cervejaria），後來引入海鮮大獲成功。已故的世界級名廚安東尼·波登（Anthony Bourdain）曾在他的美食節目《No Reservations》中大推此店，從此名揚國際，每天都有無數饕客排隊。必點的有鮮豔碩大的紅蝦（Carabineiros）、長相奇特但鮮美無比的龜足（Percebes，俗稱佛手）以及滿滿蟹膏的麵包蟹。最有趣的是當地人的「內行吃法」：在吃完滿桌痛風海鮮後，最後的「甜點」絕對不是蛋糕，而是一份肉汁四溢的「大蒜牛排包（Prego）」！",
        icon: Utensils, mapQuery: "Cervejaria Ramiro Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1565557612-421b9658db41?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "背包客棧：網友葡萄牙獨旅心得分享", url: "https://www.backpackers.com.tw/forum/showthread.php?t=10624055", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 5,
    date: "4/1 (三)",
    title: "質感居家選物與上城區夜生活",
    activities: [
      {
        time: "10:00", duration: "2.5 小時", location: "Embaixada (Príncipe Real 區)",
        description: "漫步里斯本的生活美學中心。參觀由 19 世紀阿拉伯式宮殿改造的設計概念店，尋找質感居家佈置。", transport: "感受寧靜有質感的街區氛圍",
        detailInfo: "這棟建築名為里貝羅·達庫尼亞宮殿（Ribeiro da Cunha Palace），建於 1857 年，是一座極具異國情調的新摩爾式（Neo-Moorish）建築。在廢棄一段時間後，被精心修復並轉型為高階的商業概念空間。內部完美保留了當時極致奢華的阿拉伯式雕花拱門、精緻的彩繪壁畫、彩繪玻璃與宏偉的大理石主階梯。這裡拒絕連鎖快時尚，進駐的品牌皆為推廣葡萄牙本土設計師的選物店，包含高質感的有機保養品、手工鞋履、亞麻織品與藝術陶瓷，是挖掘葡萄牙現代設計品味的最佳尋寶地。",
        icon: ShoppingBag, mapQuery: "Embaixada Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1441986300917-0b6121668f44?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本購物推薦：Embaixada", url: "https://www.google.com/search?q=Embaixada+里斯本購物推薦", type: "blog" }
        ]
      },
      {
        time: "12:30", duration: "2 小時", location: "Prado 餐廳",
        description: "午餐：魚罐頭工廠改建，充滿綠色植栽與自然採光的絕美餐廳。主打 Farm-to-table 侘寂風精緻料理。", transport: "強烈建議提早線上訂位",
        detailInfo: "Prado 在葡萄牙文中是「草地、牧場」的意思。這棟建築的歷史非常有趣，在羅馬帝國時期，這裡是製造「魚醬（Garum）」的發酵槽遺址；到了近代則變成了一家魚罐頭工廠。新銳主廚 António Galapito 將這個充滿歷史痕跡的廢棄工業空間，改造成擁有挑高天花板、大量自然採光與懸掛植物的侘寂風（Wabi-Sabi）綠意空間。餐廳哲學極度嚴苛：只使用葡萄牙本土的當季小農食材，絕對不使用進口貨；連酒單也 100% 來自葡萄牙在地小酒莊生產的自然酒（Natural Wine），將永續理念與頂級美味完美結合。",
        icon: Utensils, mapQuery: "Prado restaurant Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本美食推薦：Prado", url: "https://www.google.com/search?q=Prado+里斯本美食推薦", type: "blog" }
        ]
      },
      {
        time: "14:30", duration: "2 小時", location: "A Vida Portuguesa",
        description: "一間保留了葡萄牙老靈魂的傳統工藝選物店。商品皆採用極美的復古字體與包裝設計，非常適合挑選伴手禮。", transport: "步行可達",
        detailInfo: "這家店由葡萄牙知名記者 Catarina Portas 創辦。在十多年前，她敏銳地發現許多見證葡萄牙幾代人成長、陪伴他們度過童年的老字號品牌，正因為敵不過跨國企業而面臨倒閉危機。於是她四處尋訪鄉間即將關閉的老工廠，說服他們重新啟動生產線，並堅持保留幾十年前那些帶著新藝術風格（Art Nouveau）、復古字體的原汁原味包裝。從 Claus Porto 的香氛皂、Couto 牙膏、Viúva Lamego 花磚到 Bordallo Pinheiro 的燕子陶瓷，這家店成功搶救了葡萄牙的文化記憶，讓傳統工藝以最迷人的姿態重回現代人的生活。",
        icon: ShoppingBag, mapQuery: "A Vida Portuguesa Chiado Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本伴手禮推薦：A Vida Portuguesa", url: "https://www.google.com/search?q=A+Vida+Portuguesa+里斯本伴手禮推薦", type: "blog" }
        ]
      },
      {
        time: "16:30", duration: "3.5 小時", location: "聖佩德羅阿爾坎塔拉觀景台",
        description: "買杯咖啡，坐在樹蔭下的長椅上，悠閒地欣賞整個里斯本市區被夕陽染成金黃色的浪漫全景。", transport: "放慢腳步的悠閒時刻",
        detailInfo: "這座雙層的幾何花園觀景台建於 19 世紀，視野極度遼闊，隔著低谷與對面山丘的聖喬治城堡遙遙相望。花園裡散佈著希臘羅馬神話神祇與葡萄牙歷史英雄的半身雕像。觀景台的石牆上，有一幅由瑞士裔藝術家 Fred Kradolfer於 1952 年製作的大型磁磚地圖（Azulejo），上面精準地標示出對面山丘的各個知名地標與教堂名稱。點一杯便宜的濃縮咖啡（Bica），在這裡聽著街頭藝人的吉他聲，看著夕陽將里斯本的紅屋頂染成閃耀的金黃色，是無數文人墨客最愛的魔幻時刻。",
        icon: Camera, mapQuery: "Miradouro de São Pedro de Alcântara Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1520610336611-37f90f2095cc?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：聖佩德羅阿爾坎塔拉觀景台", url: "https://www.google.com/search?q=聖佩德羅阿爾坎塔拉觀景台+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "20:00", duration: "2 小時", location: "Bairro Alto (上城區)",
        description: "晚餐後走進狹窄的酒吧街區。大家拿著酒杯站在石板路上聊天，感受 \"Too glam to give a damn\" 的隨性夜生活。", transport: "越夜越熱鬧迷人",
        detailInfo: "上城區（Bairro Alto）建於 1513 年，最初是勞工階級與報社聚集的地方，也孕育了豐富的波希米亞文化。這裡有著極端的雙面性格：白天它安靜得彷彿時間靜止，老奶奶在陽台上曬衣服；但到了晚上 10 點過後，兩百多家小酒吧的鐵捲門同時拉起，整區瞬間沸騰，變成里斯本最具活力的夜生活樞紐。因為這裡的酒吧面積通常極小（有些只有兩三坪大），所以形成了一個特殊的「Botellón」文化：大家習慣買了便宜的啤酒或 Caipirinha 雞尾酒後，就直接端著酒杯站在鋪滿鵝卵石的街道上，吹著夜風與陌生人暢聊狂歡。",
        icon: Utensils, mapQuery: "Bairro Alto Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本自由行攻略：Bairro Alto 上城區", url: "https://www.google.com/search?q=Bairro+Alto+上城區+里斯本自由行攻略", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 6,
    date: "4/2 (四)",
    title: "海濱度假與歐洲大陸的盡頭",
    activities: [
      {
        time: "09:30", duration: "1 小時", location: "前往 Cascais (卡斯凱什)",
        description: "搭乘海岸線火車，暫時遠離城市的喧囂，前往充滿陽光的葡萄牙王室避暑海濱度假小鎮。", transport: "從 Cais do Sodré 搭車，沿途海景極佳",
        detailInfo: "卡斯凱什（Cascais）原本只是一個靠海吃飯的寧靜小漁村，直到 1870 年代，葡萄牙國王路易斯一世（King Luís I）為了享受大西洋的涼爽海風，將這裡的堡壘改建為王室的夏宮。國王的到來立刻吸引了里斯本的貴族與富商，他們紛紛來此興建華麗的避暑別墅，使其搖身一變成為「葡萄牙的蔚藍海岸」。二戰期間，由於葡萄牙保持中立，卡斯凱什更成為了全歐洲流亡皇室（如西班牙、義大利國王）以及富豪名流避難的首選，007 系列小說的作者伊恩·佛萊明也曾在此當間諜並獲得靈感。至今這裡仍保留著高雅、富裕且悠閒的度假氛圍。",
        icon: Train, mapQuery: "Cascais Portugal",
        imageUrl: "https://images.unsplash.com/photo-1515442200293-875f1da4ed3c?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
          { name: "葡萄牙里斯本：紮實七天六夜深度行程指南", url: "https://www.google.com/search?q=葡萄牙里斯本：紮實七天六夜深度行程全指南", type: "blog" }
        ]
      },
      {
        time: "10:30", duration: "2.5 小時", location: "地獄之口 (Boca do Inferno)",
        description: "沿著高檔度假別墅區的平坦海岸散步，欣賞大西洋深藍色海浪狂野拍打懸崖洞穴的自然奇景。", transport: "可租腳踏車或步行前往",
        detailInfo: "這是一個由大西洋狂風與巨浪歷經千萬年侵蝕石灰岩，而形成的天然海蝕洞與懸崖拱門。當冬季風浪較大時，海水灌入洞穴會產生如同地獄巨獸怒吼般的低沉轟隆巨響，白色的海浪甚至會像間歇泉一樣狂暴地噴發到空中，「地獄之口」的懾人名稱由此而來。這裡還有個有趣的歷史八卦：1930 年，英國著名的神秘學家阿萊斯特·克勞利（Aleister Crowley），在葡萄牙詩人費爾南多·佩索亞的協助下，在這裡製造了一場轟動歐洲的「假自殺」懸案，只為了逃避債務與情結。",
        icon: Palmtree, mapQuery: "Boca do Inferno Cascais",
        imageUrl: "https://images.unsplash.com/photo-1501255850974-ad7d1189d53f?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "卡斯凱什景點推薦：地獄之口", url: "https://www.google.com/search?q=地獄之口+卡斯凱什景點推薦", type: "blog" }
        ]
      },
      {
        time: "13:00", duration: "2.5 小時", location: "Cascais 海景餐廳",
        description: "午餐：在鎮上挑選一間有著蔚藍海景的餐廳，享受陽光、新鮮烤魚、生蠔與沁涼的白酒。", transport: "享受悠哉的度假氛圍",
        detailInfo: "卡斯凱什因其得天獨厚的大西洋冷暖洋流交匯位置，漁獲品質極其卓越。葡萄牙人處理頂級海鮮的哲學非常簡單：「不要過度干擾它」。他們通常只用粗鹽調味，將剛捕獲的鱸魚（Robalo）或金線魚直接放在炭火上直烤，上桌後豪邁地淋上頂級的葡萄牙初榨橄欖油。吃海鮮時，當地人絕對會配上一杯「綠酒 (Vinho Verde)」。綠酒其實不是綠色的，它是產自葡萄牙西北部米尼奧地區的一種「年輕白酒」，帶有極為清爽的酸度與微弱的天然氣泡，用來搭配炭烤海鮮簡直是人間天堂。",
        icon: Utensils, mapQuery: "Cascais Marina",
        imageUrl: "https://images.unsplash.com/photo-1559410162-4b2a382e2fa4?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "卡斯凱什美食推薦：海鮮餐廳", url: "https://www.google.com/search?q=卡斯凱什海鮮餐廳+美食推薦", type: "blog" }
        ]
      },
      {
        time: "15:30", duration: "3 小時", location: "羅卡角 (Cabo da Roca)",
        description: "抵達歐洲大陸最西端！「陸止於此、海始於斯」，壯闊無際的海洋非常震撼，離開前可購買專屬的抵達證明書。", transport: "從 Cascais 搭乘 1624 或 1253 公車",
        detailInfo: "地理座標 38°47′N 9°30′W，這裡是真正的歐亞大陸地理最西端！在懸崖邊有一座十字架紀念碑，上面銘刻著葡萄牙國寶級詩人賈梅士（Luís de Camões）在史詩《盧濟塔尼亞人之歌》中的千古絕句：「Onde a terra acaba e o mar começa」（陸止於此，海始於斯）。站在海拔 140 公尺高的險峻懸崖邊，迎著強勁的海風眺望波瀾壯闊、深邃不見底的大西洋，你能深刻共鳴在 500 年前大航海時代，那些葡萄牙水手們告別家鄉、駛向世界盡頭時的孤獨、恐懼與無比的勇氣。旁邊的羅卡角燈塔自 1772 年運作至今，是葡萄牙最古老的燈塔之一。",
        icon: MapPin, mapQuery: "Cabo da Roca Portugal",
        imageUrl: "https://images.unsplash.com/photo-1552345638-7bb9172bb5e8?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "羅卡角自由行攻略", url: "https://www.google.com/search?q=羅卡角自由行攻略", type: "blog" }
        ]
      },
      {
        time: "18:30", duration: "2.5 小時", location: "返回市區",
        description: "晚餐：帶著被海風吹拂的放鬆心情回到里斯本市區，找間溫馨的 Tapas 小館享用簡單的晚餐。", transport: "搭公車回 Cascais 轉火車回市區",
        detailInfo: "搭乘火車回到市區的 Cais do Sodré 車站。在 20 世紀中葉，這一帶的「粉紅街（Rua Nova do Carvalho）」曾是里斯本最聲名狼藉的紅燈區，擠滿了剛靠岸尋歡作樂的水手、走私客與罪犯。2011 年，里斯本市政府進行了大規模的城市復興計畫，將這條街的柏油路面大膽地漆成亮麗的粉紅色，並將那些破舊的妓院與水手酒吧改造成時髦的藝廊、Live House 與雞尾酒吧，成功將它翻轉為當今歐洲最潮、最受年輕人歡迎的露天夜生活地標。",
        icon: Bed, mapQuery: "Cais do Sodré Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1529505232970-13f538ee5d0a?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：粉紅街", url: "https://www.google.com/search?q=粉紅街+里斯本景點推薦", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 7,
    date: "4/3 (五)",
    title: "萬國公園的現代線條與最後巡禮",
    activities: [
      {
        time: "10:00", duration: "1.5 小時", location: "里斯本東站 (Gare do Oriente)",
        description: "有別於老城區，參觀建築大師 Santiago Calatrava 設計的車站，錯綜複雜的金屬樹冠結構展現極致幾何美學。", transport: "搭乘地鐵紅線至 Oriente 站",
        detailInfo: "這是為了迎接 1998 年以「海洋，未來的資產」為主題的里斯本世界博覽會而建造的超級交通樞紐。由以融合仿生學與結構工程聞名的西班牙建築大師聖地牙哥·卡拉特拉瓦（Santiago Calatrava）操刀設計。車站頂部由錯綜複雜的純白鋼管與玻璃組成，宛如一座巨大的現代機械哥德式森林，又像是成排生長的棕櫚樹。這座車站不僅每天吞吐數十萬旅客，更象徵著葡萄牙在緬懷 15 世紀大航海榮光的同時，大步邁向 21 世紀現代化的強烈企圖心。",
        icon: Camera, mapQuery: "Gare do Oriente Lisbon",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：里斯本東站", url: "https://www.google.com/search?q=里斯本東站+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "11:30", duration: "3 小時", location: "萬國公園區 / 里斯本海洋館",
        description: "搭乘特茹河畔的空中纜車欣賞綿延的達伽馬大橋，或參觀有著巨大主水槽的歐洲最知名室內水族館。", transport: "截然不同的現代化城市面貌",
        detailInfo: "萬國公園（Parque das Nações）是 1998 年世博會的展區。政府透過這次博覽會，成功將特茹河畔一片嚴重污染的破敗工業煉油區，奇蹟般地轉型為里斯本房價最高、最現代化的綠地水岸住宅區。這裡的「里斯本海洋館（Oceanário de Lisboa）」是歐洲最大的水族館之一，建築體蓋在水面上，宛如一艘停泊的太空船。其最著名的設計是中央一個容納 500 萬公升海水的超巨大圓柱水槽（代表全球海洋），周圍四個角落則分別模擬大西洋、太平洋、印度洋與南極的生態，傳達「世界只有一個海洋」的環保理念。",
        icon: Palmtree, mapQuery: "Oceanário de Lisboa",
        imageUrl: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本景點推薦：里斯本海洋館", url: "https://www.google.com/search?q=里斯本海洋館+里斯本景點推薦", type: "blog" }
        ]
      },
      {
        time: "14:30", duration: "4.5 小時", location: "市區伴手禮最後採買",
        description: "回到市區補齊必買清單：Conserveira de Lisboa 復古魚罐頭、Claus Porto 皇室香氛皂、或是軟木製品。", transport: "回到 Baixa / Chiado 區",
        detailInfo: "里斯本將日常用品做成了藝術品！創立於 1930 年的 Conserveira de Lisboa 魚罐頭老店，至今仍保留木製櫃檯，店員會熟練地用復古彩紙和棉繩為你手工包裝每一個沙丁魚罐頭，這曾是二戰期間葡萄牙重要的出口物資。另一個必買的是 1887 年由兩位德國紳士在波多創立的 Claus Porto 香氛皂，曾是葡萄牙皇室的御用品牌，其包裝採用 19 世紀末的古典平版印刷圖騰，美得讓人捨不得拆。此外，葡萄牙生產了全球超過 50% 的軟木（Cork），買一個防水耐用的軟木零錢包，是極具在地代表性的環保伴手禮。",
        icon: ShoppingBag, mapQuery: "Conserveira de Lisboa",
        imageUrl: "https://images.unsplash.com/photo-1528698827591-e59cd3e5114e?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本必買伴手禮推薦", url: "https://www.google.com/search?q=里斯本必買伴手禮推薦", type: "blog" }
        ]
      },
      {
        time: "19:00", duration: "2.5 小時", location: "Ponto Final (或浪漫景觀餐廳)",
        description: "晚餐：搭渡輪到對岸，在緊鄰河堤邊的黃色桌椅上享用晚餐，看著里斯本本島亮起點點燈火，為旅程畫下完美句點。", transport: "需搭渡輪前往 Almada，極度難訂位請提早",
        detailInfo: "Ponto Final 在葡萄牙文中意為「句點」，完全就是為旅程最後一餐量身打造的名字。這間餐廳隱藏在特茹河南岸（Almada區）一個廢棄的工業碼頭旁。客人就坐在完全沒有護欄的防波堤黃色鐵椅上用餐，腳下就是拍打的河水。從這個視角，你可以完美地回望對岸里斯本依山而建的七座山丘全貌，以及宏偉的「4 月 25 日大橋」（與舊金山金門大橋由同一家公司建造，外觀極為相似）。當夜幕低垂，橋樑亮起璀璨燈光，配上桌上的海鮮與紅酒，極致的浪漫讓 Netflix 美食節目《Somebody Feed Phil》也特別將此地選為壓軸場景。",
        icon: Utensils, mapQuery: "Ponto Final Almada Portugal",
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本美食推薦：Ponto Final", url: "https://www.google.com/search?q=Ponto+Final+里斯本美食推薦", type: "blog" }
        ]
      }
    ]
  },
  {
    day: 8,
    date: "4/4 (六)",
    title: "帶著靈感啟程回家",
    activities: [
      {
        time: "06:15", duration: "3 小時", location: "里斯本機場 (LIS)",
        description: "辦理退稅、行李託運與登機手續。請前一晚請飯店協助預約清晨的計程車或 Uber，避免延誤。", transport: "清晨搭車約 15-20 分鐘可達機場",
        detailInfo: "歐洲機場的早晨通常是洲際航班與廉航離境的超級大高峰。此外，里斯本機場的海關退稅手續（Tax Free）流程有時較為繁瑣，海關官員可能會要求打開行李箱一一核對高單價商品。為了避免錯過航班的驚險場面，強烈建議至少在起飛前 3 小時抵達機場，為排隊退稅和安檢通關預留最充足的彈性時間。",
        icon: Plane, mapQuery: "Lisbon Airport LIS",
        imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800",
        imageAlt: "",
        sourceLinks: [
            { name: "里斯本機場退稅攻略", url: "https://www.google.com/search?q=里斯本機場退稅攻略", type: "blog" }
        ]
      },
      {
        time: "09:15", duration: "-", location: "阿聯酋航空 EY100 起飛",
        description: "告別陽光燦爛的伊比利半島，帶著滿滿的設計靈感與雙人專屬的浪漫回憶，啟程飛往阿布達比轉機回台灣！", transport: "平安順風",
        detailInfo: "隨著飛機拉起機頭，透過舷窗最後看一眼這座充滿花磚、陽光與紅屋頂的老城。回程航班將由葡萄牙航空（或代碼共享航班）飛往阿布達比，再轉乘阿聯酋的班機。在萬尺高空上，可以好好整理這 7 天拍攝的修道院、童話城堡與電車照片。此刻，你們或許能真正體會到葡萄牙人所謂的「Saudade」——那種才剛離開，就已經開始深深想念這座城市的甜美哀愁，為這趟 7 天的浪漫深度之旅畫下完美的句點。",
        icon: Plane, mapQuery: "Lisbon Airport LIS",
        imageUrl: "https://images.unsplash.com/photo-1569154941053-e481c7e2ab7b?auto=format&fit=crop&q=80&w=800",
        imageAlt: ""
      }
    ]
  }
];

// 提取獨立的行程卡片組件，管理各自的展開狀態
const ActivityCard = ({ 
  activity, 
  index,
  activeDay,
  daysList,
  totalActivities,
  openGoogleMaps,
  moveActivity,
  moveActivityToDay,
  deleteActivity,
  handleDragStart,
  handleDragEnter,
  handleDragEnd
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const IconComponent = activity.icon;

  return (
    <div 
      draggable
      onDragStart={(e) => handleDragStart(e, index)}
      onDragEnter={(e) => handleDragEnter(e, index)}
      onDragEnd={handleDragEnd}
      onDragOver={(e) => e.preventDefault()}
      className="mb-10 ml-8 relative group"
    >
      <span className="absolute -left-12 top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-blue-500 text-blue-500 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 z-10">
        <IconComponent size={16} />
      </span>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
        
        <div className="p-5 md:p-6 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div className="flex-1 flex flex-col sm:flex-row gap-4 sm:gap-5">
              {activity.imageUrl && !imgError && (
                <div className="w-full sm:w-36 h-36 sm:h-32 flex-shrink-0 relative overflow-hidden bg-gray-100 rounded-xl shadow-sm border border-gray-100 mt-1">
                  <img 
                    src={activity.imageUrl} 
                    alt={activity.imageAlt} 
                    onError={() => setImgError(true)} 
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1.5">
                    <Clock size={14} />
                    {activity.time}
                  </span>
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    {activity.duration !== "-" && `停留約 ${activity.duration}`}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 leading-tight">
                  {activity.location}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {activity.description}
                </p>

                <div className="bg-gray-50 p-3 rounded-lg flex items-start gap-2 border border-gray-100 mb-2">
                  <Info size={16} className="text-teal-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-700">交通/備註：</span> 
                    {activity.transport}
                  </p>
                </div>

                {activity.sourceLinks && activity.sourceLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {activity.sourceLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors shadow-sm ${
                          link.type === 'youtube' 
                            ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' 
                            : 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100'
                        }`}
                      >
                        {link.type === 'youtube' ? <Youtube size={14} /> : <Globe size={14} />}
                        {link.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-2 md:mt-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-3 flex-shrink-0 w-full md:w-auto border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
              {isDeleting ? (
                <div className="flex items-center gap-2 bg-red-50 p-1.5 rounded-lg border border-red-200 shadow-sm">
                  <span className="text-xs text-red-600 font-bold px-1">確定移除？</span>
                  <button onClick={() => deleteActivity(activeDay, index)} className="text-xs bg-red-600 text-white px-2 py-1.5 rounded-md hover:bg-red-700 transition-colors shadow-sm">是</button>
                  <button onClick={() => setIsDeleting(false)} className="text-xs bg-white text-gray-600 border border-gray-300 px-2 py-1.5 rounded-md hover:bg-gray-50 transition-colors shadow-sm">否</button>
                </div>
              ) : (
                <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-200 shadow-sm">
                  <button
                    onClick={() => moveActivity(index, index - 1)}
                    disabled={index === 0}
                    className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white rounded-md disabled:opacity-30 transition-colors shadow-sm"
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    onClick={() => moveActivity(index, index + 1)}
                    disabled={index === totalActivities - 1}
                    className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white rounded-md disabled:opacity-30 transition-colors shadow-sm"
                  >
                    <ArrowDown size={16} />
                  </button>
                  
                  <div className="relative flex items-center justify-center">
                    <select 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      value=""
                      onChange={(e) => {
                        if(e.target.value !== "") {
                          moveActivityToDay(activeDay, index, parseInt(e.target.value));
                        }
                      }}
                    >
                      <option value="" disabled>移動到...</option>
                      {daysList.map((d, i) => (
                        <option key={i} value={i} disabled={i === activeDay}>
                          Day {d.day} ({d.date.split(' ')[0]})
                        </option>
                      ))}
                    </select>
                    <div className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white rounded-md transition-colors shadow-sm">
                      <CalendarDays size={16} />
                    </div>
                  </div>

                  <button
                    onClick={() => setIsDeleting(true)}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-white rounded-md transition-colors shadow-sm"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="p-1.5 text-gray-400 cursor-grab active:cursor-grabbing hover:text-gray-600">
                    <GripVertical size={16} />
                  </div>
                </div>
              )}

              <button
                onClick={() => openGoogleMaps(activity.mapQuery)}
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 px-4 py-2.5 rounded-xl font-medium transition-colors shadow-sm"
              >
                <Navigation size={18} />
                <span>地圖導航</span>
                <ExternalLink size={14} className="ml-1 opacity-50" />
              </button>
            </div>
          </div>

          {activity.detailInfo && (
            <div className="mt-2 border-t border-gray-100 pt-3">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between text-left text-blue-600 hover:text-blue-800 transition-colors py-2"
              >
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <BookOpen size={16} />
                  {isExpanded ? '收起景點故事' : '閱讀深度景點故事與歷史背景'}
                </span>
                <ChevronDown 
                  size={18} 
                  className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isExpanded ? 'max-h-[800px] opacity-100 mt-3' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="bg-blue-50/50 p-4 md:p-5 rounded-xl text-gray-700 text-sm md:text-base leading-relaxed border border-blue-100 text-justify">
                  {activity.detailInfo}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [itineraryState, setItineraryState] = useState(itineraryData);
  const [activeDay, setActiveDay] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const dragItem = React.useRef(null);
  const dragOverItem = React.useRef(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const openGoogleMaps = (query) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank');
  };

  const openDayRouteMap = (activities) => {
    if (!activities || activities.length === 0) return;
    const origin = encodeURIComponent(activities[0].mapQuery);
    const destination = encodeURIComponent(activities[activities.length - 1].mapQuery);
    let waypoints = '';
    if (activities.length > 2) {
      const middleActivities = activities.slice(1, activities.length - 1);
      waypoints = '&waypoints=' + middleActivities.map(a => encodeURIComponent(a.mapQuery)).join('|');
    }
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints}`;
    window.open(url, '_blank');
  };

  const handleDragStart = (e, index) => {
    dragItem.current = index;
    setTimeout(() => {
      if (e.target) e.target.style.opacity = '0.4';
    }, 0);
  };

  const handleDragEnter = (e, index) => {
    dragOverItem.current = index;
  };

  const handleDragEnd = (e) => {
    if (e.target) e.target.style.opacity = '1';
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      const newItinerary = [...itineraryState];
      const activities = [...newItinerary[activeDay].activities];
      const draggedItemContent = activities.splice(dragItem.current, 1)[0];
      activities.splice(dragOverItem.current, 0, draggedItemContent);
      newItinerary[activeDay].activities = activities;
      setItineraryState(newItinerary);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const moveActivity = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= itineraryState[activeDay].activities.length) return;
    const newItinerary = [...itineraryState];
    const activities = [...newItinerary[activeDay].activities];
    const item = activities.splice(fromIndex, 1)[0];
    activities.splice(toIndex, 0, item);
    newItinerary[activeDay].activities = activities;
    setItineraryState(newItinerary);
  };

  const moveActivityToDay = (currentDayIndex, activityIndex, targetDayIndex) => {
    const newItinerary = [...itineraryState];
    const item = newItinerary[currentDayIndex].activities.splice(activityIndex, 1)[0];
    newItinerary[targetDayIndex].activities.push(item);
    setItineraryState(newItinerary);
  };

  const deleteActivity = (dayIndex, activityIndex) => {
    const newItinerary = [...itineraryState];
    newItinerary[dayIndex].activities.splice(activityIndex, 1);
    setItineraryState(newItinerary);
  };

  const currentItinerary = itineraryState[activeDay];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-blue-200">
      <div className="relative bg-gradient-to-r from-blue-700 to-teal-600 text-white overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1536663815808-535e2280d2c2?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        <div className="relative px-6 pt-12 pb-8 max-w-4xl mx-auto">
          <p className="text-blue-100 font-medium tracking-wider text-sm mb-2 uppercase flex items-center gap-2">
            <Palmtree size={16} />
            Romantic Portugal Getaway
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">里斯本 7 天深度之旅</h1>
          <p className="text-blue-50 opacity-90 flex items-center gap-2 text-sm md:text-base">
            <Calendar size={18} />
            2026/3/28 - 2026/4/4
          </p>
        </div>
      </div>

      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex overflow-x-auto scrollbar-hide px-4 py-3 gap-2">
          {itineraryState.map((data, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(index)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex flex-col items-center min-w-[80px]
                ${activeDay === index 
                  ? 'bg-blue-600 text-white shadow-md transform scale-105' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <span>Day {data.day}</span>
              <span className={`text-xs mt-0.5 ${activeDay === index ? 'text-blue-100' : 'text-gray-400'}`}>
                {data.date.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="mb-8 pl-2 border-l-4 border-yellow-400 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{currentItinerary.title}</h2>
              <p className="text-gray-500 mt-1">{currentItinerary.date} 行程總覽</p>
            </div>
            
            <button
              onClick={() => openDayRouteMap(currentItinerary.activities)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:from-blue-700 hover:to-teal-600 px-5 py-2.5 rounded-xl font-medium transition-all shadow-md transform hover:scale-105 active:scale-95 flex-shrink-0"
            >
              <Map size={18} />
              <span>在地圖查看本日完整路線</span>
            </button>
          </div>

          <div className="relative border-l-2 border-blue-100 ml-4 md:ml-8">
            {currentItinerary.activities.length === 0 ? (
              <div className="mb-10 ml-8 relative">
                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500">
                   這天目前沒有安排行程，您可以從其他天將景點移動過來喔！
                 </div>
              </div>
            ) : (
              currentItinerary.activities.map((activity, index) => (
                <ActivityCard 
                  key={`${activity.location}-${index}`} 
                  activity={activity} 
                  index={index}
                  activeDay={activeDay}
                  daysList={itineraryState.map(d => ({day: d.day, date: d.date}))}
                  totalActivities={currentItinerary.activities.length}
                  openGoogleMaps={openGoogleMaps} 
                  moveActivity={moveActivity}
                  moveActivityToDay={moveActivityToDay}
                  deleteActivity={deleteActivity}
                  handleDragStart={handleDragStart}
                  handleDragEnter={handleDragEnter}
                  handleDragEnd={handleDragEnd}
                />
              ))
            )}
          </div>
        </div>
      </main>
      
      <footer className="text-center py-8 text-gray-400 text-sm bg-gray-100 mt-8">
        <p>祝你們在葡萄牙有一趟美好的浪漫旅程 🇵🇹 🍷</p>
      </footer>
    </div>
  );
}
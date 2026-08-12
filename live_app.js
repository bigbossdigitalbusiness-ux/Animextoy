// Animex Store Application Logic - Local Assets Version

// Product Catalog Data
const PRODUCTS = [
    {
        "rating":  4.9,
        "id":  "op-001",
        "price":  1586,
        "imageUrl":  "images/boa_hancock_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eBring the breathtaking beauty of the Kuja Pirates\u0027 captain to your collection! This stunning 25cm action figure captures Pirate Empress Boa Hancock in all her regal elegance.\u003c/p\u003e\u003cp\u003eSculpted in a confident pose with her iconic cheongsam dress, flowing black hair, and detailed blue feather boa.\u003c/p\u003e",
        "reviewsCount":  128,
        "name":  "Boa Hancock Pirate Empress Action Figure 25cm",
        "bestSeller":  true,
        "mrp":  2199
    },
    {
        "rating":  4.95,
        "id":  "op-002",
        "price":  3066,
        "imageUrl":  "images/luffy_vs_kaido_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eRelive the climax of the Wano Country arc! Captures the world-shaking clash between Gear 5 Sun God Nika Luffy and Azure Dragon Kaido.\u003c/p\u003e\u003cp\u003eFeatures translucent awakened smoke clouds, dragon scale textures, and green lightning effects.\u003c/p\u003e",
        "reviewsCount":  342,
        "name":  "Monkey D. Luffy vs Kaido Battle Diorama",
        "bestSeller":  true,
        "mrp":  3999
    },
    {
        "rating":  5,
        "id":  "op-003",
        "price":  5000,
        "imageUrl":  "images/zoro_big_34cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eMassive 34cm Roronoa Zoro diorama figure! Depicting the Straw Hat swordsman in full battle gear wielding Enma, Wado Ichimonji, and Sandai Kitetsu surrounded by translucent purple Haki aura.\u003c/p\u003e",
        "reviewsCount":  189,
        "name":  "Roronoa Zoro Three-Sword Haki Aura 34cm Statue",
        "bestSeller":  true,
        "mrp":  6500
    },
    {
        "rating":  4.88,
        "id":  "op-004",
        "price":  2499,
        "imageUrl":  "images/luffy_gear5_crouching_30cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eDynamic Gear 5 Luffy in his signature joyous crouching battle pose with white flame hair and divine cloud effects.\u003c/p\u003e",
        "reviewsCount":  96,
        "name":  "Luffy Gear 5 Sun God Nika Crouching 30cm Figure",
        "bestSeller":  true,
        "mrp":  3299
    },
    {
        "rating":  4.82,
        "id":  "op-005",
        "price":  1999,
        "imageUrl":  "images/luffy_gear5_hakipunch_23cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eExplosive Gear 5 Luffy executing a giant Haki-infused punch with translucent impact wave base.\u003c/p\u003e",
        "reviewsCount":  74,
        "name":  "Luffy Gear 5 Haki Punch Blast 23cm Statue",
        "bestSeller":  false,
        "mrp":  2599
    },
    {
        "rating":  4.91,
        "id":  "op-006",
        "price":  2199,
        "imageUrl":  "images/luffy_gear5_moon_25cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eIconic Gear 5 Luffy silhouette backdrop display with full moon display stand.\u003c/p\u003e",
        "reviewsCount":  88,
        "name":  "Luffy Gear 5 Moon Silhouette 25cm Statue",
        "bestSeller":  false,
        "mrp":  2899
    },
    {
        "rating":  4.85,
        "id":  "op-007",
        "price":  1899,
        "imageUrl":  "images/luffy_wano_captain_25cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eMonkey D. Luffy wearing his captain\u0027s black overcoat from the Onigashima raid.\u003c/p\u003e",
        "reviewsCount":  62,
        "name":  "Luffy Wano Captain Black Coat 25cm Figure",
        "bestSeller":  false,
        "mrp":  2399
    },
    {
        "rating":  4.93,
        "id":  "op-008",
        "price":  1799,
        "imageUrl":  "images/ace_fire_fist_20cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eFire Fist Ace unleashing his Mera Mera no Mi flame blast attack with vibrant orange fire effects.\u003c/p\u003e",
        "reviewsCount":  154,
        "name":  "Portgas D. Ace Fire Fist Flame 20cm Statue",
        "bestSeller":  true,
        "mrp":  2299
    },
    {
        "rating":  4.87,
        "id":  "op-009",
        "price":  2299,
        "imageUrl":  "images/nami_zeus_30cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eNami summoning Zeus with her Clima-Tact in a battle-ready pose with lightning effects.\u003c/p\u003e",
        "reviewsCount":  91,
        "name":  "Nami Zeus Thunder Cloud Attack 30cm Figure",
        "bestSeller":  false,
        "mrp":  2999
    },
    {
        "rating":  4.89,
        "id":  "op-010",
        "price":  1949,
        "imageUrl":  "images/nico_robin_geisha_28cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eNico Robin in her elegant O-Robi Wano Country geisha kimono with intricate floral patterns.\u003c/p\u003e",
        "reviewsCount":  83,
        "name":  "Nico Robin Wano Geisha Kimono 28cm Figure",
        "bestSeller":  false,
        "mrp":  2499
    },
    {
        "rating":  4.79,
        "id":  "op-011",
        "price":  1699,
        "imageUrl":  "images/franky_bf37_18cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eSuper cyborg Franky showcasing his heavy mechanical arms and battle-ready stance.\u003c/p\u003e",
        "reviewsCount":  45,
        "name":  "Franky BF-37 Battle Armor 18cm Figure",
        "bestSeller":  false,
        "mrp":  2199
    },
    {
        "rating":  4.92,
        "id":  "op-012",
        "price":  1849,
        "imageUrl":  "images/yamato_19cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eYamato wielding her giant kanabo club with demon horns and flowing white-to-green hair.\u003c/p\u003e",
        "reviewsCount":  112,
        "name":  "Yamato Beast Pirates Princess 19cm Statue",
        "bestSeller":  true,
        "mrp":  2399
    },
    {
        "rating":  4.96,
        "id":  "op-013",
        "price":  2899,
        "imageUrl":  "images/doflamingo_lounge_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eHeavenly Demon Doflamingo relaxing on his luxurious sofa with pink feather coat and red sunglasses.\u003c/p\u003e",
        "reviewsCount":  78,
        "name":  "Donquixote Doflamingo Lounge Chair Statue",
        "bestSeller":  false,
        "mrp":  3699
    },
    {
        "rating":  4.88,
        "id":  "op-014",
        "price":  2099,
        "imageUrl":  "images/garp_marine_hero_25cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eMonkey D. Garp in his classic white Marine Justice coat with fists clenched.\u003c/p\u003e",
        "reviewsCount":  59,
        "name":  "Vice Admiral Garp Marine Hero 25cm Figure",
        "bestSeller":  false,
        "mrp":  2699
    },
    {
        "rating":  4.86,
        "id":  "op-015",
        "price":  1999,
        "imageUrl":  "images/zoro_angry_28cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eIntense battle-damaged Roronoa Zoro with bandana drawn ready to strike.\u003c/p\u003e",
        "reviewsCount":  68,
        "name":  "Zoro Angry Battle Stance 28cm Figure",
        "bestSeller":  false,
        "mrp":  2599
    },
    {
        "rating":  4.94,
        "id":  "op-016",
        "price":  899,
        "imageUrl":  "images/zoro_chibi_sake_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eCute chibi Roronoa Zoro sitting on a wooden barrel holding a sake jar.\u003c/p\u003e",
        "reviewsCount":  215,
        "name":  "Zoro Chibi Drinking Sake 12cm Desk Figure",
        "bestSeller":  true,
        "mrp":  1299
    },
    {
        "rating":  4.84,
        "id":  "op-017",
        "price":  2199,
        "imageUrl":  "images/zoro_suit_30cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eStylish Roronoa Zoro in a sleek black suit adjusting his sunglasses.\u003c/p\u003e",
        "reviewsCount":  53,
        "name":  "Zoro Suit \u0026 Tie Secret Agent 30cm Figure",
        "bestSeller":  false,
        "mrp":  2799
    },
    {
        "rating":  4.9,
        "id":  "op-018",
        "price":  2399,
        "imageUrl":  "images/zoro_walking_32cm_1.png",
        "category":  "One Piece",
        "description":  "\u003cp\u003eConfident walking pose of Roronoa Zoro with three katanas strapped to his waist.\u003c/p\u003e",
        "reviewsCount":  81,
        "name":  "Zoro Walking Swordmaster 32cm Statue",
        "bestSeller":  false,
        "mrp":  2999
    },
    {
        "rating":  5,
        "id":  "ds-001",
        "price":  1833,
        "imageUrl":  "images/tengen_30cm_1.png",
        "category":  "DEMON SLAYER",
        "description":  "\u003cp\u003eFlashy Sound Hashira Tengen Uzui in battle-damaged uniform holding dual cleavers connected by real metal chain.\u003c/p\u003e",
        "reviewsCount":  210,
        "name":  "Hashira Tengen Uzui Sound Hashira 30cm Figure",
        "bestSeller":  true,
        "mrp":  2399
    },
    {
        "rating":  4.98,
        "id":  "db-001",
        "price":  2799,
        "imageUrl":  "images/goku_22cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eMastered Ultra Instinct Son Goku with silvery white aura explosion and fractured rock base.\u003c/p\u003e",
        "reviewsCount":  280,
        "name":  "Ultra Instinct Goku S.H.Figuarts 22cm Statue",
        "bestSeller":  true,
        "mrp":  3499
    },
    {
        "rating":  4.92,
        "id":  "db-002",
        "price":  2499,
        "imageUrl":  "images/goku_33cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eMassive 33cm Super Saiyan Son Goku figure with detailed torn orange gi coat.\u003c/p\u003e",
        "reviewsCount":  165,
        "name":  "Super Saiyan Goku Master Stars Piece 33cm Figure",
        "bestSeller":  true,
        "mrp":  3199
    },
    {
        "rating":  4.85,
        "id":  "db-003",
        "price":  1999,
        "imageUrl":  "images/goku_21cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eSon Goku powering up with golden energy aura radiating from his body.\u003c/p\u003e",
        "reviewsCount":  94,
        "name":  "Super Saiyan Goku Energy Blast 21cm Statue",
        "bestSeller":  false,
        "mrp":  2599
    },
    {
        "rating":  4.95,
        "id":  "db-004",
        "price":  2599,
        "imageUrl":  "images/beerus_30cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eGod of Destruction Lord Beerus in a menacing floating pose with purple Hakai energy ball.\u003c/p\u003e",
        "reviewsCount":  138,
        "name":  "Lord Beerus God of Destruction 30cm Figure",
        "bestSeller":  true,
        "mrp":  3299
    },
    {
        "rating":  4.97,
        "id":  "db-005",
        "price":  2299,
        "imageUrl":  "images/majin_vegeta_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eMajin Prince Vegeta featuring the \u0027M\u0027 crest on his forehead in his Final Atonement stance.\u003c/p\u003e",
        "reviewsCount":  198,
        "name":  "Majin Vegeta Battle Damaged 24cm Statue",
        "bestSeller":  true,
        "mrp":  2899
    },
    {
        "rating":  4.89,
        "id":  "db-006",
        "price":  2399,
        "imageUrl":  "images/ssj4_vegeta_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eSuper Saiyan 4 Vegeta with crimson fur and dark tail in a power stance.\u003c/p\u003e",
        "reviewsCount":  105,
        "name":  "Super Saiyan 4 Vegeta Dragon Ball GT Statue",
        "bestSeller":  false,
        "mrp":  2999
    },
    {
        "rating":  4.88,
        "id":  "db-007",
        "price":  2699,
        "imageUrl":  "images/vegeta_34cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eImposing 34cm Vegeta in Saiyan armor with arms crossed and confident grin.\u003c/p\u003e",
        "reviewsCount":  77,
        "name":  "Vegeta Royal Prince 34cm Heavy Statue",
        "bestSeller":  false,
        "mrp":  3399
    },
    {
        "rating":  4.99,
        "id":  "db-008",
        "price":  3499,
        "imageUrl":  "images/vegeta_led_32cm_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003ePremium Vegeta figure featuring built-in LED lighting effects inside the lightning base.\u003c/p\u003e",
        "reviewsCount":  160,
        "name":  "Vegeta LED Glowing Base 32cm Premium Diorama",
        "bestSeller":  true,
        "mrp":  4499
    },
    {
        "rating":  4.86,
        "id":  "db-009",
        "price":  1899,
        "imageUrl":  "images/goku_vs_taopaipai_1.png",
        "category":  "Dragon Ball Z",
        "description":  "\u003cp\u003eNostalgic original Dragon Ball diorama capturing Kid Goku fighting Mercenary Tao.\u003c/p\u003e",
        "reviewsCount":  42,
        "name":  "Young Goku vs Tao Pai Pai Classic Diorama",
        "bestSeller":  false,
        "mrp":  2399
    },
    {
        "rating":  4.99,
        "id":  "nar-001",
        "price":  2499,
        "imageUrl":  "images/itachi_25cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eAkatsuki prodigy Uchiha Itachi standing before a giant blood moon backdrop with crow aura.\u003c/p\u003e",
        "reviewsCount":  310,
        "name":  "Uchiha Itachi Dark Elegance Crimson Moon 25cm Statue",
        "bestSeller":  true,
        "mrp":  3199
    },
    {
        "rating":  5,
        "id":  "nar-002",
        "price":  3199,
        "imageUrl":  "images/naruto_sasuke_29cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eDynamic dual statue featuring Sage Mode Naruto and Kusanagi Sasuke standing back to back.\u003c/p\u003e",
        "reviewsCount":  420,
        "name":  "Naruto \u0026 Sasuke Unbreakable Bond 29cm Dual Statue",
        "bestSeller":  true,
        "mrp":  3999
    },
    {
        "rating":  4.94,
        "id":  "nar-003",
        "price":  1899,
        "imageUrl":  "images/kakashi_lightning_19cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eCopy Ninja Kakashi charging his lightning Raikiri attack with glowing blue electrical effects.\u003c/p\u003e",
        "reviewsCount":  185,
        "name":  "Kakashi Hatake Lightning Blade Raikiri 19cm Figure",
        "bestSeller":  true,
        "mrp":  2399
    },
    {
        "rating":  4.87,
        "id":  "nar-004",
        "price":  1749,
        "imageUrl":  "images/kakashi_grandista_17cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eGrandista series Kakashi Hatake revealing his Sharingan eye.\u003c/p\u003e",
        "reviewsCount":  89,
        "name":  "Kakashi Grandista Shinobi 17cm Statue",
        "bestSeller":  false,
        "mrp":  2199
    },
    {
        "rating":  4.83,
        "id":  "nar-005",
        "price":  1599,
        "imageUrl":  "images/kakashi_bust_16cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eHigh detail 16cm bust sculpture of Kakashi Hatake with headband tilted.\u003c/p\u003e",
        "reviewsCount":  54,
        "name":  "Kakashi Bust Statue 16cm Display Piece",
        "bestSeller":  false,
        "mrp":  1999
    },
    {
        "rating":  4.96,
        "id":  "nar-006",
        "price":  1999,
        "imageUrl":  "images/minato_shippuden_19cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eThe Yellow Flash Minato Namikaze in his Fourth Hokage cloak throwing his Flying Raijin kunai.\u003c/p\u003e",
        "reviewsCount":  142,
        "name":  "Minato Namikaze Fourth Hokage 19cm Figure",
        "bestSeller":  true,
        "mrp":  2499
    },
    {
        "rating":  4.88,
        "id":  "nar-007",
        "price":  1899,
        "imageUrl":  "images/gaara_sand_19cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eFifth Kazekage Gaara commanding sand swirls rising from his gourd.\u003c/p\u003e",
        "reviewsCount":  76,
        "name":  "Gaara Sand Control Kazekage 19cm Statue",
        "bestSeller":  false,
        "mrp":  2399
    },
    {
        "rating":  4.93,
        "id":  "nar-008",
        "price":  2099,
        "imageUrl":  "images/pain_sixpaths_20cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eDeva Path Pain with Rinnegan eyes and Akatsuki cloak floating above rubble base.\u003c/p\u003e",
        "reviewsCount":  118,
        "name":  "Pain Six Paths of Pein 20cm Akatsuki Figure",
        "bestSeller":  true,
        "mrp":  2699
    },
    {
        "rating":  4.84,
        "id":  "nar-009",
        "price":  1799,
        "imageUrl":  "images/deidara_19cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eDeidara molding explosive clay birds with his hand mouths in Akatsuki uniform.\u003c/p\u003e",
        "reviewsCount":  63,
        "name":  "Deidara Akatsuki Clay Explosive Art 19cm Figure",
        "bestSeller":  false,
        "mrp":  2299
    },
    {
        "rating":  4.86,
        "id":  "nar-010",
        "price":  1699,
        "imageUrl":  "images/naruto_ninetail_15cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eNaruto Uzumaki in Nine-Tails chakra cloak mode with red fox eyes.\u003c/p\u003e",
        "reviewsCount":  80,
        "name":  "Naruto Nine-Tails Kurama Chakra 15cm Figure",
        "bestSeller":  false,
        "mrp":  2099
    },
    {
        "rating":  4.81,
        "id":  "nar-011",
        "price":  1499,
        "imageUrl":  "images/naruto_sagemode_bust_15cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eSage Mode Naruto bust showing toad eye pattern and orange eye shadow.\u003c/p\u003e",
        "reviewsCount":  47,
        "name":  "Naruto Sage Mode Bust 15cm Collectors Piece",
        "bestSeller":  false,
        "mrp":  1899
    },
    {
        "rating":  4.9,
        "id":  "nar-012",
        "price":  1849,
        "imageUrl":  "images/naruto_sixpath_17cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eSix Paths Sage Mode Naruto holding Truth-Seeking Balls and dual Rasengan.\u003c/p\u003e",
        "reviewsCount":  93,
        "name":  "Naruto Six Paths Sage Mode 17cm Figure",
        "bestSeller":  false,
        "mrp":  2299
    },
    {
        "rating":  4.85,
        "id":  "nar-013",
        "price":  1799,
        "imageUrl":  "images/sasuke_boruto_19cm_1.png",
        "category":  "Naruto",
        "description":  "\u003cp\u003eAdult Sasuke Uchiha with black cape and Rinnegan eye in Boruto era.\u003c/p\u003e",
        "reviewsCount":  58,
        "name":  "Sasuke Uchiha Boruto Era 19cm Figure",
        "bestSeller":  false,
        "mrp":  2299
    },
    {
        "rating":  4.91,
        "id":  "mha-001",
        "price":  1499,
        "imageUrl":  "images/mha_10cm_6pcs_set_1.png",
        "category":  "My Hero Academia",
        "description":  "\u003cp\u003e6-piece chibi figure collection featuring Deku, Bakugo, Todoroki, All Might, Ochaco, and Iida.\u003c/p\u003e",
        "reviewsCount":  140,
        "name":  "My Hero Academia 10cm Chibi Figures 6-Piece Set",
        "bestSeller":  true,
        "mrp":  1999
    },
    {
        "rating":  4.95,
        "id":  "poke-001",
        "price":  699,
        "imageUrl":  "images/pikachu_pen_stand_10cm_1.png",
        "category":  "Pokemon",
        "description":  "\u003cp\u003eAdorable Pikachu desk organizer figure holding a pen stand slot.\u003c/p\u003e",
        "reviewsCount":  260,
        "name":  "Pikachu Pen Stand \u0026 Desk Accessory 10cm Figure",
        "bestSeller":  true,
        "mrp":  999
    },
    {
        "rating":  4.93,
        "id":  "poke-002",
        "price":  1299,
        "imageUrl":  "images/pokemon_kanto_6pcs_1.png",
        "category":  "Pokemon",
        "description":  "\u003cp\u003e6-piece battle figure set including Pikachu, Charmander, Bulbasaur, Squirtle, Eevee, and Mewtwo.\u003c/p\u003e",
        "reviewsCount":  175,
        "name":  "Pokemon Kanto Starters 6-Piece Battle Set",
        "bestSeller":  true,
        "mrp":  1699
    },
    {
        "rating":  4.89,
        "id":  "poke-003",
        "price":  999,
        "imageUrl":  "images/pikachu_cute_6pcs_1.png",
        "category":  "Pokemon",
        "description":  "\u003cp\u003eSet of 6 mini Pikachu figures showing sleeping, winking, eating, and laughing expressions.\u003c/p\u003e",
        "reviewsCount":  110,
        "name":  "Pikachu Cute Expressions 6-Piece Chibi Set",
        "bestSeller":  false,
        "mrp":  1399
    },
    {
        "rating":  4.94,
        "id":  "oth-001",
        "price":  1899,
        "imageUrl":  "images/hatsune_miku_fairy_1.png",
        "category":  "Anime Collectibles",
        "description":  "\u003cp\u003eEnchanting Hatsune Miku figure in a fairy tale outfit with translucent twin pigtails.\u003c/p\u003e",
        "reviewsCount":  130,
        "name":  "Hatsune Miku Fairy Tale Series Special Statue",
        "bestSeller":  true,
        "mrp":  2399
    },
    {
        "rating":  4.9,
        "id":  "oth-002",
        "price":  2499,
        "imageUrl":  "images/lol_lee_sin_1.jpg",
        "category":  "Anime Collectibles",
        "description":  "\u003cp\u003eBlind Monk Lee Sin executing a dragon kick surrounded by fiery golden dragon aura.\u003c/p\u003e",
        "reviewsCount":  75,
        "name":  "League of Legends Lee Sin Dragon Fist Statue",
        "bestSeller":  false,
        "mrp":  3199
    },
    {
        "rating":  4.88,
        "id":  "oth-003",
        "price":  1999,
        "imageUrl":  "images/harry_potter_trio_broom_1.png",
        "category":  "Anime Collectibles",
        "description":  "\u003cp\u003eHarry Potter, Hermione Granger, and Ron Weasley flying on Nimbus 2000 broomsticks.\u003c/p\u003e",
        "reviewsCount":  64,
        "name":  "Harry Potter Trio Broomstick Flight Diorama",
        "bestSeller":  false,
        "mrp":  2599
    },
    {
        "rating":  4.91,
        "id":  "oth-004",
        "price":  1599,
        "imageUrl":  "images/haikyuu_8pcs_10cm_1.png",
        "category":  "Anime Collectibles",
        "description":  "\u003cp\u003e8-piece Karasuno volleyball team figure set including Hinata, Kageyama, Tsukishima, and Nishinoya.\u003c/p\u003e",
        "reviewsCount":  98,
        "name":  "Haikyuu High School Volleyball 8-Piece Set",
        "bestSeller":  true,
        "mrp":  2099
    }
];

// App State
let state = {
  cart: JSON.parse(localStorage.getItem('animex_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('animex_wishlist') || '[]'),
  activeCategory: 'ALL',
  searchQuery: '',
  currentSlide: 0,
  deliveryPincode: localStorage.getItem('animex_pincode') || '110001',
  userPhone: localStorage.getItem('animex_user_phone') || null,
  orders: JSON.parse(localStorage.getItem('animex_orders') || '[]')
};

// Initialize App
function initApp() {
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  const filterParam = urlParams.get('filter');

  if (catParam) {
    state.activeCategory = catParam;
  }

  renderCategories();
  renderProducts();
  renderTrendingCollections();
  initPDP();
  updateCartBadge();
  updateWishlistBadge();
  initHeroSlider();
  setupEventListeners();
  updateLocationUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Wishlist Management
function saveWishlist() {
  localStorage.setItem('animex_wishlist', JSON.stringify(state.wishlist));
  updateWishlistBadge();
}

function updateWishlistBadge() {
  const count = state.wishlist.length;
  const badges = document.querySelectorAll('#wishlist-count-badge');
  badges.forEach(b => b.textContent = count);
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast('Item removed from Wishlist');
  } else {
    state.wishlist.push(id);
    showToast('Added to Wishlist! ❤️');
  }
  saveWishlist();
  renderProducts();
}

// Quick Category Filter Pills (Home Page)
function filterCategoryPill(cat, btn) {
  state.activeCategory = cat;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    const matchingBtn = Array.from(document.querySelectorAll('.filter-pill')).find(p => p.textContent.trim().toLowerCase().includes(cat.toLowerCase()));
    if (matchingBtn) matchingBtn.classList.add('active');
  }
  renderProducts();
}

// Delivery Pincode Serviceability Checker
function checkPincodeServiceability() {
  const input = document.getElementById('modal-pincode-input') || document.getElementById('pincode-input');
  const resultDiv = document.getElementById('modal-pincode-result') || document.getElementById('pincode-result');
  if (!input || !resultDiv) return;

  const pin = input.value.trim();
  if (!/^\d{6}$/.test(pin)) {
    resultDiv.className = 'pincode-result-card warning';
    resultDiv.innerHTML = `
      <i class="fas fa-exclamation-triangle" style="font-size: 1.2rem; margin-top: 2px;"></i>
      <div>
        <strong>Invalid Pincode Format</strong><br>
        Please enter a valid 6-digit Indian Postal Code (e.g., 700001 or 110001).
      </div>
    `;
    return;
  }

  const metroPrefixes = ['11', '40', '56', '60', '70', '50', '74'];
  const isMetro = metroPrefixes.some(pref => pin.startsWith(pref));
  const estDays = isMetro ? '2 - 3 Business Days' : '4 - 5 Business Days';

  state.deliveryPincode = pin;
  localStorage.setItem('animex_pincode', pin);
  updateLocationUI();

  resultDiv.className = 'pincode-result-card success';
  resultDiv.innerHTML = `
    <i class="fas fa-check-circle" style="font-size: 1.2rem; margin-top: 2px;"></i>
    <div>
      <strong>Express Shipping Available to Pincode ${pin}!</strong><br>
      Estimated Delivery: <strong>${estDays}</strong><br>
      <span style="font-size: 0.8rem; opacity: 0.9;">⚡ Free shipping on orders above ₹999 | COD Active</span>
    </div>
  `;
}

// Save Cart
function saveCart() {
  localStorage.setItem('animex_cart', JSON.stringify(state.cart));
  updateCartBadge();
  renderCartItems();
}

// Update Cart Count
function updateCartBadge() {
  const count = state.cart.reduce((total, item) => total + item.qty, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) badge.textContent = count;
}

// Render Category Filters
function renderCategories() {
  const container = document.getElementById('category-filter-container');
  if (!container) return;

  const categories = [
    'ALL',
    'Dragon Ball Z',
    'Naruto',
    'POKEMON',
    'Shin-chan',
    'One Piece',
    'Haikyuu Volleyball',
    'harry potter',
    'League of Legends',
    'MY HERO ACADEMIA',
    'Re:Zero - Starting Life in Another World'
  ];

  container.innerHTML = categories.map(cat => `
    <button class="category-chip ${state.activeCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}" onclick="filterCategory('${cat.replace(/'/g, "\\'")}')">
      ${cat}
    </button>
  `).join('');
}

function filterCategory(cat) {
  state.activeCategory = cat;
  renderCategories();
  renderProducts();
  const catSection = document.getElementById('featured') || document.getElementById('products-section') || document.getElementById('categories');
  const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/') || !window.location.pathname.includes('.html');
  if (catSection && isHomePage) {
    catSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Render Product Cards
function renderProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;

  const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/') || (!window.location.pathname.includes('products.html') && !window.location.pathname.includes('product-detail.html'));

  let filtered = PRODUCTS;

  if (state.activeCategory !== 'ALL') {
    const targetCat = state.activeCategory.toLowerCase();
    filtered = filtered.filter(p => {
      const pCat = p.category.toLowerCase();
      return pCat === targetCat || pCat.includes(targetCat) || targetCat.includes(pCat);
    });
  } else if (isHomePage && state.searchQuery.trim() === '') {
    // Default Featured Products view on Home Page when ALL is selected and no search
    const featuredIds = ['op-002', 'op-003', 'ds-001', 'op-001'];
    filtered = filtered.filter(p => featuredIds.includes(p.id));
  }

  if (state.searchQuery.trim() !== '') {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 12px;"></i>
        <p>No products found matching your search.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const isWishlisted = state.wishlist && state.wishlist.includes(p.id);
    const hasSecondImg = p.images && Array.isArray(p.images) && p.images.length > 1;
    const secondImg = hasSecondImg ? p.images[1] : '';

    return `
    <div class="product-card" style="position: relative;">
      ${p.bestSeller ? `<div class="product-badge">Bestseller</div>` : ''}
      <button class="wishlist-btn-overlay ${isWishlisted ? 'heart-active' : ''}" onclick="event.stopPropagation(); toggleWishlist('${p.id}')" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}" style="position: absolute; top: 12px; right: 12px; z-index: 5; background: rgba(15,23,42,0.7); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.15); width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; color: ${isWishlisted ? 'var(--accent-red)' : '#fff'}; transition: all 0.25s ease;">
        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart" style="font-size: 0.95rem;"></i>
      </button>
      <div class="product-img-wrapper" onclick="window.location.href='product-detail.html?id=${p.id}'">
        <img src="${p.imageUrl}" alt="${p.name}" class="product-img product-img-primary ${hasSecondImg ? 'has-secondary' : ''}" loading="lazy" onerror="this.onerror=null; this.src='images/logo.png';">
        ${hasSecondImg ? `<img src="${secondImg}" alt="${p.name}" class="product-img product-img-secondary" loading="lazy" onerror="this.onerror=null; this.src='images/logo.png';">` : ''}
        <button class="product-quick-btn" onclick="event.stopPropagation(); openProductModal('${p.id}')">
          <i class="fas fa-eye"></i> Quick View
        </button>
      </div>
      <div class="product-info">
        <div style="font-size: 0.72rem; color: var(--accent-red); font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">${p.category}</div>
        <div class="product-title" onclick="window.location.href='product-detail.html?id=${p.id}'" style="cursor:pointer" title="${p.name}">${p.name}</div>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(5)}
          <span class="product-rating-count">(${p.reviewsCount})</span>
        </div>
        <div class="product-price-box" style="margin-top: 6px;">
          <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.mrp > p.price ? `<span class="product-mrp">₹${p.mrp.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <div class="stock-counter-badge">
          <span class="pulse-dot"></span>
          <span>Only <strong class="stock-num">${p.stock || (Math.floor(Math.abs(p.id.split('').reduce((a,b)=>a+b.charCodeAt(0),0)) % 5) + 2)}</strong> left in stock</span>
        </div>
        <div class="product-card-actions">
          <button class="card-btn-cart" onclick="addToCart('${p.id}')" title="Add to Cart">
            <i class="fas fa-shopping-cart"></i> Cart
          </button>
          <button class="card-btn-buy" onclick="buyNowItem('${p.id}')" title="Buy Now">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>
      </div>
    </div>
  `}).join('');
}

// Render Trending Collections Section (1 product per category: DBZ, Naruto, One Piece, League of Legends)
function renderTrendingCollections() {
  const container = document.getElementById('trending-collections-grid');
  if (!container) return;

  const collectionIds = ['db-001', 'nar-001', 'op-002', 'oth-002'];
  const trendingProducts = collectionIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  container.innerHTML = trendingProducts.map(p => `
    <div class="product-card">
      <div class="product-badge" style="background: var(--accent-gradient);">${p.category}</div>
      <div class="product-img-wrapper" onclick="window.location.href='product-detail.html?id=${p.id}'">
        <img src="${p.imageUrl}" alt="${p.name}" class="product-img" loading="lazy">
        <button class="product-quick-btn" onclick="event.stopPropagation(); openProductModal('${p.id}')">
          <i class="fas fa-eye"></i> Quick View
        </button>
      </div>
      <div class="product-info">
        <div style="font-size: 0.72rem; color: var(--accent-red); font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">${p.category}</div>
        <div class="product-title" onclick="window.location.href='product-detail.html?id=${p.id}'" style="cursor:pointer" title="${p.name}">${p.name}</div>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(5)}
          <span class="product-rating-count">(${p.reviewsCount})</span>
        </div>
        <div class="product-price-box" style="margin-top: 6px;">
          <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.mrp > p.price ? `<span class="product-mrp">₹${p.mrp.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <div class="stock-counter-badge">
          <span class="pulse-dot"></span>
          <span>Only <strong class="stock-num">${p.stock || (Math.floor(Math.abs(p.id.split('').reduce((a,b)=>a+b.charCodeAt(0),0)) % 4) + 2)}</strong> left in stock</span>
        </div>
        <div class="product-card-actions">
          <button class="card-btn-cart" onclick="addToCart('${p.id}')" title="Add to Cart">
            <i class="fas fa-shopping-cart"></i> Cart
          </button>
          <button class="card-btn-buy" onclick="buyNowItem('${p.id}')" title="Buy Now">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Add to Cart
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ ...product, qty });
  }

  saveCart();
  showToast(`Added "${product.name.slice(0, 24)}..." to cart!`);
}

// Toast System
function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle" style="color: var(--accent-red)"></i> ${msg}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Product Detail Modal
function openProductModal(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById('product-detail-modal');
  const body = document.getElementById('product-modal-body');

  body.innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-box">
        <img src="${p.imageUrl}" alt="${p.name}">
      </div>
      <div class="detail-info-box">
        <span style="color: var(--accent-red); font-size: 0.8rem; font-weight: 700; text-transform: uppercase;">${p.category}</span>
        <h2 class="detail-title">${p.name}</h2>
        <div class="product-rating" style="margin-bottom: 16px;">
          ${'<i class="fas fa-star"></i>'.repeat(5)} <span>${p.rating} (${p.reviewsCount} reviews)</span>
        </div>
        <div class="detail-price-wrap">
          <span class="detail-price">₹${p.price.toLocaleString('en-IN')}</span>
          <span style="color: #28a745; font-weight: 600; font-size: 0.875rem;"><i class="fas fa-truck"></i> In Stock & Ready to Ship</span>
        </div>

        <div class="quantity-control">
          <button class="qty-btn" onclick="adjustModalQty(-1)">-</button>
          <span class="qty-val" id="modal-qty-val">1</span>
          <button class="qty-btn" onclick="adjustModalQty(1)">+</button>
        </div>
        <div style="display: flex; gap: 12px; margin-bottom: 24px;">
          <button class="btn-primary" style="flex:1; justify-content: center; padding: 14px;" onclick="addModalItemToCart('${p.id}')">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="btn-primary" style="background: #ffffff; color: #000; flex:1; justify-content: center; padding: 14px;" onclick="buyNowItem('${p.id}')">
            Buy Now
          </button>
        </div>
        <hr style="border-color: var(--border-color); margin-bottom: 20px;">
        <div>${p.description}</div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-detail-modal').classList.remove('active');
}

let modalQty = 1;
function adjustModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const el = document.getElementById('modal-qty-val');
  if (el) el.textContent = modalQty;
}

function addModalItemToCart(id) {
  addToCart(id, modalQty);
  closeProductModal();
  modalQty = 1;
}

function buyNowItem(id) {
  // Opens product detail page in a new page/tab with all product details
  window.open(`product-detail.html?id=${id}`, '_blank');
}

// Cart Drawer Logic
function openCartDrawer() {
  renderCartItems();
  document.getElementById('cart-drawer-overlay').classList.add('active');
  document.getElementById('cart-drawer').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.remove('active');
  document.getElementById('cart-drawer').classList.remove('active');
}

function renderCartItems() {
  const container = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="fas fa-shopping-bag" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.4;"></i>
        <p style="font-size: 1.1rem; font-weight: 600;">Your shopping bag is empty</p>
        <p style="font-size: 0.875rem; margin-top: 8px;">Explore our anime collectibles and add items to your cart!</p>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  let subtotal = 0;
  state.cart.forEach(item => subtotal += item.price * item.qty);

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = freeShippingThreshold - subtotal;
  const freeShippingPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const freeShippingCard = subtotal >= freeShippingThreshold ? `
    <div class="free-shipping-card free-shipping-unlocked">
      <div class="free-shipping-text" style="color: #10b981;">
        <span><i class="fas fa-truck-fast"></i> <strong>Congratulations! Unlocked FREE Express Shipping</strong></span>
      </div>
      <div class="free-shipping-progress-bg">
        <div class="free-shipping-progress-fill" style="width: 100%; background: #10b981;"></div>
      </div>
    </div>
  ` : `
    <div class="free-shipping-card">
      <div class="free-shipping-text">
        <span><i class="fas fa-truck" style="color: var(--accent-red); margin-right: 6px;"></i> Add <strong>₹${remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for <strong>FREE Express Shipping</strong></span>
        <span style="font-size: 0.78rem; opacity: 0.8;">${freeShippingPercent}%</span>
      </div>
      <div class="free-shipping-progress-bg">
        <div class="free-shipping-progress-fill" style="width: ${freeShippingPercent}%;"></div>
      </div>
    </div>
  `;

  const itemsHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null; this.src='images/logo.png';">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div style="font-weight: 700; color: var(--accent-red);">₹${item.price.toLocaleString('en-IN')}</div>
        <div class="cart-item-bottom">
          <div class="quantity-control" style="margin-bottom:0; height: 28px;">
            <button class="qty-btn" style="width:28px; height:28px;" onclick="updateCartQty('${item.id}', -1)">-</button>
            <span class="qty-val" style="padding: 0 10px; font-size: 0.8rem;">${item.qty}</span>
            <button class="qty-btn" style="width:28px; height:28px;" onclick="updateCartQty('${item.id}', 1)">+</button>
          </div>
          <button onclick="removeFromCart('${item.id}')" style="background:none; border:none; color: var(--text-dim); cursor:pointer;">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = freeShippingCard + itemsHTML;
  document.getElementById('cart-subtotal-val').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
}

function updateCartQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== id);
  }
  saveCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  showToast('Item removed from cart');
}

// Hero Carousel Slider
let heroSlideTimer = null;

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('hero-slider-dots') || document.getElementById('slider-dots');
  if (!slides.length) return;

  if (dotsContainer) {
    dotsContainer.innerHTML = Array.from(slides).map((_, idx) => `
      <button class="slider-dot ${idx === 0 ? 'active' : ''}" onclick="userChangeSlide(${idx})" title="Slide ${idx + 1}"></button>
    `).join('');
  }

  goToSlide(0);
  startHeroTimer();
}

function startHeroTimer() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    nextSlide(false);
  }, 4000);
}

function goToSlide(n) {
  const slidesContainer = document.getElementById('hero-slider-container');
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot, .dot');
  const tabBtns = document.querySelectorAll('.hero-tab-btn');
  if (!slidesContainer || !slides.length) return;

  state.currentSlide = (n + slides.length) % slides.length;

  slidesContainer.style.transform = `translateX(-${state.currentSlide * 100}%)`;
  
  if (dots.length) {
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.currentSlide);
    });
  }
  if (tabBtns.length) {
    tabBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === state.currentSlide);
    });
  }
}

function userChangeSlide(n) {
  goToSlide(n);
  startHeroTimer();
}

function nextSlide(userInitiated = true) {
  goToSlide(state.currentSlide + 1);
  if (userInitiated) startHeroTimer();
}

function prevSlide(userInitiated = true) {
  goToSlide(state.currentSlide - 1);
  if (userInitiated) startHeroTimer();
}

// Search input handling
function handleSearch(query) {
  state.searchQuery = query;
  renderProducts();
}

// Location / Pincode Modal
function openPincodeModal() {
  document.getElementById('pincode-modal').classList.add('active');
}
function closePincodeModal() {
  document.getElementById('pincode-modal').classList.remove('active');
}
function checkPincodeSubmit() {
  const val = document.getElementById('pincode-input').value;
  if (/^\d{6}$/.test(val.trim())) {
    state.deliveryPincode = val.trim();
    localStorage.setItem('animex_pincode', state.deliveryPincode);
    updateLocationUI();
    closePincodeModal();
    showToast(`Delivery available for Pincode ${state.deliveryPincode}!`);
  } else {
    alert('Please enter a valid 6-digit PIN code.');
  }
}
function updateLocationUI() {
  const el = document.getElementById('header-location-display');
  if (el) el.textContent = state.deliveryPincode;
}

// Login Handler
function openLoginModal() {
  showToast('Logged in as Guest User');
}
function closeLoginModal() {
  const modal = document.getElementById('login-modal');
  if (modal) modal.classList.remove('active');
}
function sendOTP() {
  showToast('Logged in successfully!');
}
function verifyOTP() {
  showToast('Logged in successfully!');
}

// Checkout Handler
function openCheckoutModal() {
  if (state.cart.length === 0) return;
  closeCartDrawer();
  const orderId = 'AMX-' + Math.floor(100000 + Math.random() * 900000);
  const newOrder = {
    orderId,
    date: new Date().toLocaleDateString('en-IN'),
    items: [...state.cart],
    total: state.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  };
  state.orders.push(newOrder);
  localStorage.setItem('animex_orders', JSON.stringify(state.orders));

  state.cart = [];
  saveCart();
  showToast('Order Placed Successfully!');
}
function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.remove('active');
}
function completeCheckout(e) {
  if (e && e.preventDefault) e.preventDefault();
  openCheckoutModal();
}

function closeSuccessModal() {
  const modal = document.getElementById('order-success-modal');
  if (modal) modal.classList.remove('active');
}

// Setup Event Listeners
function setupEventListeners() {
  const searchInput = document.getElementById('header-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }
}

// Product Detail Page (PDP) Implementation
let pdpQty = 1;

function initPDP() {
  const container = document.getElementById('pdp-content-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'op-001';
  const p = PRODUCTS.find(item => item.id === id) || PRODUCTS[0];

  // Update Breadcrumbs
  const breadcrumbCat = document.getElementById('pdp-breadcrumb-category');
  const breadcrumbTitle = document.getElementById('pdp-breadcrumb-title');
  if (breadcrumbCat) breadcrumbCat.textContent = p.category;
  if (breadcrumbTitle) breadcrumbTitle.textContent = p.name;
  document.title = `${p.name} | Animex Store`;

  // Gallery Images (Multi-angle photos if available, or fallback)
  let gallery = (p.images && Array.isArray(p.images) && p.images.length > 0) ? [...p.images] : [p.imageUrl];
  if (gallery.length === 1) {
    const relatedSameCat = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
    if (relatedSameCat.length > 0) gallery.push(relatedSameCat[0].imageUrl);
    if (relatedSameCat.length > 1) gallery.push(relatedSameCat[1].imageUrl);
  }

  const discountPercent = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;" class="pdp-grid-layout">
      <!-- Left Column: Gallery -->
      <div>
        <div style="width: 100%; height: 440px; background: #0b0e1a; border-radius: 12px; display: flex; align-items: center; justify-content: center; overflow: hidden; border: 1px solid #e2e8f0; position: relative;">
          ${p.bestSeller ? `<div class="product-badge" style="top: 16px; left: 16px;">Bestseller</div>` : ''}
          <img id="pdp-main-img" src="${p.imageUrl}" alt="${p.name}" style="max-width: 90%; max-height: 90%; object-fit: contain; transition: transform 0.4s ease;">
        </div>
        <div style="display: flex; gap: 12px; margin-top: 16px;">
          ${gallery.map((img, idx) => `
            <div onclick="document.getElementById('pdp-main-img').src='${img}'; document.querySelectorAll('.pdp-thumb').forEach((t, i) => t.style.borderColor = (i===${idx}?'var(--accent-red)':'#e2e8f0'));" 
                 class="pdp-thumb" style="width: 80px; height: 80px; background: #0b0e1a; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; border: 2px solid ${idx===0?'var(--accent-red)':'#e2e8f0'}; overflow: hidden;">
              <img src="${img}" style="max-width: 90%; max-height: 90%; object-fit: contain;">
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Right Column: Details & Actions -->
      <div style="color: #0f172a;">
        <span style="display: inline-block; color: var(--accent-red); font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px;">${p.category}</span>
        <h1 style="font-family: var(--font-display); font-size: 2rem; font-weight: 800; color: #0f172a; line-height: 1.2; margin-bottom: 12px;">${p.name}</h1>
        
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px; font-size: 0.9rem;">
          <div style="color: #f59e0b; display: flex; gap: 4px;">
            ${'<i class="fas fa-star"></i>'.repeat(5)}
          </div>
          <span style="font-weight: 700; color: #0f172a;">${p.rating} / 5.0</span>
          <span style="color: #64748b;">(${p.reviewsCount} verified customer reviews)</span>
        </div>

        <div style="background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
          <div style="display: flex; align-items: baseline; gap: 12px;">
            <span style="font-size: 2.2rem; font-weight: 900; color: var(--accent-red);">₹${p.price.toLocaleString('en-IN')}</span>
            ${p.mrp > p.price ? `<span style="font-size: 1.2rem; color: #94a3b8; text-decoration: line-through;">₹${p.mrp.toLocaleString('en-IN')}</span>` : ''}
            ${discountPercent > 0 ? `<span style="background: #dcfce7; color: #15803d; font-weight: 800; font-size: 0.85rem; padding: 4px 10px; border-radius: 20px;">Save ${discountPercent}%</span>` : ''}
          </div>
          <div style="margin-top: 10px; color: #166534; font-weight: 700; font-size: 0.875rem; display: flex; align-items: center; gap: 6px;">
            <i class="fas fa-check-circle" style="color: #22c55e;"></i> In Stock & Available for Immediate Shipping
          </div>
        </div>

        <div style="margin-bottom: 24px;">
          <label style="display: block; font-weight: 700; font-size: 0.9rem; color: #0f172a; margin-bottom: 8px;">Quantity</label>
          <div class="quantity-control" style="width: 140px; margin-bottom: 0;">
            <button class="qty-btn" onclick="adjustPdpQty(-1)">-</button>
            <span class="qty-val" id="pdp-qty-val">1</span>
            <button class="qty-btn" onclick="adjustPdpQty(1)">+</button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 30px;">
          <button class="btn-primary" style="justify-content: center; padding: 16px; font-size: 1rem; font-weight: 800;" onclick="addPdpItemToCart('${p.id}')">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="btn-primary" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); justify-content: center; padding: 16px; font-size: 1rem; font-weight: 800;" onclick="buyNowPdpItem('${p.id}')">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>

        <!-- Trust Badges -->
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 20px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
          <div style="display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #334155; font-weight: 600;">
            <i class="fas fa-truck-fast" style="color: var(--accent-red); font-size: 1.1rem;"></i> Free Express Delivery
          </div>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #334155; font-weight: 600;">
            <i class="fas fa-shield-halved" style="color: #059669; font-size: 1.1rem;"></i> 100% Authentic Guaranteed
          </div>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #334155; font-weight: 600;">
            <i class="fas fa-rotate-left" style="color: #2563eb; font-size: 1.1rem;"></i> Easy 7-Day Replacement
          </div>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #334155; font-weight: 600;">
            <i class="fas fa-wallet" style="color: #d97706; font-size: 1.1rem;"></i> Cash on Delivery Available
          </div>
        </div>

        <!-- Description Section -->
        <div style="margin-top: 30px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
          <h3 style="font-family: var(--font-display); font-size: 1.2rem; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Product Overview & Specifications</h3>
          <div style="line-height: 1.8; color: #475569; font-size: 0.95rem;">${p.description}</div>
        </div>
      </div>
    </div>
  `;

  renderRelatedPDPProducts(p.category, p.id);
}

function adjustPdpQty(delta) {
  pdpQty = Math.max(1, pdpQty + delta);
  const el = document.getElementById('pdp-qty-val');
  if (el) el.textContent = pdpQty;
}

function addPdpItemToCart(id) {
  addToCart(id, pdpQty);
  pdpQty = 1;
}

function buyNowPdpItem(id) {
  addToCart(id, pdpQty);
  pdpQty = 1;
  openCartDrawer();
}

function renderRelatedPDPProducts(category, currentId) {
  const container = document.getElementById('related-products-grid');
  if (!container) return;

  let related = PRODUCTS.filter(p => p.category === category && p.id !== currentId);
  if (related.length < 4) {
    const fallback = PRODUCTS.filter(p => p.id !== currentId && !related.includes(p));
    related = [...related, ...fallback].slice(0, 4);
  } else {
    related = related.slice(0, 4);
  }

  container.innerHTML = related.map(p => `
    <div class="product-card">
      ${p.bestSeller ? `<div class="product-badge">Bestseller</div>` : ''}
      <div class="product-img-wrapper" onclick="window.location.href='product-detail.html?id=${p.id}'">
        <img src="${p.imageUrl}" alt="${p.name}" class="product-img" loading="lazy">
        <button class="product-quick-btn" onclick="event.stopPropagation(); openProductModal('${p.id}')">
          <i class="fas fa-eye"></i> Quick View
        </button>
      </div>
      <div class="product-info">
        <div style="font-size: 0.72rem; color: var(--accent-red); font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">${p.category}</div>
        <div class="product-title" onclick="window.location.href='product-detail.html?id=${p.id}'" style="cursor:pointer" title="${p.name}">${p.name}</div>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(5)}
          <span class="product-rating-count">(${p.reviewsCount})</span>
        </div>
        <div class="product-price-box" style="margin-top: 6px;">
          <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.mrp > p.price ? `<span class="product-mrp">₹${p.mrp.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <div class="product-card-actions">
          <button class="card-btn-cart" onclick="addToCart('${p.id}')" title="Add to Cart">
            <i class="fas fa-shopping-cart"></i> Cart
          </button>
          <button class="card-btn-buy" onclick="buyNowItem('${p.id}')" title="Buy Now">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Mobile Navigation Drawer Functions
function openMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  if (drawer) drawer.classList.add('active');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  if (drawer) drawer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function toggleMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer && drawer.classList.contains('active')) {
    closeMobileDrawer();
  } else {
    openMobileDrawer();
  }
}

function toggleMobileCategories() {
  const catList = document.getElementById('mobile-categories-list');
  const icon = document.getElementById('mobile-cat-arrow');
  if (catList) {
    catList.classList.toggle('open');
    if (icon) {
      icon.style.transform = catList.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0deg)';
    }
  }
}

// Close mobile drawer on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileDrawer();
    closePincodeModal();
    closeWishlistModal();
  }
});

// Pincode Serviceability Modal Functions
function openPincodeModal() {
  let modal = document.getElementById('pincode-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'pincode-modal';
    modal.className = 'modal-overlay active';
    modal.onclick = closePincodeModal;
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 460px; padding: 26px;" onclick="event.stopPropagation()">
        <button class="modal-close-btn" onclick="closePincodeModal()"><i class="fas fa-times"></i></button>
        <div style="text-align: center; margin-bottom: 20px;">
          <div style="width: 54px; height: 54px; background: rgba(239,68,68,0.12); color: var(--accent-red); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px auto; font-size: 1.5rem;">
            <i class="fas fa-map-marker-alt"></i>
          </div>
          <h3 style="font-size: 1.35rem; font-weight: 800; font-family: var(--font-display); margin-bottom: 6px;">Delivery Serviceability</h3>
          <p style="color: var(--text-muted); font-size: 0.88rem;">Check estimated delivery time & shipping availability for your postal area</p>
        </div>
        <div style="display: flex; gap: 8px; margin-bottom: 12px;">
          <input type="text" id="modal-pincode-input" placeholder="Enter 6-digit Pincode (e.g. 700001)" value="${state.deliveryPincode}" maxlength="6" style="flex: 1; background: var(--bg-card); border: 1px solid var(--border-color); color: var(--text-main); padding: 10px 14px; border-radius: 8px; font-size: 0.9rem;">
          <button class="btn-primary" onclick="checkPincodeServiceability()" style="padding: 10px 18px; font-size: 0.88rem;">Check</button>
        </div>
        <div id="modal-pincode-result"></div>
      </div>
    `;
    document.body.appendChild(modal);
  } else {
    modal.classList.add('active');
  }
}

function closePincodeModal() {
  const modal = document.getElementById('pincode-modal');
  if (modal) modal.classList.remove('active');
}

// Wishlist Modal View
function openWishlistModal() {
  let modal = document.getElementById('wishlist-modal');
  const wishlistedItems = state.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  const contentHTML = wishlistedItems.length === 0 ? `
    <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
      <i class="far fa-heart" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.4;"></i>
      <p style="font-size: 1.1rem; font-weight: 600;">Your Wishlist is Empty</p>
      <p style="font-size: 0.88rem; margin-top: 6px;">Click the heart icon on any anime collectible to save it here!</p>
    </div>
  ` : `
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; max-height: 65vh; overflow-y: auto; padding-right: 4px;">
      ${wishlistedItems.map(p => `
        <div class="product-card" style="padding: 12px;">
          <div class="product-img-wrapper" onclick="closeWishlistModal(); window.location.href='product-detail.html?id=${p.id}'" style="height: 140px;">
            <img src="${p.imageUrl}" alt="${p.name}" class="product-img" onerror="this.onerror=null; this.src='images/logo.png';">
          </div>
          <div style="font-size: 0.82rem; font-weight: 700; margin-top: 8px; height: 2.4em; overflow: hidden;">${p.name}</div>
          <div style="font-weight: 700; color: var(--accent-red); margin: 4px 0 8px 0;">₹${p.price.toLocaleString('en-IN')}</div>
          <div style="display: flex; gap: 6px;">
            <button class="btn-primary" style="flex:1; padding: 6px; font-size: 0.78rem;" onclick="addToCart('${p.id}'); closeWishlistModal();">Add to Cart</button>
            <button onclick="toggleWishlist('${p.id}'); openWishlistModal();" style="background: rgba(239,68,68,0.15); color: var(--accent-red); border: none; width: 30px; border-radius: 6px; cursor: pointer;"><i class="fas fa-trash-alt"></i></button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'wishlist-modal';
    modal.className = 'modal-overlay active';
    modal.onclick = closeWishlistModal;
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 720px; padding: 26px;" onclick="event.stopPropagation()">
        <button class="modal-close-btn" onclick="closeWishlistModal()"><i class="fas fa-times"></i></button>
        <h3 style="font-size: 1.35rem; font-weight: 800; font-family: var(--font-display); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-heart" style="color: var(--accent-red);"></i> Saved Favorites Wishlist
        </h3>
        <div id="wishlist-modal-content">${contentHTML}</div>
      </div>
    `;
    document.body.appendChild(modal);
  } else {
    document.getElementById('wishlist-modal-content').innerHTML = contentHTML;
    modal.classList.add('active');
  }
}

function closeWishlistModal() {
  const modal = document.getElementById('wishlist-modal');
  if (modal) modal.classList.remove('active');
}





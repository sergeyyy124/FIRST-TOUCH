const clubs = [
    ["Реал Мадрид", "Испания", "#FFFFFF"],
    ["Барселона", "Испания", "#A50044"],
    ["Атлетико Мадрид", "Испания", "#CB3524"],
    ["Бавария", "Германия", "#DC052D"],
    ["Боруссия Дортмунд", "Германия", "#FDE100"],
    ["Манчестер Сити", "Англия", "#6CABDD"],
    ["Ливерпуль", "Англия", "#C8102E"],
    ["Арсенал", "Англия", "#EF0107"],
    ["Челси", "Англия", "#034694"],
    ["Манчестер Юнайтед", "Англия", "#DA291C"],
    ["ПСЖ", "Франция", "#004170"],
    ["Интер", "Италия", "#00529F"],
    ["Милан", "Италия", "#FB090B"],
    ["Ювентус", "Италия", "#FFFFFF"],
    ["Наполи", "Италия", "#00AEEF"],
    ["Аякс", "Нидерланды", "#D2122E"],
    ["Бенфика", "Португалия", "#E83030"],
    ["Порту", "Португалия", "#0066B3"]
];

const editions = [
    { name: "Домашняя форма", suffix: "HOME", price: 2590 },
    { name: "Гостевая форма", suffix: "AWAY", price: 2590 }
];

const kitImages = {
    "Реал Мадрид": {
        HOME: 
"https://assets.goal.com/images/v3/bltae859952a5d8f38c/Real%20Madrid%20home%202026-27%20kit%201.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt70c6e3cd1f20f657/Real%20Madrid%2026-27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Барселона": {
        HOME: 
"https://assets.goal.com/images/v3/blt2fa90fdc4ee5d82a/Barcelona%202026-27%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blta671b391703fefbe/Barcelona%2026-27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Атлетико Мадрид": {
        HOME: 
"https://assets.goal.com/images/v3/bltb9ce21c72704233a/Atletico%20Madrid%2026-27%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://www.futbolemotion.com/imagesarticulos/323160/grandes/camiseta-nike-atl-madrid-segunda-equipacion-authentic-2026-2027-black-0.webp"
    },
    "Бавария": {
        HOME: 
"https://assets.goal.com/images/v3/blt61b6b96160c944bf/Bayern%20Munich%202026%3A27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/bltf83d6c95bcd9b014/Bayern%20Munich%2026-27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Боруссия Дортмунд": {
        HOME: 
"https://assets.goal.com/images/v3/blt1f19a9090d1f33ce/Borussia%20Dortmund%2026%3A27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.footylogos.com/kits/2026-27/bundesliga/batch-02/02-borussia-dortmund-2026-27-away-kit-footylogos.jpg"
    },
    "Манчестер Сити": {
        HOME: 
"https://assets.goal.com/images/v3/blt2d8c9c2749984684/Manchester%20City%2026-27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blta3607a069b184f9b/Man%20City%20away%20kit%2026%3A27%20.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Ливерпуль": {
        HOME: 
"https://assets.goal.com/images/v3/bltf644bdb9c427d13d/Liverpool%2026%3A27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt64072bf6ff1ee36a/Liverpool%20away%20kit%2026%3A27.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Арсенал": {
        HOME: 
"https://www.footballshirtculture.com/images/cwgallery/5303-arsenal-26-27-adidas-home-kit/5303_arsenal_26_27_adidas_home_kit_1c.jpg",
        AWAY: 
"https://assets.goal.com/images/v3/bltcde6d3adf50ad6fd/Arsenal%2026%3A27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Челси": {
        HOME: 
"https://assets.goal.com/images/v3/bltfd01e6d155ff3726/Chelsea%20home%202026-27%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt59bfc1c2c4513430/Chelsea%2026-27%20away%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Манчестер Юнайтед": {
        HOME: 
"https://assets.goal.com/images/v3/bltdeffc021f1a18700/Manchester%20United%202026-27%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt0562414eefe1cf28/Manchester%20United%2026-27%20away%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "ПСЖ": {
        HOME: 
"https://assets.goal.com/images/v3/blte0160a23c6b0ca88/PSG%202026-27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt1031a9b79f0787a5/PSG%2026%3A27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Интер": {
        HOME: 
"https://assets.goal.com/images/v3/blt6a3400f7f74889ce/Inter%20Milan%202026-27%20home%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt35ecce4d279c0bdf/Inter%20Milan%2026-27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Милан": {
        HOME: 
"https://assets.goal.com/images/v3/blt831574cc6f5375b7/AC%20Milan%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blted0bb681ddcae6fa/AC%20Milan%20Away%2026-27%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Ювентус": {
        HOME: 
"https://assets.goal.com/images/v3/blt1eeac0e49031b42a/Juventus%2026%3A27%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/bltae2dc9d8833b3a15/Juventus%202026-27%20away%20kit.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Наполи": {
        HOME: 
"https://store.sscnapoli.it/cdn/shop/files/Home_MAGLIA_ITA_Adult_FRONTALE_cfdca754-4c74-4c86-bd41-8b9c4c92c455.jpg?width=1400",
        AWAY: 
"https://store.sscnapoli.it/cdn/shop/files/Away_MAGLIA_ITA_Adult_FRONTALE.jpg?v=1784824855&width=1400"
    },
    "Аякс": {
        HOME: 
"https://assets.goal.com/images/v3/blteb03a7088a186c70/Ajax%202026-27%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt1d0a0dd18eb2129f/Ajax%2026-27%20away%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    },
    "Бенфика": {
        HOME: 
"https://media.slbenfica.pt/-/media/benficadp/shop/produtos-2020-2021/equipamentos/26-27/principal/camisola_principal_slbenfica_20262027.jpg?v=639165022970000000",
        AWAY: 
"https://media.slbenfica.pt/-/media/benficadp/shop/produtos-2020-2021/equipamentos/26-27/alternativa/adulto/camisola_alternativa_slbenfica_20262027_2.png?v=639187810800000000"
    },
    "Порту": {
        HOME: 
"https://assets.goal.com/images/v3/bltc15eef3b68d3e136/Porto%202026-27%20home%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400",
        AWAY: 
"https://assets.goal.com/images/v3/blt65e3ecd7346c743c/Porto%2026-27%20away%20kit%20.jpg?auto=webp&format=pjpg&quality=85&width=1400"
    }
};

const jerseys = clubs.flatMap((club, index) =>
    editions.map((edition, editionIndex) => ({
        id: `jersey-${index}-${editionIndex}`,
        name: `${club[0]} — ${edition.name}`,
        team: club[0],
        country: club[1],
        category: "Форма",
        type: edition.suffix,
        season: "2026/27",
        price: edition.price,
        color: club[2],
        image: kitImages[club[0]][edition.suffix],
        sizes: ["S", "M", "L", "XL", "XXL"],
        description: `Футбольная джерси ${club[0]}. ${edition.name}. Сезон 
2026/27.`,
        composition: "Полиэстер",
        stock: 12,
        tag: edition.suffix === "HOME" ? "POPULAR" : ""
    }))
);

const accessoryImages = [
    
"https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900&q=85",
    
"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=85",
    
"https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=900&q=85"
];

const accessories = [
    { id: "socks-1", name: "Футбольные гетры PRO", category: "Гетры и 
щитки", price: 450, image: accessoryImages[0], sizes: ["36-39", "40-43", 
"44-46"], composition: "Полиэстер, эластан", stock: 30 },
    { id: "guards-1", name: "Щитки Football Shield", category: "Гетры и 
щитки", price: 650, image: accessoryImages[1], sizes: ["S", "M", "L"], 
composition: "Композитный материал", stock: 20 },
    { id: "tape-1", name: "Спортивный тейп", category: "Гетры и щитки", 
price: 250, image: accessoryImages[2], sizes: ["Universal"], composition: 
"Хлопок", stock: 50 },
    { id: "ball-1", name: "Football Match Ball", category: "Мячи", price: 
1900, image: accessoryImages[0], sizes: ["Size 5"], composition: 
"Полиуретан", stock: 15 },
    { id: "gloves-1", name: "Вратарские перчатки PRO", category: 
"Вратарское", price: 2200, image: accessoryImages[1], sizes: ["7", "8", 
"9", "10"], composition: "Латекс, текстиль", stock: 10 },
    { id: "cones-1", name: "Тренировочные конусы", category: "Инвентарь", 
price: 550, image: accessoryImages[2], sizes: ["Комплект"], composition: 
"Пластик", stock: 25 },
    { id: "bib-1", name: "Тренировочная манишка", category: "Инвентарь", 
price: 390, image: accessoryImages[0], sizes: ["S", "M", "L", "XL"], 
composition: "Полиэстер", stock: 40 },
    { id: "bag-1", name: "Спортивный рюкзак", category: "Инвентарь", 
price: 1490, image: accessoryImages[1], sizes: ["Universal"], composition: 
"Полиэстер", stock: 12 }
];


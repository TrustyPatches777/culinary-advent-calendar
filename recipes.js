// ─────────────────────────────────────────────────────────────
//  EDIT ME: everything personal lives in this file.
// ─────────────────────────────────────────────────────────────

window.CALENDAR_CONFIG = {
  year: 2026,
  title: "Culinary Advent Calendar",
};

// Photos: Wikimedia Commons (lead images of the Wikipedia articles), linked with credit.
const C = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
const U = "https://upload.wikimedia.org/wikipedia/commons/";

// Each dish: day, title, ko (Korean name), country, flag, emoji, img (photo URL), file (Commons file name for the credit link)

window.RECIPES = [
  {
    day: 1, title: "Kimchi-jjigae", ko: "김치찌개", country: "Korea", flag: "🇰🇷", emoji: "🍲",
    img: C + "d/db/Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_%2801%29.jpg/960px-Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_%2801%29.jpg",
    file: "Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_(01).jpg",
  },
  {
    day: 2, title: "Phở Bò", ko: "소고기 쌀국수", country: "Vietnam", flag: "🇻🇳", emoji: "🍜",
    img: C + "5/52/Bowl_of_Meatball_pho.jpg/960px-Bowl_of_Meatball_pho.jpg",
    file: "Bowl_of_Meatball_pho.jpg",
  },
  {
    day: 3, title: "Haemul Pajeon", ko: "해물파전", country: "Korea", flag: "🇰🇷", emoji: "🥞",
    img: C + "d/d3/Korean_pancake-Pajeon-05.jpg/960px-Korean_pancake-Pajeon-05.jpg",
    file: "Korean_pancake-Pajeon-05.jpg",
  },
  {
    day: 4, title: "Paella Valenciana", ko: "발렌시아식 파에야", country: "Spain", flag: "🇪🇸", emoji: "🥘",
    img: C + "e/ed/01_Paella_Valenciana_original.jpg/960px-01_Paella_Valenciana_original.jpg",
    file: "01_Paella_Valenciana_original.jpg",
  },
  {
    day: 5, title: "Japchae", ko: "잡채", country: "Korea", flag: "🇰🇷", emoji: "🍝",
    img: C + "c/c8/Polish_Korean_Cuisine_and_Culture_Exchanges_Gradmother%E2%80%99s_Recipes_05.jpg/960px-Polish_Korean_Cuisine_and_Culture_Exchanges_Gradmother%E2%80%99s_Recipes_05.jpg",
    file: "Polish_Korean_Cuisine_and_Culture_Exchanges_Gradmother’s_Recipes_05.jpg",
  },
  {
    day: 6, title: "Butter Chicken", ko: "버터 치킨", country: "India", flag: "🇮🇳", emoji: "🍛",
    img: C + "4/41/Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg/960px-Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg",
    file: "Butter_Chicken_&_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg",
  },
  {
    day: 7, title: "Khachapuri Adjaruli", ko: "아자리안 하차푸리", country: "Georgia", flag: "🇬🇪", emoji: "🧀",
    img: C + "0/08/Old_Tbilisi%2C_Georgian_khachapuri%2C_Georgia.jpg/960px-Old_Tbilisi%2C_Georgian_khachapuri%2C_Georgia.jpg",
    file: "Old_Tbilisi,_Georgian_khachapuri,_Georgia.jpg",
  },
  {
    day: 8, title: "Sundubu-jjigae", ko: "순두부찌개", country: "Korea", flag: "🇰🇷", emoji: "🌶️",
    img: U + "0/02/Sundubu-jjigae.jpg",
    file: "Sundubu-jjigae.jpg",
  },
  {
    day: 9, title: "Shoyu Ramen", ko: "쇼유 라멘", country: "Japan", flag: "🇯🇵", emoji: "🍥",
    img: C + "c/c3/Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg/960px-Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg",
    file: "Shoyu_Ramen（Tokyo_Ramen）_-_01.jpg",
  },
  {
    day: 10, title: "Chicken Tagine with Preserved Lemon", ko: "레몬 절임 치킨 타진", country: "Morocco", flag: "🇲🇦", emoji: "🍋",
    img: U + "3/3a/Tajine-marocain-un-plat-varie-et-sain_%28cropped%29.jpg",
    file: "Tajine-marocain-un-plat-varie-et-sain_(cropped).jpg",
  },
  {
    day: 11, title: "Tteokbokki", ko: "떡볶이", country: "Korea", flag: "🇰🇷", emoji: "🍢",
    img: C + "4/4d/Tteokbokki.JPG/960px-Tteokbokki.JPG",
    file: "Tteokbokki.JPG",
  },
  {
    day: 12, title: "Tacos al Pastor", ko: "타코스 알 파스토르", country: "Mexico", flag: "🇲🇽", emoji: "🌮",
    img: C + "4/4a/Tacos-al-Pastor.jpg/960px-Tacos-al-Pastor.jpg",
    file: "Tacos-al-Pastor.jpg",
  },
  {
    day: 13, title: "Pastéis de Nata", ko: "파스테이스 드 나타", country: "Portugal", flag: "🇵🇹", emoji: "🥧",
    img: C + "0/0c/Pasteis_de_Belem.jpg/960px-Pasteis_de_Belem.jpg",
    file: "Pasteis_de_Belem.jpg",
  },
  {
    day: 14, title: "Dolsot Bibimbap", ko: "돌솥비빔밥", country: "Korea", flag: "🇰🇷", emoji: "🍚",
    img: C + "4/44/Dolsot-bibimbap.jpg/960px-Dolsot-bibimbap.jpg",
    file: "Dolsot-bibimbap.jpg",
  },
  {
    day: 15, title: "Massaman Curry", ko: "마사만 커리", country: "Thailand", flag: "🇹🇭", emoji: "🥥",
    img: C + "b/b5/Kaeng_matsaman_kai.JPG/960px-Kaeng_matsaman_kai.JPG",
    file: "Kaeng_matsaman_kai.JPG",
  },
  {
    day: 16, title: "Hungarian Goulash", ko: "헝가리 굴라시", country: "Hungary", flag: "🇭🇺", emoji: "🫕",
    img: C + "5/5c/Gulyas080.jpg/960px-Gulyas080.jpg",
    file: "Gulyas080.jpg",
  },
  {
    day: 17, title: "Yangnyeom Chicken", ko: "양념치킨", country: "Korea", flag: "🇰🇷", emoji: "🍗",
    img: C + "b/b3/Yangnyeom-chikin_bhcChicken_1.jpg/960px-Yangnyeom-chikin_bhcChicken_1.jpg",
    file: "Yangnyeom-chikin_bhcChicken_1.jpg",
  },
  {
    day: 18, title: "Moussaka", ko: "무사카", country: "Greece", flag: "🇬🇷", emoji: "🍆",
    img: C + "a/a8/MussakasMeMelitsanesKePatates01.JPG/960px-MussakasMeMelitsanesKePatates01.JPG",
    file: "MussakasMeMelitsanesKePatates01.JPG",
  },
  {
    day: 19, title: "Lomo Saltado", ko: "로모 살타도", country: "Peru", flag: "🇵🇪", emoji: "🥩",
    img: C + "8/80/Lomo_Saltado_-_Lima%2C_Peru_Miraflores_%28Tiendecita_Blanca%29.jpg/960px-Lomo_Saltado_-_Lima%2C_Peru_Miraflores_%28Tiendecita_Blanca%29.jpg",
    file: "Lomo_Saltado_-_Lima,_Peru_Miraflores_(Tiendecita_Blanca).jpg",
  },
  {
    day: 20, title: "Hotteok", ko: "호떡", country: "Korea", flag: "🇰🇷", emoji: "🍯",
    img: C + "9/97/Hotteok.jpg/960px-Hotteok.jpg",
    file: "Hotteok.jpg",
  },
  {
    day: 21, title: "Risotto ai Funghi", ko: "버섯 리소토", country: "Italy", flag: "🇮🇹", emoji: "🍄",
    img: C + "a/a5/Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg/960px-Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg",
    file: "Risotto_with_speck_and_goat_cheese_(6101067436).jpg",
  },
  {
    day: 22, title: "Boeuf Bourguignon", ko: "뵈프 부르기뇽", country: "France", flag: "🇫🇷", emoji: "🍷",
    img: C + "2/29/Beef_bourguignon_NYT.jpg/960px-Beef_bourguignon_NYT.jpg",
    file: "Beef_bourguignon_NYT.jpg",
  },
  {
    day: 23, title: "Galbi-jjim", ko: "갈비찜", country: "Korea", flag: "🇰🇷", emoji: "🍖",
    img: C + "c/c9/Korean_cuisine-Galbijjim-06.jpg/960px-Korean_cuisine-Galbijjim-06.jpg",
    file: "Korean_cuisine-Galbijjim-06.jpg",
  },
  {
    day: 24, title: "Swiss Cheese Fondue", ko: "스위스 치즈 퐁뒤", country: "Switzerland", flag: "🇨🇭", emoji: "🫕",
    img: C + "c/c4/Fondue_dish.jpg/960px-Fondue_dish.jpg",
    file: "Fondue_dish.jpg",
  },
];

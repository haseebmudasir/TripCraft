export interface Place {
  name: string;
  category: 'landmark' | 'museum' | 'nature' | 'food' | 'shopping' | 'religious' | 'adventure';
  description: string;
  duration: string;
  entryFee: string;
  tip: string;
}

export interface CityData {
  overview: string;
  tips: string[];
  places: Place[];
}

export const CITY_DATA: Record<string, CityData> = {
  Islamabad: {
    overview: "Pakistan's capital city is a clean, modern city surrounded by the Margalla Hills. It offers a mix of greenery, cultural sites, and great food.",
    tips: [
      "Best visited October–March for pleasant weather",
      "Faisal Mosque is free to visit but dress modestly",
      "Daman-e-Koh offers the best city view at sunset",
      "Use Careem or InDrive for reliable rides around the city",
    ],
    places: [
      { name: "Faisal Mosque", category: "religious", description: "One of the largest mosques in the world with stunning modern architecture set against the Margalla Hills.", duration: "1–2 hours", entryFee: "Free", tip: "Visit early morning to avoid crowds." },
      { name: "Daman-e-Koh", category: "nature", description: "A hillside garden offering a panoramic view of Islamabad. Popular picnic spot with food stalls.", duration: "1–2 hours", entryFee: "Free", tip: "Go at sunset for the best views." },
      { name: "Pakistan Monument", category: "landmark", description: "A national monument shaped like a blooming flower representing the four provinces of Pakistan.", duration: "1 hour", entryFee: "PKR 20", tip: "The adjacent museum gives great historical context." },
      { name: "Lok Virsa Museum", category: "museum", description: "A rich cultural museum showcasing Pakistan's folk heritage, crafts, music, and traditions.", duration: "2 hours", entryFee: "PKR 100", tip: "Check for live folk music events on weekends." },
      { name: "Margalla Hills Trail 3", category: "adventure", description: "A popular hiking trail through the Margalla Hills with beautiful views and fresh air.", duration: "2–3 hours", entryFee: "Free", tip: "Start before 7 AM in summer to beat the heat." },
      { name: "Saidpur Village", category: "landmark", description: "A restored heritage village at the foot of the Margalla Hills with restaurants and art galleries.", duration: "2 hours", entryFee: "Free", tip: "Try the street food here — paaye and nihari spots are excellent." },
      { name: "F-7 Jinnah Super Market", category: "shopping", description: "Islamabad's most popular shopping and dining hub with a wide range of shops and cafes.", duration: "2–3 hours", entryFee: "Free", tip: "Street food around here is great in the evenings." },
      { name: "Shakarparian Park", category: "nature", description: "A large hilltop park with walking trails and a rose garden overlooking the city.", duration: "1–2 hours", entryFee: "Free", tip: "Great for a morning walk or evening stroll." },
    ],
  },
  Lahore: {
    overview: "Lahore is the cultural heart of Pakistan — a city alive with Mughal history, street food, and vibrant bazaars. Every street has a story.",
    tips: [
      "Visit the Walled City on foot to truly experience Old Lahore",
      "Evening is the best time for Food Street at Fort Road",
      "Friday is the busiest day at Badshahi Mosque — go early",
      "Bargain at Liberty Market — first prices are always high",
    ],
    places: [
      { name: "Badshahi Mosque", category: "religious", description: "One of the largest mosques in the world, built by Emperor Aurangzeb in 1673. A masterpiece of Mughal architecture.", duration: "1–2 hours", entryFee: "Free", tip: "Climb to the rooftop for a stunning view of Lahore Fort." },
      { name: "Lahore Fort", category: "landmark", description: "A UNESCO World Heritage Site with 21 notable monuments spanning 1000 years of Mughal history.", duration: "2–3 hours", entryFee: "PKR 500", tip: "Hire a guide at the entrance — the stories are fascinating." },
      { name: "Walled City of Lahore", category: "landmark", description: "The historic old city with 13 grand gates, narrow streets, and centuries of history.", duration: "3–4 hours", entryFee: "Free", tip: "Walk through Delhi Gate and Lahori Gate for the most authentic experience." },
      { name: "Food Street Fort Road", category: "food", description: "A beautifully lit outdoor dining area in front of Badshahi Mosque — best place for traditional Lahori food.", duration: "2 hours", entryFee: "Free", tip: "Must-try: Paye, Nihari, and the famous Lahori Chargha." },
      { name: "Shalimar Gardens", category: "nature", description: "A UNESCO-listed Mughal garden built by Shah Jahan in 1641 with three terraced levels and water features.", duration: "1–2 hours", entryFee: "PKR 200", tip: "Visit in the morning when fountains are running." },
      { name: "Anarkali Bazaar", category: "shopping", description: "Pakistan's oldest surviving market packed with clothes, spices, and traditional items at great prices.", duration: "2–3 hours", entryFee: "Free", tip: "Great for buying traditional Pakistani clothes at wholesale prices." },
      { name: "Lahore Museum", category: "museum", description: "The largest museum in Pakistan with Gandharan art, Mughal paintings, and Islamic artifacts.", duration: "2 hours", entryFee: "PKR 100", tip: "The Fasting Buddha sculpture here is world-famous." },
      { name: "Minar-e-Pakistan", category: "landmark", description: "The monument marking where the Pakistan Resolution was passed in 1940.", duration: "1 hour", entryFee: "PKR 20", tip: "Great photo spot in the early morning before crowds." },
    ],
  },
  Karachi: {
    overview: "Pakistan's largest city and economic capital. A massive, energetic city with stunning beaches, incredible food, and a unique coastal culture.",
    tips: [
      "Traffic is heavy — plan travel during off-peak hours",
      "Sea breeze makes evenings at the beach very pleasant",
      "Burns Road is the ultimate destination for authentic Karachi food",
      "Clifton and Defence areas are safer for tourists",
    ],
    places: [
      { name: "Clifton Beach", category: "nature", description: "Karachi's most popular beach along the Arabian Sea. Lively in evenings with food stalls and camel rides.", duration: "2 hours", entryFee: "Free", tip: "Visit at sunset — the view is stunning." },
      { name: "Mohatta Palace Museum", category: "museum", description: "A gorgeous pink sandstone palace turned museum showcasing Pakistani heritage in the Clifton area.", duration: "1–2 hours", entryFee: "PKR 100", tip: "The architecture itself is worth the visit." },
      { name: "Burns Road Food Street", category: "food", description: "The most famous food street in Pakistan known for authentic Karachi-style biryani, nihari, and halwa puri.", duration: "2 hours", entryFee: "Free", tip: "Try Student Biryani, Waheed Nihari, and Nimko shops." },
      { name: "Quaid-e-Azam Mausoleum", category: "landmark", description: "The marble mausoleum of Pakistan's founder Muhammad Ali Jinnah. A symbol of national pride.", duration: "1 hour", entryFee: "Free", tip: "The changing of the guard ceremony is worth watching." },
      { name: "Empress Market", category: "shopping", description: "A historic Victorian-era market built in 1889, known for spices, birds, and a wide variety of goods.", duration: "2 hours", entryFee: "Free", tip: "Best visited in the morning." },
      { name: "Port Grand", category: "food", description: "A waterfront food and entertainment complex along the Karachi harbour with sea views and great restaurants.", duration: "2–3 hours", entryFee: "PKR 100 entry", tip: "Evenings are best — the lights over the water are beautiful." },
      { name: "National Museum of Pakistan", category: "museum", description: "Houses artifacts from the Indus Valley Civilization, Gandharan period, and Islamic era.", duration: "2 hours", entryFee: "PKR 50", tip: "The Mohenjo-daro gallery alone is worth the trip." },
      { name: "Hawke's Bay Beach", category: "nature", description: "A quieter, cleaner beach 30 km from the city with clear water and sea turtles nesting July–January.", duration: "Half day", entryFee: "Free", tip: "Go at night in turtle season to witness nesting." },
    ],
  },
  Hunza: {
    overview: "A breathtaking mountain valley in Gilgit-Baltistan surrounded by peaks over 7000m. Hunza offers stunning scenery, ancient forts, and warm hospitality.",
    tips: [
      "Best visited April–October. Roads may close in winter",
      "Altitude can cause headaches — stay hydrated and rest on day 1",
      "Cherry blossom season (mid-April) is magical but very crowded",
      "Try Hunza water (apricot juice) and chapshuro (local bread)",
    ],
    places: [
      { name: "Baltit Fort", category: "landmark", description: "A 700-year-old fort perched above Karimabad with stunning views of Hunza Valley and Rakaposhi peak.", duration: "2 hours", entryFee: "PKR 500", tip: "Hire a local guide — the history of the Mir of Hunza is fascinating." },
      { name: "Altit Fort", category: "landmark", description: "One of the oldest forts in the region, over 900 years old, sitting above the Hunza River.", duration: "1–2 hours", entryFee: "PKR 400", tip: "Less crowded than Baltit. The old village below is worth exploring." },
      { name: "Eagle's Nest Viewpoint", category: "nature", description: "A famous hilltop viewpoint at 3000m offering a 360° panoramic view of Hunza Valley.", duration: "2–3 hours", entryFee: "Free", tip: "Stay for sunrise or sunset — the light on Rakaposhi is unforgettable." },
      { name: "Attabad Lake", category: "nature", description: "A striking turquoise lake formed by a 2010 landslide. Boat rides available on crystal-clear blue water.", duration: "2 hours", entryFee: "PKR 300 (boat)", tip: "Take the boat ride — the colour of the water is unreal up close." },
      { name: "Passu Cones", category: "nature", description: "Dramatic cathedral-like rock spires rising from the ground near Passu village — one of Pakistan's most iconic views.", duration: "Half day", entryFee: "Free", tip: "Walk the famous Passu suspension bridge nearby for an adrenaline rush." },
      { name: "Rakaposhi Viewpoint", category: "nature", description: "A popular stop offering a direct view of Rakaposhi (7788m), one of Pakistan's most beautiful peaks.", duration: "1 hour", entryFee: "Free", tip: "Clear mornings are best — clouds roll in by afternoon." },
      { name: "Karimabad Bazaar", category: "shopping", description: "A lively mountain bazaar selling gemstones, dry fruits, traditional caps, and handmade crafts.", duration: "1–2 hours", entryFee: "Free", tip: "Best place to buy authentic Hunza dry apricots and local gemstones." },
      { name: "Hussaini Suspension Bridge", category: "adventure", description: "One of the most rickety-looking suspension bridges in the world stretching over the Borit Lake area.", duration: "1 hour", entryFee: "Free", tip: "Cross it slowly and hold tight — the experience is worth it!" },
    ],
  },
  Murree: {
    overview: "A classic hill station northeast of Islamabad at 2300m. Known for pine forests, colonial architecture, cool summers, and snow in winter.",
    tips: [
      "Avoid weekends and public holidays — traffic gets very bad",
      "Mall Road closes to cars in peak season — walk or take a rickshaw",
      "It can get very cold — carry warm clothes even in summer evenings",
      "Book hotels in advance for December–January snow season",
    ],
    places: [
      { name: "Mall Road", category: "shopping", description: "The main street of Murree lined with shops, food stalls, and viewpoints. The heart of all activity.", duration: "2–3 hours", entryFee: "Free", tip: "Evenings are the best time to walk here." },
      { name: "Patriata New Murree", category: "nature", description: "A scenic area 10 km from Murree with chairlift rides and beautiful views of surrounding valleys.", duration: "Half day", entryFee: "PKR 600 (chairlift)", tip: "The chairlift gives a bird's eye view of the pine forests." },
      { name: "Pindi Point", category: "nature", description: "A hilltop viewpoint with a chairlift and stunning views of Rawalpindi city far below.", duration: "1–2 hours", entryFee: "PKR 400 (chairlift)", tip: "On clear days you can see all the way to Islamabad." },
      { name: "Kashmir Point", category: "nature", description: "A famous viewpoint offering views of the Jhelum Valley and distant Kashmir mountains.", duration: "1 hour", entryFee: "Free", tip: "Early morning is best for clear views before mist rolls in." },
      { name: "GPO Chowk Colonial Buildings", category: "landmark", description: "The historic centre of Murree with British-era buildings and charming colonial atmosphere.", duration: "1 hour", entryFee: "Free", tip: "Look up — many buildings have beautiful Victorian architectural details." },
      { name: "Ayubia National Park", category: "nature", description: "A beautiful national park 20 km from Murree with walking trails, pine forests, and diverse wildlife.", duration: "Half day", entryFee: "PKR 50", tip: "The chairlift between Ayubia and Dungagali is one of the best rides in Pakistan." },
    ],
  },
  Swat: {
    overview: "Known as the Switzerland of Pakistan, the Swat Valley is a stunning stretch of mountains, rivers, green meadows, and ancient Buddhist sites.",
    tips: [
      "Best visited May–September. Some areas inaccessible in winter",
      "Mingora is the main city — use it as your base",
      "Always carry cash — ATMs are limited beyond Mingora",
      "The road from Besham to Kalam is one of Pakistan's most scenic drives",
    ],
    places: [
      { name: "Malam Jabba Ski Resort", category: "adventure", description: "Pakistan's premier ski resort at 2800m with skiing in winter and chairlift rides year-round.", duration: "Half day", entryFee: "PKR 500 (chairlift)", tip: "Even in summer the chairlift is worth it for valley views." },
      { name: "Kalam Valley", category: "nature", description: "A breathtaking high-altitude valley at 2000m surrounded by snow-capped peaks and the Swat River.", duration: "Full day", entryFee: "Free", tip: "Stay a night in Kalam — it transforms when the day-trippers leave." },
      { name: "Mahodand Lake", category: "nature", description: "A strikingly beautiful alpine lake at 3000m surrounded by wildflowers and snowfields.", duration: "Full day", entryFee: "Free (jeep hire needed)", tip: "Hire a 4x4 jeep from Kalam — rough road but stunning lake." },
      { name: "Udegram Buddhist Ruins", category: "museum", description: "Ancient Buddhist ruins including a monastery and stupa from the Gandharan civilization, 2000 years old.", duration: "1–2 hours", entryFee: "PKR 100", tip: "Combine with a visit to Swat Museum for full historical context." },
      { name: "Swat Museum Mingora", category: "museum", description: "Houses one of Pakistan's finest collections of Gandharan Buddhist art and Indus Valley artifacts.", duration: "2 hours", entryFee: "PKR 100", tip: "The stone Buddhas here are world-class — take your time." },
      { name: "Fizagat Park", category: "nature", description: "A riverside park along the Swat River near Mingora, great for picnics by the rushing water.", duration: "2 hours", entryFee: "PKR 50", tip: "Great spot for trout fishing — vendors rent out fishing rods." },
    ],
  },
  Quetta: {
    overview: "The capital of Balochistan sits in a high valley at 1680m surrounded by rugged mountains. Known for fruit orchards, Afghan bazaars, and unique Balochi culture.",
    tips: [
      "Best visited March–May and September–November",
      "Famous for the best apples, grapes, and pomegranates in Pakistan",
      "Dress conservatively and respect local customs",
      "Try the famous Quetta sajji — slow-roasted lamb over open fire",
    ],
    places: [
      { name: "Hanna Lake", category: "nature", description: "A serene artificial lake surrounded by rocky mountains, 10 km from Quetta. Beautiful spot for boating.", duration: "2–3 hours", entryFee: "PKR 100", tip: "Visit in the morning for calm water and mountain reflections." },
      { name: "Quetta Bazaar", category: "shopping", description: "A vast market blending Pakistani and Afghan culture. Famous for dry fruits, carpets, and Balochi embroidery.", duration: "2–3 hours", entryFee: "Free", tip: "The dry fruit section is unbeatable — buy pistachios straight from the source." },
      { name: "Ziarat Valley", category: "nature", description: "A cool valley 130 km from Quetta with the world's second-largest juniper forest.", duration: "Full day", entryFee: "Free", tip: "The juniper trees are thousands of years old — a humbling experience." },
      { name: "Quaid-e-Azam Residency Ziarat", category: "landmark", description: "The wooden cottage where Pakistan's founder spent his last days in 1948. A national heritage site.", duration: "1 hour", entryFee: "PKR 50", tip: "The caretaker will personally show you each room and share history." },
      { name: "Chiltan Mountain", category: "adventure", description: "A dramatic mountain range on the edge of Quetta city, part of Hazarganji-Chiltan National Park.", duration: "Half day", entryFee: "Free", tip: "You might spot Chiltan ibex — found nowhere else in the world." },
      { name: "Balochistan Museum", category: "museum", description: "A small but fascinating museum showcasing Balochi tribal culture, pottery, and ancient history.", duration: "1 hour", entryFee: "PKR 50", tip: "The Balochi embroidery and jewellery exhibits are stunning." },
    ],
  },
  Multan: {
    overview: "One of the oldest cities in the world and Pakistan's City of Saints. Known for Sufi shrines, blue pottery, and mangoes.",
    tips: [
      "Best visited October–February — summers are extremely hot (45°C+)",
      "Visit shrines early morning or late evening to avoid the heat",
      "Multan is the best place in Pakistan to buy blue pottery",
      "The mangoes here (June–July) are considered the best in the world",
    ],
    places: [
      { name: "Shrine of Shah Rukn-e-Alam", category: "religious", description: "A magnificent 14th-century Sufi shrine with a stunning tiled dome — one of the finest examples of Tughlaq architecture.", duration: "1–2 hours", entryFee: "Free", tip: "Thursday evenings have qawwali performances — deeply moving." },
      { name: "Shrine of Bahauddin Zakariya", category: "religious", description: "One of Pakistan's most important Sufi shrines housing the tomb of the 13th-century saint.", duration: "1 hour", entryFee: "Free", tip: "Go early morning for a peaceful atmosphere." },
      { name: "Multan Fort Qila Kohna", category: "landmark", description: "The ruins of an ancient fort offering views over the old city of Multan.", duration: "1 hour", entryFee: "Free", tip: "Climb to the top for the best panoramic view of blue-domed shrines." },
      { name: "Hussain Agahi Bazaar", category: "shopping", description: "Multan's most famous bazaar and the best place in Pakistan to buy traditional blue pottery and crafts.", duration: "2 hours", entryFee: "Free", tip: "Watch the potters at work in small workshops behind the stalls." },
      { name: "Multan Arts Council", category: "museum", description: "A cultural centre showcasing Multani handicrafts, blue pottery, and traditional Seraiki arts.", duration: "1 hour", entryFee: "Free", tip: "Ask about upcoming Sufi music events — open to all." },
      { name: "Clock Tower Chowk", category: "landmark", description: "The historic centre of old Multan with the colonial-era clock tower and surrounding traditional markets.", duration: "1 hour", entryFee: "Free", tip: "Best street food in Multan nearby — try the sohan halwa." },
    ],
  },
};

export const POPULAR_CITIES = ['Islamabad', 'Lahore', 'Karachi', 'Hunza', 'Murree', 'Swat', 'Quetta', 'Multan'];

export const CATEGORY_ICONS: Record<string, string> = {
  landmark: 'flag',
  museum: 'library',
  nature: 'leaf',
  food: 'restaurant',
  shopping: 'bag',
  religious: 'moon',
  adventure: 'flash',
  default: 'location',
};
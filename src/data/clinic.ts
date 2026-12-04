// All facts come from veon/client.json (company.*, W-F006, products_services) and content/reviews.json.
// Nothing here is invented: prices are checked 2026-12-04 on the clinic's own price list.

export const phones = [
  { display: "066 857 11 19", full: "+38 (066) 857-11-19", href: "tel:+380668571119" },
  { display: "097 872 94 49", full: "+38 (097) 872-94-49", href: "tel:+380978729449" },
] as const;

export const email = { display: "viadent@ukr.net", href: "mailto:viadent@ukr.net" };
export const address = { street: "вул. Української Дивізії, 5", city: "Івано-Франківськ" };
export const mapUrl = "https://www.google.com/maps?cid=1330547437093139479";
export const socials = [
  { name: "Instagram", handle: "@viadentdentistry", href: "https://www.instagram.com/viadentdentistry/" },
  { name: "Facebook", handle: "ViaDent Dental Center", href: "https://www.facebook.com/ViaDentDentalCenter" },
] as const;

// Days: 0 = Sunday … 6 = Saturday (JS getDay). Saturday 08:00–14:00 awaits client confirmation (W-F004).
export const hours = [
  { days: [1, 2, 3, 4, 5], label: "Понеділок – п’ятниця", short: "Пн–Пт", open: "08:00", close: "20:00" },
  { days: [6], label: "Субота", short: "Сб", open: "08:00", close: "14:00" },
  { days: [0], label: "Неділя", short: "Нд", open: null, close: null },
] as const;
export const hoursLine = "Пн–Пт 08:00–20:00, Сб 08:00–14:00, Нд вихідний";

export const nav = [
  { id: "directions", label: "Напрямки" },
  { id: "sleep", label: "Уві сні" },
  { id: "implants", label: "Імплантація" },
  { id: "prices", label: "Ціни" },
  { id: "doctors", label: "Лікарі" },
  { id: "contacts", label: "Контакти" },
] as const;

export type DoctorGroup =
  | "surgeon" | "orthopedist" | "orthodontist" | "endodontist" | "therapist"
  | "kids" | "hygienist" | "anesthesiologist" | "radiologist";

export const doctorGroups: { id: DoctorGroup; label: string }[] = [
  { id: "surgeon", label: "Хірург" },
  { id: "orthopedist", label: "Ортопед" },
  { id: "orthodontist", label: "Ортодонт" },
  { id: "endodontist", label: "Ендодонт" },
  { id: "therapist", label: "Терапевт" },
  { id: "kids", label: "Дитячий стоматолог" },
  { id: "hygienist", label: "Гігієніст" },
  { id: "anesthesiologist", label: "Анестезіолог" },
  { id: "radiologist", label: "Рентгенолог" },
];

export interface Doctor { name: string; role: string; years: number; yearsWord: string; photo: string; groups: DoctorGroup[]; }

// Order, names, roles and experience exactly as on the clinic's site (W-F006).
export const doctors: Doctor[] = [
  { name: "Дичек Зіновій", role: "Засновник клініки, лікар-хірург", years: 38, yearsWord: "років стажу", photo: "dychek-zinovii-38", groups: ["surgeon"] },
  { name: "Дичек Зіновій", role: "Лікар-ендодонт, хірург-пародонтолог", years: 18, yearsWord: "років стажу", photo: "dychek-zinovii-18", groups: ["endodontist", "surgeon"] },
  { name: "Дичек Тетяна", role: "Лікар-ортодонт", years: 16, yearsWord: "років стажу", photo: "dychek-tetiana", groups: ["orthodontist"] },
  { name: "Рішко Андрій", role: "Лікар-ортопед", years: 18, yearsWord: "років стажу", photo: "rishko-andrii", groups: ["orthopedist"] },
  { name: "Григорів Тарас", role: "Лікар-ендодонт", years: 16, yearsWord: "років стажу", photo: "hryhoriv-taras", groups: ["endodontist"] },
  { name: "Ткачівський Назар", role: "Лікар-ортопед", years: 8, yearsWord: "років стажу", photo: "tkachivskyi-nazar", groups: ["orthopedist"] },
  { name: "Старченко Віктор", role: "Дитячий стоматолог", years: 21, yearsWord: "рік стажу", photo: "starchenko-viktor", groups: ["kids"] },
  { name: "Білейчук Ірина", role: "Дитячий стоматолог", years: 9, yearsWord: "років стажу", photo: "bileichuk-iryna", groups: ["kids"] },
  { name: "Мельник Юрій", role: "Лікар-терапевт", years: 10, yearsWord: "років стажу", photo: "melnyk-yurii", groups: ["therapist"] },
  { name: "Олійник Олег", role: "Лікар-терапевт", years: 3, yearsWord: "роки стажу", photo: "oliinyk-oleh", groups: ["therapist"] },
  { name: "Лебідь Юлія", role: "Лікар-терапевт", years: 16, yearsWord: "років стажу", photo: "lebid-yuliia", groups: ["therapist"] },
  { name: "Борковська Уляна", role: "Гігієніст", years: 5, yearsWord: "років стажу", photo: "borkovska-uliana", groups: ["hygienist"] },
  { name: "Гоцуляк Марія", role: "Лікар-рентгенолог", years: 6, yearsWord: "років стажу", photo: "hotsuliak-mariia", groups: ["radiologist"] },
  { name: "Крутофіст Ігор", role: "Лікар-анестезіолог", years: 21, yearsWord: "рік стажу", photo: "krutofist-ihor", groups: ["anesthesiologist"] },
];

export interface PriceRow { name: string; price: string; }
export interface PriceTab { id: string; label: string; rows: PriceRow[]; }

export const firstVisit = [
  { value: "700 ₴", label: "Консультація, 30 хв", note: "коротка, 15 хв — 500 ₴" },
  { value: "450 ₴", label: "Ортопантомограма (ОПТГ)", note: "прицільний рентген — 300 ₴" },
  { value: "1800 ₴", label: "КТ щелеп і пазух носа", note: "з описом рентгенолога — 2000 ₴" },
  { value: "1000 ₴", label: "Планування лікування, 1 год", note: "" },
];

export const priceTabs: PriceTab[] = [
  { id: "therapy", label: "Терапія і канали", rows: [
    { name: "Фотополімерна пломба (залежно від глибини карієсу)", price: "1600–2300 ₴" },
    { name: "Художня реставрація 1 зуба", price: "4000 ₴" },
    { name: "Ендодонтичне лікування: різець, ікло", price: "3400 ₴" },
    { name: "Ендодонтичне лікування: премоляр", price: "4500 ₴" },
    { name: "Ендодонтичне лікування: моляр", price: "6300 ₴" },
    { name: "Ендодонтичне лікування: зуб мудрості", price: "6800 ₴" },
  ] },
  { id: "implants", label: "Імплантація", rows: [
    { name: "Імплант BCS", price: "14 350 ₴" },
    { name: "Імплант BECES", price: "15 170 ₴" },
    { name: "Імплант Neodent, Tekka, Bego, Alfa dent", price: "24 750 ₴" },
    { name: "Імплант Straumann титановий", price: "24 750 ₴" },
    { name: "Імплант Straumann Roxolid", price: "31 000 ₴" },
    { name: "Імплант Straumann Roxolid SLActive", price: "35 550 ₴" },
  ] },
  { id: "prosthetics", label: "Протезування", rows: [
    { name: "Коронка металокерамічна", price: "8000 ₴" },
    { name: "Коронка цирконієва або безметалева кераміка", price: "15 500 ₴" },
    { name: "Керамічний вінір", price: "15 500 ₴" },
    { name: "Протез на одну щелепу без армування (стратегічна імплантація)", price: "94 300 ₴" },
    { name: "Протез на одну щелепу з армуванням (стратегічна імплантація)", price: "110 700 ₴" },
  ] },
  { id: "surgery", label: "Хірургія", rows: [
    { name: "Видалення зуба просте", price: "1500 ₴" },
    { name: "Видалення зуба складне", price: "2500 ₴" },
    { name: "Видалення зуба мудрості", price: "2000–6000 ₴" },
    { name: "Синус-ліфтинг закритий", price: "9500 ₴" },
    { name: "Синус-ліфтинг відкритий", price: "29 250–36 000 ₴" },
  ] },
  { id: "orthodontics", label: "Ортодонтія", rows: [
    { name: "Консультація ортодонта", price: "600 ₴" },
    { name: "Брекети Damon", price: "87 000–90 000 ₴" },
    { name: "Самолігатурні брекети", price: "73 100–80 000 ₴" },
    { name: "Елайнери: виготовлення", price: "4300 ₴" },
    { name: "Елайнери: кожний наступний", price: "2200 ₴" },
  ] },
  { id: "kids", label: "Дитяча", rows: [
    { name: "Консультація з психоемоційною підготовкою", price: "600 ₴" },
    { name: "Пломба на тимчасовому зубі", price: "1250–1500 ₴" },
    { name: "Видалення молочного зуба", price: "750–1150 ₴" },
  ] },
  { id: "hygiene", label: "Гігієна і ясна", rows: [
    { name: "Професійна гігієна регулярна (кожні 6 міс.)", price: "2500 ₴" },
    { name: "Професійна гігієна середньої складності", price: "2700 ₴" },
    { name: "Професійна гігієна складна", price: "3300 ₴" },
    { name: "Закритий кюретаж 1 зуба", price: "1800 ₴" },
    { name: "Закриття рецесій", price: "8400–16 000 ₴" },
    { name: "Регенеративна хірургія", price: "16 000–25 000 ₴" },
  ] },
  { id: "whitening", label: "Відбілювання", rows: [
    { name: "Відбілювання Beyond Polus, дві щелепи", price: "5200 ₴" },
    { name: "Відбілювання Beyond Polus, одна щелепа", price: "2900 ₴" },
    { name: "Відбілювання Beyond Polus, один зуб", price: "1000 ₴" },
  ] },
];

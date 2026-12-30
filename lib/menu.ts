export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];
export type LocalizedText = Readonly<Record<Locale, string>>;
export type CategoryId = "coffee" | "hot" | "tea" | "cold";

export type Blend = "30/70" | "50/50";
export type Price = Readonly<{ kind: "fixed"; value: number }> | Readonly<{ kind: "blend"; values: Readonly<Record<Blend, number>> }>;

export type Drink = Readonly<{
  id: string;
  name: LocalizedText;
  price: Price | null;
}>;

export type Category = Readonly<{
  id: CategoryId;
  name: LocalizedText;
  items: readonly Drink[];
}>;

const RIAL_PER_PRINTED_UNIT = 10_000;

function drink(id: string, fa: string, en: string, firstPrice?: number, secondPrice?: number): Drink {
  const price: Price | null = firstPrice === undefined ? null
    : secondPrice === undefined ? { kind: "fixed", value: firstPrice * RIAL_PER_PRINTED_UNIT }
    : { kind: "blend", values: { "30/70": firstPrice * RIAL_PER_PRINTED_UNIT, "50/50": secondPrice * RIAL_PER_PRINTED_UNIT } };
  return { id, name: { fa, en }, price };
}

export function priceFor(drink: Drink, blend: Blend): number | null {
  if (!drink.price) return null;
  return drink.price.kind === "fixed" ? drink.price.value : drink.price.values[blend];
}

export function formatPrice(price: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US").format(price);
}

export const categories: readonly Category[] = [
  {
    id: "coffee", name: { fa: "قهوه", en: "Coffee" },
    items: [
      drink("espresso", "اسپرسو", "Espresso", 120, 130),
      drink("americano", "آمریکانو", "Americano", 130, 140),
      drink("short-black", "شورت بلک", "Short Black", 130, 140),
      drink("cortado", "کورتادو", "Cortado", 155, 165),
      drink("caramel-macchiato", "کارامل ماکیاتو", "Caramel Macchiato", 185, 195),
      drink("romano", "رومانو", "Romano", 120, 130),
      drink("latte", "لاته", "Latte", 185, 195),
      drink("cappuccino", "کاپوچینو", "Cappuccino", 160, 170),
      drink("mocha", "موکا", "Mocha", 185, 195),
      drink("shakerato", "شیکراتو", "Shakerato", 170, 180),
      drink("brewed-coffee", "قهوه دمی", "Brewed Coffee"),
      drink("cold-brew", "کلدبرو", "Cold Brew"),
    ],
  },
  {
    id: "hot", name: { fa: "نوشیدنی گرم", en: "Hot Drinks" },
    items: [
      drink("hot-chocolate", "هات چاکلت", "Hot Chocolate", 190),
      drink("white-chocolate", "وایت چاکلت", "White Chocolate", 175),
      drink("pink-chocolate", "پینک چاکلت", "Pink Chocolate", 175),
      drink("karak", "چای کرک", "Karak Tea", 175),
      drink("masala", "چای ماسالا", "Masala Chai", 175),
      drink("milk-tea", "شیر چای", "Milk Tea", 130),
      drink("milk-nescafe", "شیر نسکافه", "Milk Nescafé", 170),
      drink("chocolate-milk", "شیر کاکائو", "Chocolate Milk", 190),
    ],
  },
  {
    id: "tea", name: { fa: "چای و دمنوش", en: "Tea & Infusions" },
    items: [
      drink("black-tea", "چای ساده", "Black Tea", 70),
      drink("saffron-tea", "چای زعفران", "Saffron Tea", 150),
      drink("ginger-tea", "چای زنجبیل", "Ginger Tea", 100),
      drink("fruit-tea", "چای میوه‌ای", "Fruit Tea", 120),
      drink("cardamom-tea", "چای هل", "Cardamom Tea", 100),
      drink("cinnamon-tea", "چای دارچین", "Cinnamon Tea", 100),
      drink("hibiscus-tea", "چای ترش", "Hibiscus Tea", 100),
      drink("green-tea", "چای سبز", "Green Tea", 120),
      drink("relaxation-tea", "دمنوش آرامش", "Relaxation Herbal Tea", 120),
      drink("chamomile-tea", "دمنوش بابونه", "Chamomile Tea", 100),
    ],
  },
  {
    id: "cold", name: { fa: "نوشیدنی سرد", en: "Cold Drinks" },
    items: [
      drink("lemonade", "لیموناد", "Lemonade"),
      drink("mojito", "موهیتو", "Mojito"),
      drink("blue-mojito", "بلوموهیتو", "Blue Mojito"),
      drink("berry-mojito", "موهیتو بری", "Berry Mojito"),
    ],
  },
];

export const copy = {
  fa: {
    title: "منوی هور",
    description: "منوی قهوه، نوشیدنی‌های گرم و سرد، چای و دمنوش کافه هور",
    search: "جستجوی نوشیدنی...",
    clear: "پاک کردن جستجو",
    all: "همه",
    blend: "ترکیب قهوه",
    blendDescription: "عربیکا / روبوستا",
    currency: "ریال",
    ask: "از باریستا بپرسید",
    categories: "دسته‌بندی منو",
    empty: "نوشیدنی مورد نظر یافت نشد.",
    footer: "به هور خوش آمدید.",
  },
  en: {
    title: "Hoor Coffee Menu",
    description: "Browse Hoor Coffee’s coffee, hot and cold drinks, tea and herbal infusions.",
    search: "Search drinks...",
    clear: "Clear search",
    all: "All",
    blend: "Coffee blend",
    blendDescription: "Arabica / Robusta",
    currency: "IRR",
    ask: "Ask the barista",
    categories: "Menu categories",
    empty: "No matching drinks found.",
    footer: "Welcome to Hoor Coffee.",
  },
} as const;

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

function normalize(value: string): string {
  return value.toLocaleLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[\s\u200c-]/g, "");
}

export function filterMenu(categoryId: CategoryId | "all", query: string): readonly Category[] {
  const term = normalize(query);
  return categories.flatMap((category) => {
    if (!term && categoryId !== "all" && category.id !== categoryId) return [];
    const items = category.items.filter(({name}) =>
      !term || locales.some((locale) => normalize(name[locale]).includes(term)));
    return items.length ? [{ ...category, items }] : [];
  });
}

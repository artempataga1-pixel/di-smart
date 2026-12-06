import Link from "next/link";
import type { Metadata } from "next";
import { flagshipCampaigns } from "@/constants/content/flagships";
import { CATALOG_GROUPS } from "@/constants/content/catalog-groups";
import { FlagshipStories } from "@/components/storefront/FlagshipStories";
import { getHeroMedia, getStorefront } from "@/lib/storefront";
import { HeroVideo } from "@/components/storefront/HeroVideo";
import { PromoTile } from "@/components/storefront/PromoTile";
import { HomeCategoryAnchor } from "@/components/home/HomeCategoryAnchor";
import { InstagramReviews } from "@/components/reviews/InstagramReviews";
import styles from "@/components/storefront/storefront.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const CATEGORY_TAGLINES: Record<string, string> = {
  iphone: "Компактный iPhone или Pro Max. Выберите свой размер.",
  ipad: "Планшет, который берёт на себя рисунок, монтаж и заметки.",
  macbook: "Ноутбуки для работы, учёбы и творчества.",
  watch: "Считает шаги, следит за пульсом, напоминает выпить воды.",
  airpods: "Музыка и звонки. Тишина, когда она нужна.",
  "apple-devices": "Vision Pro, HomePod и Apple TV — всё в одном разделе.",
  "samsung-smartphones": "От базовых Galaxy до Ultra с S Pen.",
  "samsung-tablets": "DeX превращает экран в рабочий стол за одно касание.",
  "samsung-audio": "Звук Samsung для тех, кто уже выбрал Galaxy.",
  laptops: "Тонкий корпус, полный рабочий день без розетки.",
  chargers: "Зарядки для дома, офиса и дороги.",
  cables: "Кабели для зарядки и передачи данных.",
  cases: "Защита корпуса на каждый день.",
  stylus: "Для тех, кто рисует и делает заметки, а не просто листает.",
};

export default async function HomePage() {
  const [allCategories, media] = await Promise.all([getStorefront(), getHeroMedia()]);
  // Главная показывает только разделы, которые есть в каталоге и меню:
  // иначе покупатель видит, например, Xiaomi, а в каталоге его не находит.
  const catalogSlugs = new Set(CATALOG_GROUPS.flatMap(group => group.categories.map(category => category.slug)));
  const categories = allCategories.filter(category => catalogSlugs.has(category.slug));
  const products = categories.flatMap(category => category.products);
  const flagships = flagshipCampaigns.filter(campaign => !campaign.slug.startsWith("xiaomi-")).map(campaign => {
    const product = products.find(item => item.slug === campaign.slug);
    return product ?? { id: campaign.slug, slug: campaign.slug, name: campaign.name, subtitle: campaign.subtitle, image: null };
  });
  return <>
    <HeroVideo {...media} />
    <section id="categories" className={styles.section} aria-labelledby="devices">
      <HomeCategoryAnchor />
      <div className={`${styles.heading} ${styles.headingCentered}`}><h2 id="devices">Категории</h2><p>Для работы, творчества и для себя</p></div>
      <div className={styles.grid}>{categories.map(category => <PromoTile key={category.slug} category title={category.name} subtitle={CATEGORY_TAGLINES[category.slug] ?? "Все модели категории — с ценами и наличием."} image={category.image ?? category.products.find(product => product.image)?.image ?? null} href={`/catalog/${category.slug}`} />)}</div>
    </section>
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14"><InstagramReviews /></div>
    <section className={styles.catalogCta}><h2>Весь каталог</h2><p>Все устройства, конфигурации и актуальные цены в одном месте.</p><Link className={styles.primary} href="/catalog">Смотреть все устройства</Link></section>
    {flagships.length > 0 && <section id="flagships" className={styles.section} aria-labelledby="flagships-heading">
      <div className={`${styles.heading} ${styles.headingCentered}`}><h2 id="flagships-heading">Флагманы</h2><p>Познакомьтесь поближе.</p></div>
      <FlagshipStories products={flagships} />
    </section>}
  </>;
}

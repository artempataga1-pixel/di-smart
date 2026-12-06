import type { Metadata } from "next";
import Link from "next/link";
import { SITE, STORE_TERMS } from "@/constants/content/site";

export const metadata: Metadata = {
  title: `Доставка и гарантия — ${SITE.name}`,
  description: "Доставка техники Di-SMART по Минску в день заказа и по Беларуси на следующий день, оплата наличными или картой, гарантия 12 месяцев.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  const mapQuery = encodeURIComponent(STORE_TERMS.serviceCenterAddress);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-semibold md:text-4xl">
        Доставка и гарантия
      </h1>

      <div className="mt-8 space-y-8 leading-relaxed text-[var(--color-text)]">
        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold">
            1. Доставка
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
            <li>по Минску в пределах МКАД — бесплатно, в день заказа;</li>
            <li>по Беларуси — 20 BYN, на следующий день, до двери.</li>
          </ul>
          <p className="mt-2 text-[var(--color-muted)]">
            {STORE_TERMS.deliveryTimeNote} Самовывоза нет — привозим заказ сами.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold">
            2. Как оформить и оплатить
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            Оставьте заявку через корзину или напишите нам. {STORE_TERMS.callback} ({SITE.managerHours}),
            подтвердим наличие и договоримся о доставке. Оплата на сайте не нужна —
            вы платите наличными или картой при получении.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold">
            3. Гарантия
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            На всю технику действует гарантия {STORE_TERMS.warrantyMonths} месяцев. Гарантийное
            обслуживание — в сервисном центре {STORE_TERMS.serviceCenterName}:
          </p>
          <p className="mt-2 text-[var(--color-muted)]">{STORE_TERMS.serviceCenterAddress}</p>

          <div className="mt-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)]">
            <iframe
              src={`https://yandex.ru/map-widget/v1/?text=${mapQuery}&z=16`}
              title={`Сервисный центр ${STORE_TERMS.serviceCenterName} на карте`}
              width="100%"
              height="360"
              loading="lazy"
              className="block"
              style={{ border: 0 }}
            />
          </div>
          <a
            href={`https://yandex.ru/maps/?text=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline underline-offset-2"
          >Открыть карту в отдельной вкладке</a>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            По этому адресу находится сервисный центр, а не магазин: забрать заказ там нельзя.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold">
            4. Возврат и обмен
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            Обмен и возврат — по законодательству Республики Беларусь. По вопросам
            звоните <a href={SITE.phoneHref} className="underline underline-offset-2">{SITE.phone}</a> или
            напишите нам. Подробнее — в{" "}
            <Link href="/offer" className="underline underline-offset-2">условиях оформления заказа</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}

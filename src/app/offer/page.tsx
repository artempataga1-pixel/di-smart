import type { Metadata } from "next";
import Link from "next/link";
import { SELLER, SITE, STORE_TERMS } from "@/constants/content/site";
import { LEGAL_DOCUMENT_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: `Условия оформления заказа — ${SITE.name}` };

export default function OfferPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="text-3xl font-semibold md:text-4xl">Условия оформления заказа</h1>
      <p className="mt-2 text-sm text-[var(--color-muted)]">Редакция {LEGAL_DOCUMENT_VERSION}</p>
      <div className="mt-8 space-y-8 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">1. Продавец</h2>
          <p className="mt-2">
            Интернет-магазин {SITE.fullName}. Продавец — {SELLER.name}, УНП {SELLER.unp}.
            {" "}{SELLER.registration}. Телефон: <a href={SITE.phoneHref} className="underline underline-offset-2">{SITE.phone}</a>.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">2. Как оформляется заказ</h2>
          <p className="mt-2">
            Покупатель выбирает товар и конфигурацию, указывает имя и телефон, при желании добавляет комментарий и
            подтверждает ознакомление с этими условиями и <Link href="/privacy" className="underline underline-offset-2">политикой обработки персональных данных</Link>.
            Отправленная заявка не списывает деньги и не является оплатой.
          </p>
          <p className="mt-2">
            {STORE_TERMS.callback} ({SITE.managerHours}; заявки, оставленные ночью, — утром). Менеджер подтверждает
            наличие, цену и условия доставки. Заказ считается согласованным после такого подтверждения.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">3. Цена, оплата и доставка</h2>
          <p className="mt-2">
            Цены указаны в белорусских рублях. {STORE_TERMS.payment}.
            {" "}{STORE_TERMS.deliveryMinsk}. {STORE_TERMS.deliveryBelarus}. {STORE_TERMS.deliveryTimeNote}
            {" "}Самовывоза нет. Подробнее — на странице <Link href="/delivery" className="underline underline-offset-2">«Доставка и гарантия»</Link>.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">4. Гарантия, обмен и возврат</h2>
          <p className="mt-2">
            {STORE_TERMS.warranty}. Гарантийное обслуживание — в сервисном центре {STORE_TERMS.serviceCenterName}:
            {" "}{STORE_TERMS.serviceCenterAddress}. Обмен и возврат товара, а также права покупателя при обнаружении
            недостатков — по законодательству Республики Беларусь.
          </p>
        </section>
      </div>
    </main>
  );
}

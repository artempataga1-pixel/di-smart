import type { Metadata } from "next";
import Link from "next/link";
import { SELLER, SITE } from "@/constants/content/site";
import { LEGAL_DOCUMENT_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: `Политика обработки персональных данных — ${SITE.name}` };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="text-[clamp(1.625rem,8vw,2.25rem)] font-semibold">Политика обработки персональных данных</h1>
      <p className="mt-2 text-sm text-[var(--color-muted)]">Редакция {LEGAL_DOCUMENT_VERSION}</p>
      <div className="mt-8 space-y-8 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">1. Оператор</h2>
          <p className="mt-2">Этот документ описывает обработку персональных данных на сайте {SITE.fullName}. Оператор — {SELLER.name}, УНП {SELLER.unp}. {SELLER.registration}. Телефон для обращений: <a href={SITE.phoneHref} className="underline underline-offset-2">{SITE.phone}</a>.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">2. Какие данные и зачем обрабатываются</h2>
          <p className="mt-2">Для рассмотрения заявки на покупку нужны имя, номер телефона, состав корзины и выбранные варианты товаров. Комментарий покупатель оставляет по желанию. Эти сведения нужны, чтобы связаться с покупателем, проверить наличие, согласовать заказ, оплату и доставку. Основание для такой обработки — заключаемый с покупателем договор (статья 6 Закона Республики Беларусь от 7 мая 2021 г. № 99-З «О защите персональных данных»). Отдельное согласие на эту необходимую обработку не запрашивается.</p>
          <p className="mt-2">Для безопасности и технической работы сайта могут обрабатываться IP-адрес, время и параметры запроса. Корзина и выбор аналитики сохраняются в локальном хранилище браузера. Данные для рекламных рассылок в форме заявки не собираются; согласие на маркетинг не включено в подтверждение заказа.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">3. Аналитика и хранение в браузере</h2>
          <p className="mt-2">При отдельном добровольном разрешении может загружаться Яндекс.Метрика для анализа посещений и работы сайта. Она может получать сведения о посещении и устанавливать собственные cookies. До выбора «Разрешить аналитику» её скрипт не загружается. Отказ не ограничивает просмотр каталога и оформление заявки. Встроенная Яндекс Карта на странице доставки загружается независимо от выбора аналитики. Подробности — в <Link href="/cookies" className="underline underline-offset-2">политике cookies</Link>; изменить выбор Метрики можно через «Настройки аналитики» внизу сайта.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">4. Получатели и трансграничная передача</h2>
          <p className="mt-2">Сайт размещён на платформе Vercel, база заказов — в Neon. Сведения заявки направляются продавцу через Telegram и электронную почту. Яндекс.Метрика получает данные посещения только при отдельном разрешении. Серверы этих сервисов могут находиться за пределами Республики Беларусь.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">5. Сроки хранения</h2>
          <p className="mt-2">Данные заявок хранятся не дольше, чем это необходимо для исполнения заказа, гарантийного обслуживания и требований законодательства, после чего удаляются.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">6. Права пользователя</h2>
          <p className="mt-2">Пользователь вправе получить информацию об обработке своих данных и их передаче третьим лицам, требовать изменения, прекращения обработки или удаления данных в установленных законом случаях, отозвать согласие на необязательную аналитику и подать жалобу в Национальный центр защиты персональных данных. Для реализации прав обратитесь по телефону <a href={SITE.phoneHref} className="underline underline-offset-2">{SITE.phone}</a>.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">7. Изменения</h2>
          <p className="mt-2">При изменении целей, состава данных, получателей или сроков хранения документ будет обновлён. Редакция, на которую ссылается форма заявки, фиксируется при её отправке.</p>
        </section>
      </div>
    </main>
  );
}

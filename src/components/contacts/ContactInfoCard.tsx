import { Phone, Clock, Building2, Truck } from "lucide-react";
import { SELLER, SITE, STORE_TERMS } from "@/constants/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function ContactInfoCard() {
  return (
    <div className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
      <div className="flex items-start gap-3">
        <Clock className="mt-0.5 size-5 shrink-0 text-[var(--color-accent-ink)]" />
        <div>
          <p className="font-medium text-[var(--color-text)]">Часы работы</p>
          <p className="text-[var(--color-muted)]">{SITE.hours}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Phone className="mt-0.5 size-5 shrink-0 text-[var(--color-accent-ink)]" />
        <div>
          <p className="font-medium text-[var(--color-text)]">Телефон</p>
          <a href={SITE.phoneHref} className="text-[var(--color-accent-ink)] hover:underline">
            {SITE.phone}
          </a>
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium text-[var(--color-text)]">Напишите нам</p>
        <SocialLinks />
      </div>

      <div className="flex items-start gap-3 border-t border-[var(--color-line)] pt-5">
        <Truck className="mt-0.5 size-5 shrink-0 text-[var(--color-accent-ink)]" />
        <div className="text-[var(--color-muted)]">
          <p className="font-medium text-[var(--color-text)]">Доставка и оплата</p>
          <p>{STORE_TERMS.deliveryMinsk}.</p>
          <p>{STORE_TERMS.deliveryBelarus}.</p>
          <p>{STORE_TERMS.payment}. {STORE_TERMS.warranty}.</p>
          <p className="mt-1 text-sm">Самовывоза нет — привозим заказ сами.</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Building2 className="mt-0.5 size-5 shrink-0 text-[var(--color-accent-ink)]" />
        <div className="text-sm text-[var(--color-muted)]">
          <p className="text-base font-medium text-[var(--color-text)]">Продавец</p>
          <p>{SELLER.name}, УНП {SELLER.unp}</p>
          <p>{SELLER.registration}</p>
        </div>
      </div>
    </div>
  );
}

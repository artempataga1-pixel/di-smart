import { ArrowUpRight, Star } from "lucide-react";
import { SITE } from "@/constants/content/site";
import { InstagramIcon } from "@/components/ui/SocialIcons";

/** Папки историй «Отзывы» в Instagram магазина (@dismart.by).
 * Отзывы — живые истории покупателей; сайт ведёт к ним, а не копирует. */
const REVIEW_HIGHLIGHTS = [
  "17845435106879729",
  "18255393493109625",
  "17897113666604279",
  "17884776397499730",
  "18280337041306111",
];

export function InstagramReviews({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="reviews-title"
      className={`rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] ${compact ? "p-5" : "p-6 md:p-10"}`}
    >
      <div className="flex items-center gap-2 text-[var(--color-accent-ink)]">
        <Star className="size-4 fill-current" aria-hidden="true" />
        <p className="text-sm font-medium">С 2009 года · больше 40 тысяч подписчиков</p>
      </div>
      <h2 id="reviews-title" className={`mt-2 font-semibold tracking-tight text-[var(--color-text)] ${compact ? "text-lg" : "text-2xl md:text-3xl"}`}>
        Отзывы покупателей
      </h2>
      <p className="mt-2 max-w-2xl text-[var(--color-muted)]">
        Покупатели присылают нам фото и сообщения после покупки — мы собираем их в историях Instagram{" "}
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">@{SITE.instagramLabel}</a>.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {REVIEW_HIGHLIGHTS.map((id, index) => (
          <a
            key={id}
            href={`https://www.instagram.com/stories/highlights/${id}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="soft-btn inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
          >
            <InstagramIcon className="size-4 shrink-0 text-[#E400A4]" />
            Отзывы {index + 1}
            <ArrowUpRight className="size-4 text-[var(--color-muted)]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

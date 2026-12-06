import nodemailer from "nodemailer";
import { isTelegramConfigured, type TelegramDeliveryLogEntry } from "@/lib/telegram";

/** Заявки на почту через обычный SMTP-ящик (Gmail, Яндекс, Mail.ru):
 * свой домен не нужен. Настройка — переменными окружения:
 *   SMTP_HOST, SMTP_PORT (по умолчанию 465), SMTP_USER, SMTP_PASS,
 *   ORDER_EMAIL_TO — кому отправлять, через запятую,
 *   ORDER_EMAIL_FROM — от кого (по умолчанию SMTP_USER). */
function parseEmailConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 465);
  const to = (process.env.ORDER_EMAIL_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.ORDER_EMAIL_FROM?.trim() || user;
  return { host, user, pass, port, to, from };
}

export function isOrderEmailConfigured(): boolean {
  const { host, user, pass, to } = parseEmailConfig();
  return Boolean(host && user && pass && to.length > 0);
}

/** Подключён ли хоть один канал уведомлений о заявках: Telegram или почта. */
export function isOrderNotificationConfigured(): boolean {
  return isTelegramConfigured() || isOrderEmailConfigured();
}

/** Текст письма — то же сообщение, что уходит в Telegram, без HTML-разметки. */
export function orderMessageToPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** Отправляет письмо всем адресатам. Ошибки не бросает: результат — записи
 * в том же формате, что и у Telegram, чтобы лог доставки был один. */
export async function sendOrderEmail(subject: string, text: string): Promise<TelegramDeliveryLogEntry[]> {
  const { host, user, pass, port, to, from } = parseEmailConfig();
  if (!host || !user || !pass || to.length === 0) return [];

  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({ from: `Di-SMART <${from}>`, to: to.join(", "), subject, text });
    return to.map((address) => ({ chatId: `email:${address}`, delivered: true }));
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[order] email delivery failed", message);
    return to.map((address) => ({ chatId: `email:${address}`, delivered: false, errorMessage: message }));
  }
}

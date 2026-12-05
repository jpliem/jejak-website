// Direct WhatsApp chat, for bulk orders and questions. The /pesan builder sends its own typed-out order instead.
import { WA_NUMBER } from "@/app/pesan/order";

export const chatLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

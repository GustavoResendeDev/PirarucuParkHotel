import { HOTEL, type Acomodacao } from "./data";

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** Menor diária possível (para "a partir de"). */
export function aPartirDe(ac: Acomodacao) {
  return ac.tarifa.tipo === "por-ocupacao" ? Math.min(...Object.values(ac.tarifa.valores)) : ac.tarifa.casal;
}

/** Link de conversa no WhatsApp com a mensagem já escrita. Por padrão, o número do hotel. */
export const waLink = (texto: string, numero: string = HOTEL.whatsapp) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

/** Mensagem para consultar disponibilidade de uma acomodação. */
export const mensagemAcomodacao = (nome: string) =>
  `Olá! Vi o ${nome} no site do ${HOTEL.nome} e gostaria de consultar a disponibilidade.`;

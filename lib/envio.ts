/**
 * Entrega do orçamento ao hotel pelo WhatsApp. O site é estático, então quem envia
 * é o próprio cliente: no celular, a tela de compartilhar do aparelho leva a imagem
 * do comprovante com o resumo; onde ela não aceita arquivos, abre a conversa do hotel
 * com o resumo escrito e o comprovante é baixado para o cliente anexar.
 */
import { ACOMODACOES, HOTEL } from "./data";
import { brl, calcular, fmtData, hospedesTexto, waLink, type Pedido } from "./reserva";

export function resumoTexto(p: Pedido) {
  const { linhas, total, sinal, noites } = calcular(p);
  const ac = ACOMODACOES.find((a) => a.slug === p.acomodacao);
  return [
    `Olá! Fiz um orçamento no site do ${HOTEL.nome}.`,
    "",
    `Solicitação: ${p.codigo}`,
    `Nome: ${p.nome}`,
    `WhatsApp: ${p.telefone}`,
    `Entrada: ${fmtData(p.entrada)} | Saída: ${fmtData(p.saida)} | ${noites} diária(s)`,
    `Hóspedes: ${hospedesTexto(p.adultos, p.idades)}`,
    `Quarto: ${ac?.nome ?? "-"}`,
    ...linhas.map((l) => `• ${l.rotulo} = ${brl(l.valor)}`),
    `Total estimado: ${brl(total)} | Sinal ${HOTEL.sinalPercentual}%: ${brl(sinal)}`,
    p.obs ? `Observações: ${p.obs}` : "",
  ]
    .filter((l, i) => l || i === 1)
    .join("\n");
}

export const linkWhatsApp = (p: Pedido) => waLink(resumoTexto(p));

/** A tela de compartilhar do aparelho aceita mandar a imagem do comprovante? (celulares, em geral) */
export function compartilhaArquivo(png: Blob) {
  if (typeof navigator === "undefined" || !navigator.canShare) return false;
  return navigator.canShare({ files: [new File([png], "orcamento.png", { type: "image/png" })] });
}

/**
 * Abre a tela de compartilhar com a imagem e o resumo. Precisa ser chamada direto
 * no toque do botão, sem esperas antes, ou o navegador recusa.
 * Retorna "cancelado" se o cliente fechou a tela sem enviar.
 */
export async function compartilharComprovante(p: Pedido, png: Blob): Promise<"ok" | "cancelado" | "erro"> {
  try {
    await navigator.share({
      files: [new File([png], `orcamento-${p.codigo}.png`, { type: "image/png" })],
      text: resumoTexto(p),
    });
    return "ok";
  } catch (e) {
    return (e as Error)?.name === "AbortError" ? "cancelado" : "erro";
  }
}

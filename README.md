# Pirarucu Park Hotel — site

Site público do Pirarucu Park Hotel (Itapuranga, GO): painel de apresentação do hotel, com acomodações e valores, café da manhã, pesqueiro, restaurante, projetos futuros e contato. Não há reserva online: o atendimento é personalizado, pelo WhatsApp do hotel (decisão da reunião de dezembro/2026).

Segue a proposta do documento *Projeto de Sistema Web Hoteleiro e Pesqueiro*: Next.js + React + TypeScript + Tailwind CSS + Motion. Esta é a parte `web` do monorepo previsto; a API (NestJS + PostgreSQL) entra numa próxima etapa.

## Rodar no computador

Requer Node.js 20 ou mais novo.

```bash
npm install
cp .env.example .env.local   # opcional: troca o WhatsApp do hotel
npm run dev                  # abre em http://localhost:3000
```

Versão de produção: `npm run build` gera o site estático em `out/`. Todo push na `main` publica no GitHub Pages (`.github/workflows/pages.yml`).

Cloudflare: `npm run deploy:cf` gera o site e publica em https://pirarucu-park-hotel.fazenda-site.workers.dev (configuração em `wrangler.jsonc`; exige `npx wrangler login` uma vez). É um site estático: não use o OpenNext que o wrangler oferece sozinho.

## Páginas

| Rota | O que tem |
| --- | --- |
| `/` | Hero, diferenciais, história do seu Tião, acomodações com preços, café da manhã artesanal, vídeo de drone, experiências, restaurante (cardápio e contato próprios), day use, projetos futuros, galeria, como chegar e painel de informações (estrutura, regras, dúvidas e formulário de contato que abre o WhatsApp) |
| `/acomodacoes` e `/acomodacoes/[slug]` | As três acomodações com fotos reais, tabela de diárias e botão "Consultar disponibilidade" no WhatsApp |
| `/pesca` | Recanto do Pirarucu (serviço terceirizado): como funciona, estrutura, cabanas e regras, sem preços; contato direto com o pesqueiro |
| `/projetos` | Projetos futuros: reforma do restaurante e praia privativa |

## Pendências do hotel

- Termos e condições oficiais (hoje o site usa `REGRAS` em `lib/data.ts`).
- Imagens do projeto da praia privativa: `public/fotos/projeto-praia.webp` (as do restaurante já estão no site; vídeos, se vierem, entram na página `/projetos`).
- WhatsApp do pesqueiro (`NEXT_PUBLIC_WHATSAPP_PESQUEIRO`) e do restaurante (`NEXT_PUBLIC_WHATSAPP_RESTAURANTE`). Sem eles, a pesca aponta para o Instagram e o restaurante mostra só o cardápio.

## Identidade visual

Cores, logo e tipografia seguem o manual da marca: verde `#364339`, creme `#d6cdac`, sálvia `#70826a` e dourado `#c8b28a`. Os tokens ficam em `app/globals.css`; o logo oficial em `public/marca/`. Títulos usam o estilo do manual (caixa alta fina com o "X" traçado sobre uma letra), em `components/TituloMarca.tsx`.

## Animações e desempenho

- `components/ShaderFoto.tsx`: shader WebGL leve (sem bibliotecas 3D) aplicado às fotos do hero e da chamada final. Pausa fora da tela, usa resolução menor no celular e volta para a foto estática quando não há WebGL, com economia de dados ou com "reduzir movimento" ligado.
- `components/VideoDrone.tsx`: seção "Visto do alto" na home com as imagens de drone em loop, sem som (`public/video/drone-loop.mp4`, 27 s, 1,6 MB), que só toca quando aparece na tela. O botão abre o vídeo completo com som (`public/video/tour-completo.mp4`, 1 min, 4,8 MB), carregado só no clique. Com "reduzir movimento" ou economia de dados fica só a capa.
- `components/GaleriaRolo.tsx` (fotos em `lib/galeria.ts`): galeria em rolo de filme, adaptada do modelo "Shutter Roll" (licença MIT). Fotos reveladas caem numa mesa verde e seguem o ponteiro; a rolagem mergulha numa delas até a tela cheia e passa por seis ambientes com legenda; no fim, o rolo completo com todas as fotos, filtro por ambiente e ampliação.
- Parallax pela rolagem nas fotos dos cartões e no texto do hero (`Parallax` em `components/Motion.tsx`).

## Dados oficiais

Preços em `lib/data.ts` (tabela do hotel, nov/2026). Regras e capacidades do questionário respondido pela gerente em 24/11/2026:

- Executivo (18 quartos): individual R$ 220, duplo R$ 330, triplo R$ 430, e 4ª pessoa com cama extra de R$ 100.
- Deluxe Flat (3) e Deluxe Flat com Banheira (3): até 4 pessoas, R$ 420 + R$ 120 e R$ 500 + R$ 150 por pessoa adicional.
- Crianças até 7 anos não pagam (o orçamento pede a idade de cada criança).
- Sinal de 50% garante a reserva. Mínimo de 2 diárias em feriados (lista em `FERIADOS`).
- Pesca: R$ 50 por pessoa/diária, 24 horas, pesque e solte, só para hóspedes. Day use nas piscinas: R$ 30 por pessoa.
- WhatsApp oficial: (62) 99622-6450. Também pode vir de `NEXT_PUBLIC_WHATSAPP`.

Ainda a confirmar na visita de 05/12/2026: se a cama extra é por diária, se crianças grátis contam na capacidade do quarto, feriados locais e datas de alta temporada, e o prazo para pagar o sinal.

## Próximos passos

1. Validar os pontos acima na visita de 05/12/2026.
2. API NestJS para gravar as solicitações (estado `PENDING`) e checar disponibilidade real.
3. Painel administrativo, analytics (GA4/PostHog) e pagamento.

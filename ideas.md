# Direção de Design — Lanchonete

## Três abordagens exploradas

| Tema | Introdução breve | Probabilidade |
| --- | --- | --- |
| Brasa Editorial | Um visual de revista gastronômica com contrastes profundos, imagens sensoriais e tipografia de impacto. Feito para transformar apetite em ação. | 0.04 |
| Oficina Noturna | Uma linguagem urbana inspirada em fachadas de bairro, letreiros pintados e materiais industriais. Direta, calorosa e com personalidade. | 0.07 |
| Casa do Fogo | Uma estética artesanal contemporânea, com creme, carvão e vermelho-terra em equilíbrio. O foco é acolhimento, qualidade e ritual de preparo. | 0.02 |

## Abordagem escolhida: Brasa Editorial

### Movimento de design

Editorial gastronômico contemporâneo com influência de **braserias urbanas** e fotografia de alimento em baixo contraste. A página deve criar a sensação de uma marca que domina o seu ofício, não de um catálogo genérico.

### Princípios centrais

1. **Apetite antes da explicação:** imagens, escala tipográfica e contraste conduzem o olhar primeiro ao desejo e só depois aos detalhes.
2. **Energia urbana controlada:** fundos azul-chumbo e superfícies de papel creme recebem o vermelho-terra como um sinal de ação, sem neon ou ruído visual.
3. **Assimetria deliberada:** grandes blocos de conteúdo, numeração editorial e imagens com recortes verticais evitam uma composição excessivamente centralizada.
4. **Conversão sempre disponível:** WhatsApp é o canal de pedido recorrente, presente no cabeçalho, nos produtos, na chamada final e no atalho flutuante.

### Filosofia de cor

O **azul-chumbo quase preto** sustenta o clima de noite, calor e cidade. O **creme tostado** traz respiro e remete a menu de papel e pão recém-preparado. O **vermelho brasa** concentra urgência, ação e assinatura, aplicado em CTAs, detalhes editoriais e ícones em vez de dominar toda a tela.

### Paradigma de layout

Uma sequência de painéis editoriais com deslocamentos laterais: hero de duas colunas assimétricas, faixa de diferenciais como “tiras de impressão”, cardápio em trilho horizontal filtrável e seções alternadas de fundo escuro/creme. O conteúdo não depende de uma grade central única; ele se organiza por ritmos de recuo, vazios e cortes de imagem.

### Elementos de assinatura

1. **Linha-brasa:** filetes vermelhos, curtos e horizontais, que antecedem categorias e títulos.
2. **Selos circulares:** pequenos círculos com texto em volta para reforçar preparo e desejo, utilizados no hero e no produto da casa.
3. **Numeração de cozinha:** índices “01–04” grandes e discretos, aplicados no processo de pedido e em pequenos detalhes de navegação.

### Filosofia de interação

As interações devem ser físicas e rápidas: botões comprimem sutilmente ao toque, cards elevam com o foco na fotografia e filtros alteram o cardápio de forma direta. A navegação mobile é prioritária e inequívoca, com área de toque generosa e fechamento automático após a seleção.

### Animação

Entradas por opacidade e deslocamento vertical de até 18px, com intervalos de 50–70ms. Imagens fazem zoom contido no hover; o selo do hero gira apenas de maneira lenta e discreta. Toda animação é desativada ou reduzida para `prefers-reduced-motion`, e transições interativas ficam entre 140ms e 260ms usando curvas de saída marcadas.

### Sistema tipográfico

**Archivo Black** é usado em headlines, números e chamadas de cardápio: compacto, sólido e com aparência de cartaz. **DM Sans** é usada em textos, controles e descrições, favorecendo leitura clara. Títulos usam caixa alta moderada com tracking negativo; microcopy recebe caixa alta espaçada.

### Essência da marca

**Uma lanchonete de bairro com presença de marca e sabor feito para virar o pedido de sempre.** Personalidade: **intensa, caprichosa e próxima**.

### Voz da marca

Direta, calorosa e segura; sem promessas genéricas ou exageros. Títulos soam como um convite irrecusável, enquanto CTAs indicam ação imediata.

> “A fome chegou. A resposta também.”

> “Escolha o seu. A gente cuida da brasa.”

### Wordmark e logo

O logotipo combina um símbolo de **duas chamas contidas dentro de um pão arredondado**, sugerindo brasa e lanche sem depender de ilustração literal. O wordmark usa Archivo Black em caixa alta, com o “A” levemente recortado por uma linha-brasa.

### Cor de assinatura

**Vermelho Brasa — #D94B32**. Um vermelho-terra quente, reconhecível e restrito aos pontos que pedem decisão.

## Style Decisions

- A apresentação de produtos deve se comportar como uma página editorial de comida: um item de abertura ocupa mais espaço e estabelece o ritmo visual do cardápio.
- Imagens recebem tratamento de sombra, contraste e saturação reduzida para pertencerem ao mesmo universo de noite, calor e chapa.
- Informações comerciais que não foram fornecidas não são inventadas; a interface as apresenta com transparência e direciona a confirmação para o WhatsApp.

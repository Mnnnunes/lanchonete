# Revisão visual — BRASA

## 2026-08-28

O layout foi verificado em desktop (1280px) e smartphone (390px). A hierarquia editorial, o contraste entre azul-chumbo e creme, a ação recorrente de WhatsApp e o fluxo vertical estão preservados nos dois tamanhos. O cardápio recebeu um item de abertura maior para reforçar a leitura de editorial gastronômico; em telas pequenas, todos os produtos retornam a uma coluna compacta com imagem lateral.

As informações comerciais não fornecidas — número real de WhatsApp, endereço, horário e perfil do Instagram — continuam centralizadas no objeto `STORE` em `client/src/pages/Home.tsx` e devem ser atualizadas antes da publicação. A área de avaliações permanece reservada para comentários reais autorizados, sem conteúdo sintético.

## Correção de imagens — 2026-08-28

O erro foi reproduzido na prévia estática: os caminhos relativos de `/manus-storage/` dependiam exclusivamente de um middleware do Vite em desenvolvimento e não existiam no conteúdo gerado em `dist/`. Todos os cinco assets próprios foram movidos para URLs CDN públicas e diretas; a versão estática passou a renderizar corretamente o símbolo e a imagem principal sem esse proxy.

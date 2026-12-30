# Plano técnico

- WebExtensions, Manifest V3, TypeScript, Vite; sem framework de interface.
- Módulos: `search` (encontra trechos), `highlight` (desenha marcas), `panel` (interface), `content` (liga tudo).
- Destaque por camada sobreposta, sem alterar o texto da página; permite borda e animação.
- Painel em Shadow DOM, para o CSS do site não interferir.
- `MutationObserver` com atraso para refazer a busca.
- Testes de `search` com Vitest e jsdom.
- No Manifest V3 o Firefox permite ao usuário controlar o acesso aos sites: testar essa permissão.

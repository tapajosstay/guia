# Tapajós Stay — Guia do Hóspede

Site instalável (PWA) com painel **Administrador** (menu ☰ › Administrador).

## Modo demonstração
Sem o Firebase configurado, o painel funciona em **modo demonstração**:
- senha: `admin`
- as alterações ficam salvas **só no navegador** de quem editou.

## Ativar o Firebase (para todos os hóspedes verem as alterações)
1. Acesse https://console.firebase.google.com e crie o projeto **tapajos-stay** (plano gratuito Spark).
2. **Authentication** › Começar › **E-mail/senha** › Ativar.
   Em **Users**, clique em *Adicionar usuário* e cadastre o e-mail e a senha do administrador.
3. **Firestore Database** › Criar banco de dados › modo de produção › região `southamerica-east1` (São Paulo).
4. Em **Firestore › Regras**, cole o conteúdo de `firestore.rules`, troque `SEU-EMAIL@gmail.com` pelo e-mail do passo 2 e clique em **Publicar**.
5. **Configurações do projeto** (engrenagem) › Seus apps › ícone **</>** (Web) › registre o app.
   Copie os valores de `firebaseConfig`.
6. Abra o arquivo `firebase-config.js` e cole os valores do `firebaseConfig`. O `index.html` não precisa ser alterado.
7. Em **Authentication › Configurações › Domínios autorizados**, adicione `tapajosstay.github.io`.
8. Suba o `firebase-config.js` para o GitHub (uma vez só).

## Onde ficam os dados
- `site/conteudo` — todos os textos, listas, contatos e posições do mapa.
- `imagens/{id}` — fotos enviadas pelo painel, comprimidas no celular (Base64, sem Storage pago).
- `pedidos/{id}` — solicitações de serviços e compras do Mercadinho (aba **Pedidos** do painel).
- `agenda/{id}` — horários ocupados da agenda de serviços (só data e hora, sem dados do hóspede).

## Atualização de dez/2026 — publicar as regras novas
Serviços com agenda e Mercadinho gravam pedidos no Firestore. Para isso funcionar:
**Firestore › Regras** › apague o texto atual › cole o conteúdo do arquivo `firestore.rules` › **Publicar**.
(O arquivo já vem com o e-mail `tapajosstay@gmail.com` como administrador.)
Sem esse passo, o hóspede ainda consegue mandar o pedido pelo WhatsApp, mas ele não entra na agenda.

## Arquivos
- `index.html` — o site inteiro + painel
- `firebase-config.js` — configuração do Firebase (separada para não mexer no index)
- `manifest.json`, `sw.js` — instalação e funcionamento offline
- `img/` — ícones e fotos padrão
- `firestore.rules` — regras de segurança do Firestore
- `qrcode.min.js` — gera o QR Code do PIX (biblioteca qrcode-generator, licença MIT)
- `vendor/leaflet.js`, `vendor/leaflet.css` — mapa de ruas (Leaflet, licença BSD) com o mapa aberto do OpenStreetMap; posicione os pinos no painel › Mapa › Mapa de ruas

## Estoque, repositora e relatórios (dez/2026)
- **Regras do Firestore:** publique de novo o `firestore.rules` (Firestore › Regras › colar › Publicar). Ele libera o estoque, a lista da equipe e os pedidos de reposição.
- **Acesso da repositora:** no painel, aba **Estoque** › “Acesso da repositora”, informe o e-mail e uma senha dela. Ela entra pelo menu › Administrador e vê só a aba Estoque.
- **Estoque:** cada suíte tem a sua contagem. As compras do hóspede descontam sozinhas; depois de repor, a repositora conta e salva. Em Mercadinho › Produtos defina a “Quantidade padrão na suíte” e o “Avisar quando restar”.
- **Relatórios:** aba Relatórios, por período (dia, semana, mês ou datas livres) e por suíte, com PDF e planilha.

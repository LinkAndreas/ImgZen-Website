// The 404 page (dist/404.html), served with a real 404 status by docker/Caddyfile. One file for every
// language: English in the markup, swapped for the language of the URL, else the visitor's.
import { site } from '../../content/site.js';
import { escapeHtml, languages, languageTag, preferredLanguagesScript, routes } from './util.js';

const texts = {
  en: ['Page not found', 'This page doesn’t exist or has moved.', 'Go to the home page'],
  de: ['Seite nicht gefunden', 'Diese Seite gibt es nicht oder sie ist umgezogen.', 'Zur Startseite'],
  fr: ['Page introuvable', 'Cette page n’existe pas ou a été déplacée.', 'Aller à la page d’accueil'],
  es: ['Página no encontrada', 'Esta página no existe o se ha movido.', 'Ir a la página de inicio'],
  it: ['Pagina non trovata', 'Questa pagina non esiste o è stata spostata.', 'Vai alla pagina iniziale'],
  'pt-br': ['Página não encontrada', 'Esta página não existe ou foi movida.', 'Ir para a página inicial'],
  nl: ['Pagina niet gevonden', 'Deze pagina bestaat niet of is verplaatst.', 'Naar de startpagina'],
  ja: ['ページが見つかりません', 'このページは存在しないか、移動しました。', 'ホームページへ'],
  ko: ['페이지를 찾을 수 없음', '이 페이지는 존재하지 않거나 이동했어요.', '홈페이지로 이동'],
  zh: ['找不到页面', '此页面不存在或已移动。', '前往首页'],
  ru: ['Страница не найдена', 'Этой страницы нет, или она переехала.', 'На главную'],
};

export function renderNotFound() {
  const [title, text, link] = texts[languages[0]];
  const pages = Object.fromEntries(languages.map((code) => [code, [languageTag(code), `/${routes.home(code)}`, ...texts[code]]]));
  // <base>: the page is served at any depth, and Vite writes its asset URLs relative to the root.
  return `<!doctype html>
<html lang="${languageTag(languages[0])}">
  <head>
    <meta charset="utf-8" />
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${escapeHtml(title)} — ImgZen</title>
    <meta name="robots" content="noindex" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="/favicon.png" />
    <script>
      try {
        var theme = localStorage.getItem('imgzen.theme');
        if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
      } catch (e) {}
    </script>
    <link rel="stylesheet" href="/src/styles/main.css" />
  </head>
  <body class="page-legal">
    <main class="legal" id="main">
      <div class="legal__inner container">
        <p class="eyebrow">ImgZen</p>
        <h1 class="legal__title" data-title>${escapeHtml(title)}</h1>
        <p class="legal__meta" data-text>${escapeHtml(text)}</p>
        <p class="legal__meta"><a class="link-arrow" href="/" data-link>${escapeHtml(link)}</a></p>
      </div>
    </main>
    <script>
      (function () {
        var pages = ${JSON.stringify(pages)};
        var wanted = location.pathname.split('/');
        try { wanted.push(localStorage.getItem('imgzen.lang')); } catch (e) {}
        wanted = wanted.concat(${preferredLanguagesScript()});
        for (var i = 0; i < wanted.length; i++) {
          if (!Object.prototype.hasOwnProperty.call(pages, wanted[i])) continue;
          var page = pages[wanted[i]];
          document.documentElement.lang = page[0];
          document.title = page[2] + ' — ImgZen';
          document.querySelector('[data-title]').textContent = page[2];
          document.querySelector('[data-text]').textContent = page[3];
          var link = document.querySelector('[data-link]');
          link.textContent = page[4];
          link.setAttribute('href', page[1]);
          break;
        }
      })();
    </script>
  </body>
</html>
`;
}

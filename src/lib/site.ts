/**
 * Endereço público e definitivo do site. É a base do link canônico de cada
 * página, dos dados estruturados e do sitemap (public/sitemap.xml) — se o
 * domínio mudar, troque aqui e lá.
 */
export const SITE_URL = "https://clinicagattini.com.br";

/** Link canônico e og:url de uma página, a partir do caminho dela. */
export function enderecoCanonico(caminho: string) {
  const url = caminho === "/" ? `${SITE_URL}/` : `${SITE_URL}${caminho}`;
  return {
    meta: [{ property: "og:url", content: url }],
    links: [{ rel: "canonical", href: url }],
  };
}

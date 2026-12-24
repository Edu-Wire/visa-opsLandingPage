import React from "react";
import ReactDOMServer from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./App";
import { buildJsonLd, getMetaForPath } from "./seo/routeMeta";

export function render(url) {
  const html = ReactDOMServer.renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );

  return {
    html,
    meta: getMetaForPath(url),
    jsonLd: buildJsonLd(url),
  };
}

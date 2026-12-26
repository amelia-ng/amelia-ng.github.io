import NotFound from "@layouts/404";
import Base from "@layouts/Baseof";
import { getRegularPage } from "@lib/contentParser";
import Head from "next/head";

// The site used to live at /portfolio. When it is served from the domain
// root, send old /portfolio/... links to the same page without the prefix.
const legacyRedirect = `(function () {
  var p = window.location.pathname;
  if (p === "/portfolio" || p.indexOf("/portfolio/") === 0) {
    window.location.replace(
      (p.slice("/portfolio".length) || "/") + window.location.search + window.location.hash
    );
  }
})();`;

const notFound = ({ data }) => {
  return (
    <Base>
      {!process.env.NEXT_PUBLIC_BASE_PATH && (
        <Head>
          <script dangerouslySetInnerHTML={{ __html: legacyRedirect }} />
        </Head>
      )}
      <NotFound data={data} />
    </Base>
  );
};

// get 404 page data
export const getStaticProps = async () => {
  const notFoundData = await getRegularPage("404");
  return {
    props: {
      data: notFoundData,
    },
  };
};

export default notFound;

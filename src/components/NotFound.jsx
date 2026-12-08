export default function NotFound() {
  const home = import.meta.env.BASE_URL;
  return (
    <main className="notfound">
      <p className="notfound__code">404</p>
      <h1>This page does not exist</h1>
      <p>The link may be broken or the page may have moved.</p>
      <a className="btn btn--primary" href={home}>
        Go to the homepage
      </a>
    </main>
  );
}

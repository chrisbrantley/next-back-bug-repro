import { InteractivityTest } from "./InteractivityTest";

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Home</h1>
      <p>Click the link below. It navigates to a route whose server component calls notFound().</p>
      <p>
        <a href="/trigger?fail=1">Go to /trigger?fail=1 (will 404)</a>
      </p>
      <p>After landing on the not-found page, hit the browser Back button.</p>
      <p>
        <InteractivityTest />
      </p>
    </main>
  );
}

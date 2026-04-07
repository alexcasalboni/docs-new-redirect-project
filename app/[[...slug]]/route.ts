const CANONICAL_ORIGIN = "https://docs.getunleash.io";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await params;
  const path = slug ? `/${slug.join("/")}` : "/";
  const destination = `${CANONICAL_ORIGIN}${path}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="robots" content="noindex, nofollow" />
  <meta http-equiv="refresh" content="0;url=${destination}" />
  <link rel="canonical" href="${destination}" />
  <title>410 Gone</title>
</head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:4rem">
  <h1>410 &mdash; Gone</h1>
  <p>This page has been permanently removed. Visit <a href="${destination}">${destination}</a> instead.</p>
</body>
</html>`;

  return new Response(html, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

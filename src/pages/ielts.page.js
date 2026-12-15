import fs from 'fs';
import path from 'path';
import Head from 'next/head';

const extractTag = (html, tagName) => {
  const pattern = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = html.match(pattern);
  return match ? match[1] : '';
};

const extractBody = html => {
  const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return match ? match[1] : html;
};

const extractScripts = html =>
  Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi), match => match[1].trim()).filter(Boolean);

export default function IeltsPage({ html }) {
  const style = extractTag(html, 'style');
  const bodyHtml = extractBody(html);
  const scripts = extractScripts(html);

  return (
    <>
      <Head>
        <title>IELTS Band 8 · 14-Day Prep</title>
        <meta
          name="description"
          content="A focused, interactive 14-day IELTS preparation plan with listening, reading, writing, speaking, vocabulary and band score tools."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: style }} />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      {scripts.map((script, index) => (
        <script key={`ielts-${index}`} dangerouslySetInnerHTML={{ __html: script }} />
      ))}
    </>
  );
}

export async function getStaticProps() {
  const htmlPath = path.join(process.cwd(), 'src', 'layouts', 'Home', 'ielts-band8-14-days.html');
  const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';

  if (!html) return { notFound: true };

  return { props: { html } };
}

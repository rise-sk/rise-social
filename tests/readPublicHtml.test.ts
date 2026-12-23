import { describe, expect, it } from 'vitest';

import { fetchPublicSource } from '@/research/fetchPublicSource';

const read = (html: string) =>
  fetchPublicSource('https://rise.sk/', ['rise.sk'], async () =>
    new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
  );

describe('public source text', () => {
  it('keeps the readable content of main and drops navigation, scripts and forms', async () => {
    const source = await read(`<title> Rise &amp; spol. </title><nav><p>Menu</p></nav>
      <main><h1>Názov</h1><script>x()</script><p>Prvý <b>odsek</b></p>
      <ul><li><p>Bod</p></li></ul><form><p>Formulár</p></form></main><p>Mimo</p>`);
    expect(source.title).toBe('Rise & spol.');
    expect(source.text).toBe('Názov Prvý odsek Bod');
  });

  it('falls back to plain body text and refuses an empty page', async () => {
    expect((await read('<div>Len text</div>')).text).toBe('Len text');
    await expect(read('<main><script>x()</script></main>')).rejects.toThrow('no readable content');
  });

  it('reads a deeply nested page without overflowing the stack', async () => {
    const depth = 20_000;
    const source = await read(`<main>${'<div>'.repeat(depth)}<p>Dno</p></main>`);
    expect(source.text).toBe('Dno');
  });
});

import * as cheerio from 'cheerio';

async function run() {
  const res = await fetch('https://ekmett.github.io/lens/Control-Lens-Getter.html');
  const html = await res.text();
  const $ = cheerio.load(html);
  
  $('.src').each((i, el) => {
    if ($(el).text().includes('view')) {
      console.log($(el).html());
    }
  });
}
run();

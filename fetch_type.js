import https from 'https';

https.get('https://ekmett.github.io/lens/Control-Lens-Getter.html', (res) => {
  if (res.statusCode >= 300 && res.statusCode < 400) {
    console.log('Redirect:', res.headers.location);
    return;
  }
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log(data.substring(0, 500));
  });
}).on('error', (err) => console.error(err));

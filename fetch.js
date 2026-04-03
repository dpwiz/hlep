import https from 'https';

https.get('https://raw.githubusercontent.com/wiki/ekmett/lens/Operators.md', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => console.log(data));
}).on('error', (err) => console.error(err));

const fs = require('fs');

async function test() {
  const formData = new FormData();
  formData.append('file', new Blob([fs.readFileSync('test.txt')]), 'test.txt');

  const res = await fetch('http://localhost:3000/api/extract', {
    method: 'POST',
    body: formData
  });

  console.log(res.status);
  console.log(await res.text());
}

test();

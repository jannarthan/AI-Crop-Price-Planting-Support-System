

const fs = require('fs');
const csv = require('csv-parser');

const rows = [];
fs.createReadStream('dataset_premium_spices.csv')
  .pipe(csv())
  .on('headers', (headers) => {
     rows.push(headers);
  })
  .on('data', (row) => {
     const arr = [];
     for(let h of rows[0]) {
       arr.push(row[h] || '');
     }
     rows.push(arr);
  })
  .on('end', () => {
    const transposed = [];
    for(let col = 0; col < rows[0].length; col++) {
      const newRow = [];
      for(let row = 0; row < rows.length; row++) {
         newRow.push(rows[row][col]);
      }
      transposed.push(newRow);
    }
    
    function escape(str) {
      if(str.includes(',') || str.includes('\"') || str.includes('\n')) {
        return '\"' + str.replace(/\"/g, '\"\"') + '\"';
      }
      return str;
    }
    
    const csvContent = transposed.map(r => r.map(escape).join(',')).join('\n');
    fs.writeFileSync('dataset_premium_spices.csv', csvContent);
    console.log('Transposed!');
  });

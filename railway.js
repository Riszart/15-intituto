const fs=require('fs'), mysql=require('./backend-tienda/node_modules/mysql2/promise');
(async()=>{ const c=await mysql.createConnection(
    {
        host:'127.0.0.1',
        port:50040,
        user:'root',
        password:'CEYCqmpKcNyKMgoqdTWxayIPqWkcpWRn',
        database:'railway',
        multipleStatements:true

    });
    await c.query(fs.readFileSync('backend-tienda/database/schema.sql','utf8'));
    console.log('Tablas importadas OK');
    await c.end(); })().catch(console.error)
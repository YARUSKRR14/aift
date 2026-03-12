const { Client } = require('pg');

// Neon DB 연결 설정
const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Neon 연결 시 필수 보안 설정
  }
});

async function getHelloName() {
  try {
    await client.connect();
    
    // test 테이블에서 name 하나만 조회 (LIMIT 1)
    const res = await client.query('SELECT name FROM test LIMIT 1');

    if (res.rows.length > 0) {
      const name = res.rows[0].name;
      console.log(`HELLO ${name}`);
    } else {
      console.log('데이터가 없습니다. test 테이블에 레코드를 추가해 주세요!');
    }
  } catch (err) {
    console.error('연결 중 오류 발생:', err.message);
  } finally {
    await client.end();
  }
}

getHelloName();

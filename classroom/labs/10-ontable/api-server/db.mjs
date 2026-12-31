// 데이터 저장 - Node.js에 들어 있는 SQLite(node:sqlite)를 쓴다. 파일 하나(data.db)에 모두 저장한다
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

export const DB_FILE = process.env.DB_FILE || fileURLToPath(new URL('./data.db', import.meta.url))

export function hashPassword(password) {
  const salt = randomBytes(16)
  return `${salt.toString('hex')}:${scryptSync(password, salt, 32).toString('hex')}`
}

export function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':').map((hex) => Buffer.from(hex, 'hex'))
  return timingSafeEqual(scryptSync(password, salt, 32), hash)
}

export function openDb({ file = DB_FILE, seed = true } = {}) {
  const db = new DatabaseSync(file)
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS stores (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ko TEXT NOT NULL, en TEXT NOT NULL, open INTEGER NOT NULL DEFAULT 0,
      nextMenuId INTEGER NOT NULL DEFAULT 1);
    CREATE TABLE IF NOT EXISTS owners (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, password TEXT NOT NULL, storeId INTEGER UNIQUE REFERENCES stores(id));
    CREATE TABLE IF NOT EXISTS sessions (sid TEXT PRIMARY KEY, ownerId TEXT NOT NULL REFERENCES owners(id));
    CREATE TABLE IF NOT EXISTS menus (
      storeId INTEGER NOT NULL REFERENCES stores(id), id INTEGER NOT NULL, category TEXT NOT NULL,
      ko TEXT NOT NULL, en TEXT NOT NULL, descKo TEXT, descEn TEXT,
      price INTEGER NOT NULL, soldOut INTEGER NOT NULL DEFAULT 0, photo TEXT, PRIMARY KEY (storeId, id));
    CREATE TABLE IF NOT EXISTS photos (name TEXT PRIMARY KEY, type TEXT NOT NULL, data BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT, storeId INTEGER NOT NULL REFERENCES stores(id), tableNo INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'received', items TEXT NOT NULL, total INTEGER NOT NULL,
      createdAt INTEGER NOT NULL, touched INTEGER NOT NULL DEFAULT 0);
  `)
  const empty = !db.prepare("SELECT 1 FROM sqlite_sequence WHERE name = 'orders'").get()
  if (empty) {
    // 첫 주문은 2401번, 새로 등록한 가게는 104번부터
    db.exec("INSERT INTO sqlite_sequence (name, seq) VALUES ('orders', 2400), ('stores', 103)")
    if (seed) seedStores(db)
  }
  return db
}

// 시험용 가게 셋 - openapi.yaml의 예시와 같다
function seedStores(db) {
  const store = db.prepare('INSERT INTO stores (id, ko, en, open, nextMenuId) VALUES (?, ?, ?, ?, ?)')
  store.run(101, '골목분식', 'Golmok Bunsik', 1, 6)
  store.run(102, '할매국밥', 'Halmae Gukbap', 1, 5)
  store.run(103, '모퉁이카페', 'Corner Cafe', 0, 5)

  const owner = db.prepare('INSERT INTO owners (id, name, password, storeId) VALUES (?, ?, ?, ?)')
  owner.run('owner101', '골목분식 사장님', hashPassword('golmok!23'), 101)
  owner.run('owner102', '할매국밥 사장님', hashPassword('halmae!23'), 102)

  const menu = db.prepare(`INSERT INTO menus (storeId, id, category, ko, en, descKo, descEn, price, soldOut, photo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  const photo = (name) => `/api/photos/${name}.svg`
  menu.run(101, 1, 'snack', '떡볶이', 'Tteokbokki', '쫄깃한 밀떡을 고추장 양념에 끓였습니다', 'Chewy rice cakes simmered in a sweet and spicy gochujang sauce', 5000, 0, photo('tteokbokki'))
  menu.run(101, 2, 'snack', '김밥', 'Gimbap', '단무지 · 시금치 · 달걀을 넣은 기본 김밥', 'Rice rolls with pickled radish, spinach and egg', 4000, 0, photo('gimbap'))
  menu.run(101, 3, 'snack', '어묵', 'Fish Cake Skewers', null, null, 3000, 0, photo('eomuk'))
  menu.run(101, 4, 'snack', '순대', 'Sundae (Korean Sausage)', '찹쌀 순대와 간 · 허파', 'Glutinous rice sausage with liver and lung', 5000, 1, photo('sundae'))
  menu.run(101, 5, 'drinks', '식혜', 'Sikhye (Sweet Rice Drink)', '직접 끓인 달콤한 쌀 음료', 'Homemade sweet rice drink', 2000, 0, photo('sikhye'))
  menu.run(102, 1, 'soup', '돼지국밥', 'Pork Gukbap', null, null, 9000, 0, null)
  menu.run(102, 2, 'soup', '순대국밥', 'Sundae Gukbap', null, null, 9000, 0, null)
  menu.run(102, 3, 'soup', '내장국밥', 'Offal Gukbap', null, null, 10000, 0, null)
  menu.run(102, 4, 'side', '수육', 'Boiled Pork Slices', null, null, 18000, 0, null)
  menu.run(103, 1, 'coffee', '아메리카노', 'Americano', null, null, 3500, 0, null)
  menu.run(103, 2, 'coffee', '카페라테', 'Cafe Latte', null, null, 4500, 0, null)
  menu.run(103, 3, 'food', '햄&치즈 샌드위치', 'Ham & Cheese Sandwich', null, null, 6500, 0, null)
  menu.run(103, 4, 'food', '햄 에그 샌드위치', 'Ham & Egg Sandwich', null, null, 6000, 0, null)
}

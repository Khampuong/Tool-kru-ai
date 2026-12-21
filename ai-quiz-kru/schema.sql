-- ตารางของฐานข้อมูล D1 ai-quiz-scores
-- สร้างใหม่ได้ด้วย: npx wrangler d1 execute ai-quiz-scores --remote --file=schema.sql

-- คะแนนแต่ละรายการ (pre = ก่อนเรียน, post = หลังเรียน, game = เกม) คนละ 1 แถวต่อรายการ
CREATE TABLE IF NOT EXISTS scores (
  kind TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT,
  score REAL,
  max REAL,
  detail TEXT,
  at TEXT,
  PRIMARY KEY (kind, id)
);

-- การส่งที่ถูกปฏิเสธ (ส่งซ้ำ คะแนนผิดปกติ ยังไม่ทำก่อนเรียน)
CREATE TABLE IF NOT EXISTS rejects (
  at TEXT,
  kind TEXT,
  id TEXT,
  name TEXT,
  score REAL,
  reason TEXT
);

-- เลขเกียรติบัตร (เริ่ม 1186 แล้วเพิ่มทีละ 1)
CREATE TABLE IF NOT EXISTS certs (
  id TEXT PRIMARY KEY,
  name TEXT,
  no INTEGER UNIQUE,
  at TEXT
);

-- ไฟล์ภาพพื้นหลังเกียรติบัตร แบ่งเป็นชิ้นละไม่เกิน 900 KB
CREATE TABLE IF NOT EXISTS assets (
  name TEXT,
  part INTEGER,
  data BLOB,
  PRIMARY KEY (name, part)
);

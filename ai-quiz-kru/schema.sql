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

-- งานที่ส่ง (plan = แผนการสอน N1–N11, media = สื่อการสอน) คนละ 1 แถวต่อชนิด ข้อมูลอยู่ใน data (JSON)
CREATE TABLE IF NOT EXISTS subs (
  id TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT,
  data TEXT,
  at TEXT,
  PRIMARY KEY (id, kind)
);

-- ไฟล์ที่อัปโหลด แบ่งเป็นชิ้นละไม่เกิน 900 KB
CREATE TABLE IF NOT EXISTS files (
  fid TEXT NOT NULL,
  part INTEGER NOT NULL,
  data BLOB,
  PRIMARY KEY (fid, part)
);

-- รายละเอียดไฟล์ (เจ้าของ ชื่อไฟล์ ขนาด)
CREATE TABLE IF NOT EXISTS fmeta (
  fid TEXT PRIMARY KEY,
  id TEXT,
  fname TEXT,
  size INTEGER,
  at TEXT
);

CREATE TABLE IF NOT EXISTS res (rid INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, url TEXT NOT NULL, note TEXT, at TEXT);
CREATE TABLE IF NOT EXISTS tcheck (dev TEXT PRIMARY KEY, name TEXT NOT NULL, at TEXT);
CREATE TABLE IF NOT EXISTS tsurvey (dev TEXT PRIMARY KEY, name TEXT, school TEXT, sel TEXT, other TEXT, at TEXT);

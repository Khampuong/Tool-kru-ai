# ai-quiz-kru

แบบทดสอบก่อนเรียน หลังเรียน และเกม Prompt ดี / พัง สำหรับการอบรม "AI ช่วยเขียนแผนการจัดการเรียนรู้ฐานสมรรถนะ" ทำงานบน Cloudflare Workers และเก็บคะแนนใน D1

- ผู้เข้าอบรม: https://ai-quiz-kru.phatthachada-k.workers.dev
- ผู้ดูแล: https://ai-quiz-kru.phatthachada-k.workers.dev/admin

## การทำงาน

- ลงชื่อ-สกุล แล้วใส่รหัสของแต่ละรายการ (ก่อนเรียน หลังเรียน เกม) ที่วิทยากรแจก
- ต้องทำก่อนเรียนก่อนจึงจะทำหลังเรียนได้ ก่อนเรียนและเกมทำได้ครั้งเดียว
- หลังเรียนต้องได้ 7 ข้อขึ้นไป (70%) ถ้าไม่ถึงกด "ทำใหม่อีกครั้ง" ได้ ระบบเก็บคะแนนครั้งล่าสุด
- ทำครบ 3 รายการและหลังเรียนผ่าน 70% จะดาวน์โหลดเกียรติบัตร PDF ที่มีชื่อและเลขลำดับ (เริ่ม 1186) ได้
- หน้า `/admin` ดูคะแนนรายคน ดาวน์โหลด CSV ลบข้อมูลรายคน หรือล้างข้อมูลทั้งหมด

## ไฟล์

- `worker.js` โค้ดทั้งหมด หน้าผู้เข้าอบรม (`F`) หน้าผู้ดูแล (`A`) และ API อยู่ในไฟล์เดียว
- `schema.sql` ตารางในฐานข้อมูล D1
- `wrangler.jsonc` ตั้งค่า Worker และการเชื่อม D1

## Deploy

```bash
cd ai-quiz-kru
npx wrangler d1 execute ai-quiz-scores --remote --file=schema.sql   # ครั้งแรกเท่านั้น
npx wrangler secret put ADMIN_KEY                                   # รหัสผ่านหน้า admin
npx wrangler deploy
```

ภาพพื้นหลังเกียรติบัตรเก็บใน D1 (ตาราง `assets`) ไม่ได้อยู่ใน repo ถ้าแก้แบบใน Canva ให้ส่งออกเป็น JPG แล้วเรียก
`/api/certbg-import?u=<ลิงก์ส่งออกจาก Canva>` พร้อม header `x-admin-key`

## API

| เส้นทาง | ใช้ทำอะไร |
| --- | --- |
| `GET /api?kind=&id=&name=&score=&max=&detail=` | ส่งคะแนน |
| `GET /api?action=status&id=` | ดูว่าทำรายการไหนแล้ว |
| `GET /api?action=cert&id=` | ขอเลขเกียรติบัตร |
| `GET /api/admin` | คะแนนทั้งหมด (ต้องมี `x-admin-key`) |
| `POST /api/admin/delete` | ลบข้อมูลรายคน `{id, kinds}` หรือทั้งหมด `{all: true}` |
| `GET /cert-bg.jpg` | ภาพพื้นหลังเกียรติบัตร |

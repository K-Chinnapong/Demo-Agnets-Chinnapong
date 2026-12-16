# Order desk lab

หน้าเว็บสั่งซื้อสำหรับ Lab 1 และ Lab 2 ของ Agentic SDLC & AI Security Workshop

```bash
npm ci
npm run dev        # เปิด http://localhost:5173
npm test
npm run test:e2e   # ครั้งแรกให้รัน npx playwright install chromium ก่อน
```

ลองสั่ง Steel bracket 101 ชิ้นแล้วกด Calculate แถว Discount จะขึ้นว่า "Not built yet" เพราะ issue #42 ยังไม่ได้ทำ

## Branch

| Branch | มีอะไร |
|---|---|
| `main` | จุดเริ่มต้น Lab 1 ยังไม่มีกฎส่วนลด |
| `checkpoint/step-2` | plan ที่แก้แล้ว (`docs/plan-issue-42.md`) |
| `checkpoint/step-3` | test 4 ข้อที่ยัง fail |
| `checkpoint/step-4` | โค้ดส่วนลด, browser test และ review rules |
| `lab2/start` | จุดเริ่มต้น Lab 2: log, diff และ key ปลอม |
| `lab2/solution` | เฉลย Lab 2 |

## Trainer เตรียมก่อนวันสอน

1. Push ทุก branch ขึ้น repo ใน Lab org (`git push --all`) ถ้าทำเป็น template ให้ผู้เรียนเลือก "Include all branches"
2. สร้าง issue จากไฟล์ใน `issues/` template ไม่ copy issue ให้ และเลขที่ได้ใน repo ใหม่จะไม่ใช่ 42 กับ 51 ต้องบอกผู้เรียนให้ใช้เลขจริงของตัวเอง
3. เปิด CodeQL default setup, secret scanning และ push protection
4. ตั้ง ruleset ของ `main` ให้ `ci / test`, `ci / e2e` และ CodeQL เป็น required และต้องมี 1 approval

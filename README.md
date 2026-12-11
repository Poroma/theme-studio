# Theme Studio

**เปิดใช้งานออนไลน์:** https://poroma.github.io/theme-studio/ (ต้องใส่รหัสผ่าน)

### รหัสผ่านเข้าเว็บ
- หน้า Login เป็นประตูรหัสผ่านอย่างง่าย กันคนทั่วไปที่ได้ลิงก์ไป **ไม่ใช่ระบบความปลอดภัยจริง** เพราะเว็บไม่มีเซิร์ฟเวอร์และโค้ดเปิดสาธารณะ อย่าใส่ข้อมูลลับในเครื่องมือนี้
- เปลี่ยนรหัสผ่าน: เปิด `login.html?setup` แล้วพิมพ์รหัสใหม่ คัดลอกค่า hash ที่ได้ไปแทน `PASS_HASH` ใน `auth.js` แล้ว push ขึ้น GitHub
- ติ๊ก "จดจำฉันไว้ 30 วัน" เพื่อไม่ต้องกรอกบ่อย ปุ่มออกจากระบบอยู่มุมขวาบนสุด

เครื่องมือตั้งค่า Theme กลาง (สี, ฟอนต์, ไอคอน, spacing, radius, shadow, motion, กฎการออกแบบ) แล้ว **Export เป็นไฟล์ `DESIGN.md`** เพื่อนำไปวางในโปรเจกต์อื่นให้ใช้เป็น Baseline ของ Theme

## โหมด Basic / Advanced (ปุ่มมุมซ้ายบน)

- **Basic** (ค่าเริ่มต้น): หน้าเดียว 9 ขั้นตอน ไม่ต้องตั้งค่าละเอียด
  1. เลือก Platform
  2. เลือก Style สำเร็จรูป (ข้ามได้)
  3. ใส่โลโก้ (ไม่บังคับ) แล้วเลือกสีแบรนด์ **สีเดียว** ระบบสร้างสีพื้นหลัง ตัวอักษร เส้นขอบ และ Dark mode ให้อัตโนมัติ (ดูหัวข้อ "โลโก้" ด้านล่าง)
  4. เลือกคู่ฟอนต์ (ทุกคู่รองรับไทย + อังกฤษ)
  5. มุมโค้ง / ความหนาแน่น / เงา
  6. ชุดไอคอน (เห็นไอคอนจริงทันที และดาวน์โหลด Icon pack ได้)
  7. Components (เลือกตามประเภทงาน)
  8. Dark mode
  9. ตั้งชื่อ แล้วกด Download
- **Advanced**: ปรับได้ทุกค่า เช่น สีทีละตัว, type scale, spacing, กฎ, export format ค่าที่เลือกใน Basic จะติดมาด้วย

## โลโก้

อยู่ใน Basic ขั้นที่ 3 และ Advanced → Project มี 3 ช่อง:

| ช่อง | ใช้กับ |
|---|---|
| **Logo** | โลโก้หลัก บนพื้นสว่าง |
| **Dark mode version** (ไม่บังคับ) | โลโก้บนพื้นมืด (แสดงเมื่อเปิด Dark mode) |
| **App icon (square)** (ไม่บังคับ) | ไอคอนสี่เหลี่ยมจัตุรัส สำหรับ favicon และไอคอนหน้าต่าง/taskbar ถ้าไม่ใส่จะใช้โลโก้หลักแทน |

- **ใส่โลโก้ได้ 3 วิธี:** คลิกที่ช่องเพื่อเลือกไฟล์ / ลากไฟล์มาวาง / คัดลอกรูป (จากเบราว์เซอร์ Figma Paint ฯลฯ) แล้วกด **Ctrl+V** ที่ไหนก็ได้บนหน้า (ถ้าคลิกเลือกช่องไว้ก่อน รูปจะเข้าช่องนั้น) วางโค้ด SVG ที่คัดลอกมาก็ได้
- รองรับ PNG, JPG, WebP, SVG ไฟล์ภาพทั่วไปจะย่อให้ด้านยาวไม่เกิน 512px และแปลงเป็น PNG (เก็บพื้นโปร่งใสไว้)
- **🎨 Use logo color as brand:** ดึงสีหลักจากโลโก้มาเป็นสีแบรนด์
- **⬇ Logo files (.zip):** ได้ `logo.svg/png`, `logo-dark.*`, โลโก้ PNG สูง 32/64px (สำหรับโปรแกรมเดสก์ท็อป), `icon_16…256.png`, `icon_180.png` และ `app.ico` (ใช้เป็นไอคอนหน้าต่าง Windows และ favicon) ให้แตกไฟล์ไว้ที่ `assets/brand/` (เว็บ: `public/brand/`)
- `DESIGN.md` จะมีหัวข้อ **Logo** ใน Section 6 บอกว่าใช้ไฟล์ไหนที่ไหน ขนาดเท่าไร พร้อมโค้ดของแต่ละ Platform **แต่ไม่ฝังรูปไว้ในไฟล์** (ไม่ให้ไฟล์ที่ AI อ่านใหญ่เกินไป) ถ้าจะเก็บโลโก้ไว้แก้ต่อ ให้ใช้ **Save config (.json)**

## ขยายพื้นที่ Preview เต็มจอ

กดปุ่ม ◫ ที่มุมซ้ายของแถบ Preview หรือกดปุ่ม `\` บนคีย์บอร์ด เพื่อซ่อนหรือแสดงแผงตั้งค่าด้านซ้าย ระบบจะจำสถานะไว้ให้

ถ้าอยากได้เต็มจอจริง กดปุ่ม ⛶ ที่มุมขวา (ข้าง Copy markdown) หรือกดปุ่ม `F` บนคีย์บอร์ด กดซ้ำหรือกด `Esc` เพื่อออก ใช้ร่วมกับการซ่อนแผงซ้ายได้

## Components (หน้า Preview + เลือก Component)

กดปุ่ม **Components** ข้าง Preview / Markdown

- ทุก Component มี **Demo ที่กดเล่นได้จริง** แสดงด้วยสี ฟอนต์ และมุมโค้งของธีมปัจจุบัน (สลับ Light/Dark ได้)
- แต่ละการ์ดมีความหมาย การใช้งาน ตัวที่เทียบเท่าใน Platform ที่เลือก (เช่น WPF `TabControl`) และชื่อเรียกอื่น
- **Project type** (Preset ตามประเภทงาน) ติ๊กเลือก Component ให้อัตโนมัติ แล้วปรับเพิ่มหรือลดเองได้
  - Dashboard / ระบบหลังบ้าน
  - SCADA / Monitoring
  - Desktop tool
  - Data entry / Forms
  - Website / E-commerce
  - Mobile app
- ค้นหาได้ทั้งชื่อ ชื่อเรียกอื่น และคำอธิบาย (เช่น "kebab", "ปฏิทิน") และกรองตามหมวดได้
- ตัวที่เลือกจะเขียนลง `DESIGN.md` เป็น section **Component inventory**
  - **Index**: ID (`@tabs`), ชื่อ และชื่อเรียกอื่น ไว้ให้ AI หา Component เวลาที่คุณ mention เช่น "ใส่ Breadcrumbs" หรือ "@kebab-menu"
  - **Specs**: ความหมาย การใช้งาน สเปก token, สิ่งที่ควรเลี่ยง และตัวที่เทียบเท่าใน Platform
  - **Not used**: รายการที่ห้าม AI ใส่เองโดยไม่ถามก่อน (ปิดได้ใน Advanced → Components)
  - **UX principles**: จากหมวด UX Concepts ในไฟล์ .md

### รายการ Component มาจากไหน
- ค่าเริ่มต้นใช้ `ui_component.md` (21 ตัว) และเพิ่มตัวที่ใช้บ่อยอีก 9 ตัว: Data Table, Form Field, Date Picker, Search Bar, Card, Stat/KPI Card, Empty State, Avatar, Kanban Board (ลากการ์ดข้ามคอลัมน์ได้จริง)
- แก้หรือเพิ่ม Component ได้ด้วยการเขียนไฟล์ .md รูปแบบเดิม แล้วกด **Import list (.md)**
  - ชื่อที่ตรงกับตัวที่มีอยู่จะได้ Demo และสเปกอัตโนมัติ
  - ชื่อใหม่จะแสดงเป็นการ์ดข้อความและยังถูกเขียนลง `DESIGN.md`

```markdown
## 🧩 1. ชื่อหมวด
*   **ชื่อ Component (ชื่อเรียกอื่น)**
    *   **ความหมาย:** ...
    *   **การใช้งาน:** ...
```

## วิธีใช้ (โหมด Advanced)

1. ดับเบิลคลิกเปิด `theme-studio.html` (ไม่ต้องติดตั้งอะไร เปิดใน Chrome/Edge ได้เลย)
2. แท็บ **Project** → เลือก **Target Platform** ของโปรเจกต์ปลายทาง (ดูหัวข้อถัดไป)
3. เลือก Preset ด้านบน แล้วกด **Apply preset** หรือจะเริ่มจากค่า default ก็ได้
4. ปรับค่าในแต่ละแท็บ ดูผลได้ทันทีในฝั่ง Preview (สลับ Light/Dark ได้)
   - **Colors**: สี Light/Dark, ปุ่ม "Dark from Light" ช่วยสร้างโหมดมืดให้อัตโนมัติ และมีตัวตรวจ Contrast (WCAG) ให้
   - **Typography**: ฟอนต์ Heading/Body, ฟอนต์ไทย (fallback), ฟอนต์ Mono, type scale
   - **Layout**: spacing, radius, shadow, ความสูงของ control, breakpoints
   - **Icons**: เลือก library (Lucide, Material Symbols, Heroicons, Tabler, Phosphor, Fluent, Font Awesome, Bootstrap) ระบบจะสร้างตาราง mapping ว่า action ไหนใช้ไอคอนชื่ออะไร
   - **Rules**: กฎเฉพาะ (Do & Don't) ที่อยากให้ทุกโปรเจกต์ทำตาม
   - **Export**: ระบบเลือก format ให้ตาม Platform อัตโนมัติ และติ๊กเพิ่ม format อื่นได้ (เช่น โปรเจกต์ที่มีทั้ง WPF และเว็บ)
5. กด **⬇ Download .md** จะได้ไฟล์ `DESIGN.md`

## Target Platform

| Platform | ชื่อ token ใน .md | โค้ดที่ได้ใน section Implementation |
|---|---|---|
| Web — HTML / CSS | `--color-primary` | CSS variables + dark mode |
| Web — Tailwind v4 / v3 | `--color-primary` / `bg-primary` | `@theme` หรือ `tailwind.config.js` |
| WPF | `Brush.Primary` | `Colors.Light/Dark.xaml`, `Tokens.xaml`, `Controls.xaml`, โค้ดสลับธีม |
| WinForms | `Theme.Colors.Primary` | `Theme.cs` (Palette + `Theme.Apply(this)`) |
| PyQt / PySide | `c["primary"]` | `theme.py` (tokens + QSS + `apply_theme`) |
| Tkinter / ttk | `c["primary"]` | `theme.py` (tokens + ttk style + โหลดฟอนต์ + `icon()`) |
| CustomTkinter | `c["primary"]` | `theme.py` (tokens + `apply_ctk_theme()` + โหลดฟอนต์ + `icon()`) |
| Flutter | `AppColors.of(context).primary` | `app_theme.dart` (ThemeExtension + ThemeData) |
| Other | `color.light.primary` | tokens JSON |

นอกจากชื่อ token และโค้ดแล้ว วิธีติดตั้งฟอนต์และไอคอนใน .md ก็เปลี่ยนตาม Platform ด้วย (เช่น WPF ใช้ MahApps IconPacks, PyQt ใช้ qtawesome, Flutter ใช้ package จาก pub.dev) ดูตัวอย่างของแต่ละ Platform ได้ในโฟลเดอร์ `examples/`

### Platform เดสก์ท็อป (WPF, WinForms, PyQt, Tkinter, CustomTkinter)
- **บอกข้อจำกัดของ Platform ไว้ล่วงหน้า:** `DESIGN.md` มีตาราง "Platform capabilities & approved substitutions" บอกว่าอะไรทำไม่ได้และให้ใช้อะไรแทน เช่น Tkinter ทำมุมโค้งและเงาไม่ได้ ให้ใช้กรอบ 1px แทน AI จึงทำตามได้เลยโดยไม่ต้องใส่ TODO
- **Preview ตรงกับของจริง:** ถ้า Platform ทำมุมโค้งหรือเงาไม่ได้ Preview จะแสดงแบบมุมเหลี่ยมและไม่มีเงาให้เห็น
- **ขนาดตัวอักษรแยกของเดสก์ท็อป:** ตัวปกติ 14px หัวข้อหน้า 24px (เว็บคือ 16px และ 39px) ปรับได้ใน Advanced → Typography → Scale — desktop apps
- **ฟอนต์:**
  - มีคู่ฟอนต์หมวด "Desktop (Windows built-in)" ที่ไม่ต้องแนบไฟล์ฟอนต์
  - ถ้าใช้ฟอนต์จาก Google ให้วางไฟล์ .ttf ใน `assets/fonts/` แล้ว `theme.py` ของ Tkinter จะโหลดให้เองโดยไม่ต้องติดตั้งลง Windows
  - ถ้าไม่มีไฟล์ ระบบจะใช้ Leelawadee UI แทนอัตโนมัติ
- **ไอคอน:** Tkinter และ WinForms วาด SVG ไม่ได้ ให้กด **⬇ Icon pack (.zip)** (Basic ขั้นที่ 6 หรือ Advanced → Icons)
  - ได้ไฟล์ PNG สีตามโหมด Light/Dark ขนาดปกติและ 2 เท่า พร้อมไฟล์ SVG
  - แตกไฟล์ไว้ที่ `assets/icons/`
- **Component:**
  - ตัวที่ไม่ได้เลือกจะอยู่ในหัวข้อ "Not selected (available on request)" AI จะไม่ใส่เอง แต่ถ้าคุณขอ AI จะทำให้ทันที
  - ตัวที่ไม่เหมาะกับเดสก์ท็อปหรือต้องลง library เพิ่ม (เช่น Date picker บน Tkinter ต้องใช้ `tkcalendar`) จะมีคำเตือนบอก

ค่าที่ตั้งไว้จะถูกจำในเบราว์เซอร์อัตโนมัติ และกด **Save config (.json)** เก็บเป็นไฟล์ได้ด้วย

## นำไปใช้ในโปรเจกต์อื่น

1. Copy `DESIGN.md` ไปวางที่ root ของโปรเจกต์
2. ถ้าใช้ Claude Code ให้เพิ่มบรรทัดนี้ใน `CLAUDE.md` ของโปรเจกต์นั้น เพื่อให้ AI อ่านทุกครั้ง:

   ```markdown
   ## Design
   @DESIGN.md
   Always follow DESIGN.md for any UI work.
   ```

3. ถ้าโปรเจกต์ยังไม่มีไฟล์ธีม ให้สั่ง AI ว่า "setup theme ตาม DESIGN.md" หรือ copy โค้ดจาก section 11 (Implementation) ไปสร้างเอง

## แก้ Theme ภายหลัง

กด **Import** แล้วเลือกไฟล์ `DESIGN.md` ที่เคย export ไว้ ระบบจะดึงค่าเดิมกลับมาให้แก้ต่อได้ (ไฟล์ .md มี config ฝังไว้ข้างท้าย) หรือจะ Import จากไฟล์ `.theme.json` ก็ได้ (ไฟล์ .json เก็บรูปโลโก้ไว้ด้วย แต่ .md ไม่เก็บ)

## ไฟล์ในโฟลเดอร์

| ไฟล์ | คำอธิบาย |
|---|---|
| `theme-studio.html` | ตัวโปรแกรม (ไฟล์เดียวจบ) |
| `examples/DESIGN.<platform>.md` | ตัวอย่างไฟล์ output ของแต่ละ Platform (ค่า default) |

> หมายเหตุ: ต้องต่ออินเทอร์เน็ตเพื่อโหลด Google Fonts ตอน preview ถ้าออฟไลน์ ตัวโปรแกรมยังทำงานและ export ได้ปกติ แค่ preview จะแสดงด้วยฟอนต์ของระบบแทน

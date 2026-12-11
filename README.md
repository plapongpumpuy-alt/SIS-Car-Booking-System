# SIS Car Booking System
**Version:** v.2026.12.11.0905
**Last Updated:** 2026-12-11 09:05:00+07:00
**Live Website (GitHub Pages):** [https://plapongpumpuy-alt.github.io/SIS-Car-Booking-System/](https://plapongpumpuy-alt.github.io/SIS-Car-Booking-System/)

## Overview
Welcome to the SIS Car Booking System. This document serves as the main user manual and work log.

## Work Log / Changelog
- **2026-12-11 09:05**: Maintenance History Photo Upload & Google Drive Integration (`v.2026.12.11.0905`):
  - **Google Drive Storage (`google-apps-script/Code.gs`)**:
    - Configured `MAINT_PHOTO_FOLDER_ID = "1QLZG8FrN-IJS5Os4otwUDLYhPxarfho1"` (`Car booking program > รูปงานซ่อม`).
    - Added `uploadMaintenancePhotos()` to decode Base64 images, save them into the target Google Drive folder with structured filenames (`MNT-ID_Plate_Index.jpg`), set link-viewable permissions, and store URLs in the auto-provisioned `รูปภาพประกอบ` column (`ensureMaintenancePhotoColumn()`).
    - Included attached photo links in Telegram maintenance notifications.
  - **Frontend Upload & Gallery (`index.html`, `assets/js/app.js`)**:
    - Added multi-image upload dropzone (up to 5 images per record) with client-side `<canvas>` compression (`max 1280px`, JPEG quality `0.78`) and thumbnail preview/removal inside `#maint-modal`.
    - Added `รูปภาพ` column in the Maintenance History table and a built-in Photo Gallery Modal (`#maint-photo-modal`) with Google Drive previews and direct external links.
- **2026-12-03 13:25**: Code Audit Fixes, Multi-Lane Timeline Stacking & Version Sync (`v.2026.12.03.1325`):
  - **Booking Form Reset (`#btn-reset` & `resetBookingFormUI`)**:
    - Wired event listener for the "ล้างข้อมูล" button and post-submit cleanup to reset form inputs, hide employee/vehicle info cards, clear validation alerts, and reset all Live Preview (`#pv-*`) fields cleanly.
  - **7-Day Vehicle Calendar Multi-Lane Stacking (`renderTimeline`)**:
    - Implemented automatic interval lane packing so multiple trips for the same vehicle on the same day/week (e.g., returned morning trip + afternoon trip) stack vertically in separate lanes with dynamic row height instead of overlapping.
  - **Daily Fleet Summary Fuel Aggregation**:
    - Included pre-recorded fuel expenses (`fuelFee`) from active/in-use trips in `totalFuel` alongside returned trips, and displayed fuel badges on active trip cards and Telegram/clipboard daily reports.
  - **Dashboard Table & Version Metadata**:
    - Fixed initial loading placeholder to `colspan="8"` in `fetchAllData()` to match the 8-column dashboard layout.
    - Synchronized version `v.2026.12.03.1325` across `index.html` (title, footer, asset cache-busting query strings), `assets/js/app.js`, `google-apps-script/Code.gs`, `README.md`, and `.agents/AGENTS.md`.
- **2026-10-29 16:15**: Added Dedicated Fuel Column (`ค่าน้ำมัน`) to Dashboard Table & Auto-Creation in Google Sheets:
  - **Web Dashboard Table (`#dash-tbody`)**:
    - Added dedicated table column header `⛽ ค่าน้ำมัน` in the main requests table.
    - Added styled badge cell displaying fuel amounts (e.g. `1,200 ฿`) or `-` for non-refueled trips.
    - Updated empty state to `colspan="8"` to fit the new column layout cleanly.
  - **Google Apps Script & Google Sheets (`Code.gs`)**:
    - Added `ensureFuelColumn(ss)` and `createFuelColumn()` to automatically check and provision the `ค่าน้ำมัน` column header in `ตารางบันทึกการใช้รถ`.
    - Executed automatically on every `doGet` and `doPost` to ensure seamless zero-maintenance database migration.
- **2026-10-29 15:00**: Added Fuel Expense Tracking & Auto-Slip Integration (`เงินที่เติมน้ำมัน / ค่าน้ำมัน`):
  - **Return Car Modal (`#modal-return-form`)**:
    - Added dedicated input field for `เงินที่เติมน้ำมัน (บาท)` alongside odometer in/out and toll fee fields.
    - Pre-loads previously saved fuel amount if the return modal is re-opened for adjustments.
  - **Booking Form (`#booking-form`)**:
    - Added optional `เงินที่เติมน้ำมัน (ถ้ามี)` field for trips where fuel is refueled in advance or recorded retroactively.
    - Integrated with live preview panel (`#pv-fuel`) updating in real-time.
  - **Vehicle Usage Slip & Accounting PDF (`#slip-modal`)**:
    - Seamlessly pre-populates `slip-input-fuel` with recorded fuel money from booking/return records, eliminating manual re-typing.
    - Auto-calculates total claim amount and updates the accounting email body (`openEmailModal`) automatically.
  - **Dashboard & Daily Fleet Summary**:
    - Displays fuel amount badges (`⛽ ค่าน้ำมัน: XXX บ.`) on Dashboard table rows for trips with recorded fuel.
    - Aggregates daily fleet fuel expenses (`totalFuel`) in the Daily Summary Modal (`#daily-summary-modal`) with an extra KPI stat card.
    - Includes fuel expense breakdown in both clipboard summary export and Telegram broadcast notifications.
  - **Backend Google Apps Script (`Code.gs`)**:
    - Added support for `payload.fuelFee` in both `action === "create"` and `action === "update"`.
    - Automatically checks for column `ค่าน้ำมัน` / `เงินเติมน้ำมัน` / `เงินที่เติมน้ำมัน` and auto-provisions the column header in Google Sheets if not yet present.
- **2026-09-21 10:45**: Added Daily Fleet Summary & Telegram Reporting Widget (`สรุปการใช้รถรายวัน`):
  - **Dashboard Summary Widget (`#view-dash`)**:
    - Embedded an interactive daily summary panel with quick date navigation (`< วันก่อนหน้า | วันที่ | วันถัดไป > | วันนี้`).
    - 4 real-time KPI status cards for the selected day: รถที่อยู่ระหว่างปฏิบัติงาน / มีคิววิ่ง (Amber), รถที่คืนแล้วในวัน (Emerald), รถว่างพร้อมใช้งาน (Sky), and ระยะทางรวมที่วิ่ง (Slate, calculated from odometer difference).
  - **Detailed Modal Report (`#daily-summary-modal`)**:
    - Displays detailed breakdown of active trips (license plate, car model, driver, destination, mission purpose, approval status).
    - Includes 1-click Return Car shortcut directly from the summary list.
    - Displays returned vehicles with recorded trip distances and direct link to Vehicle Usage PDF slips.
    - Lists all currently available fleet vehicles with caretaker details.
  - **1-Click Copy & Telegram Dispatch**:
    - "คัดลอกข้อความสรุป" button copies formatted, clean text summary to clipboard for easy sharing in LINE/email.
    - "ส่งเข้า Telegram" button triggers direct Telegram broadcast to the company fleet group via backend Google Apps Script (`action: "send_daily_summary"`).
- **2026-09-21 10:40**: Added Direct Return Car from Timeline/Calendar view (`tab-time`):
  - **Interactive Booking Bars**: Click directly on any booking bar in the 7-day vehicle calendar to open the Return Car modal (`modal-return-form`) with pre-filled vehicle plate, initial mileage, and row index.
  - **Visual Action Indicators**: Added a distinctive `[↩ คืนรถ]` badge and dynamic tooltip on pending/approved bars, and `[✔ คืนแล้ว]` for completed trips (clicking completed trips opens the Vehicle Usage Slip & PDF report).
  - **Optimistic State Updates**: Submitting return from either the calendar or dashboard instantly updates both views without waiting for backend roundtrip latency.
  - **User Guidance**: Added a helpful notification banner below the timeline informing users they can click directly to return cars.
- **2026-09-21 10:15**: Added Vehicle Maintenance & Repair Management and Vehicle Tax & Insurance Renewal Modules:
  - **Vehicle Maintenance Module (`tab-maint`)**:
    - Summary KPI cards: Total maintenance records, Total maintenance costs (THB), and In-progress/Scheduled tasks.
    - Comprehensive maintenance history log table with vehicle filtering, category filtering (regular service, oil changes, tire replacement, general/emergency repairs), and live search.
    - Modal form for recording new maintenance entries with auto-generated ID (`MNT-YYYYMM-XXXX`), service date, mileage at service, recommended next service mileage, garage/service center, cost, responsible driver/technician, and receipt notes.
    - Automatic Telegram notifications sent to fleet administrators when maintenance is logged.
  - **Vehicle Tax & Insurance Tracking Module (`tab-tax`)**:
    - Overview KPI cards categorizing vehicles: Expired (🔴), Expiring soon within 30 days (🟡), and Normal status (🟢).
    - Status dashboard table tracking Road Tax (ป้ายภาษีประจำปี), Compulsory Insurance (พ.ร.บ.), and Voluntary Insurance (ชั้น 1 / 2+ / 3) for all company vehicles.
    - Remaining days countdown and visual badges for each expiration item.
    - 1-Click Renewal Modal: Supports renewing Road Tax, Compulsory Insurance, Voluntary Insurance, or All in one go with automatic +1 year date calculation, cost tracking, policy number, and insurer recording.
    - Automatic Telegram alert summary on renewals and backend function `checkExpiringNotifications()` ready for daily/weekly automated expiration triggers.
  - **Dual Persistence Architecture**: Full offline/instant cache (LocalStorage 0ms) paired with Google Sheets backend auto-creation (`ประวัติซ่อมบำรุง` and `ประกันและภาษีรถ`).
- **2026-09-21 09:10**: Fixed duplicate booking issue across Frontend and Backend (Google Apps Script):
  - **Server-side Validation (`Code.gs`)**: Added strict overlap check on `action: "create"` in Google Apps Script. Rejects duplicate submissions with clear error message if the car is already booked/pending during the requested date range.
  - **Telegram Bot Conflict Prevention**: Added collision check in `handleTelegramClick` to prevent multiple approvals for the same vehicle and overlapping dates.
  - **Timezone-safe Normalization (`toBangkokYMD`)**: Normalized date comparisons to `Asia/Bangkok` (`YYYY-MM-DD`) across all devices and browsers, eliminating timezone parsing drift.
  - **Client-side Race Condition Safeguards**: Blocked form submission if history data is still loading from Google Sheets. Added immediate optimistic cache update on successful booking and disabled confirmation button to prevent double-click submissions.
  - **Master Data Expansion**: Updated fallback `DEFAULT_CARS` with all active company vehicles including `3ฒฮ8017` (Hilux Champ) and electric bike.
- **2026-09-17 09:15**: Added Official SIS Integration Corporate Header & Logo to Vehicle Usage Report:
  - Applied official Thai company name: `บริษัท เอสไอเอส อินติเกรชั่น จำกัด (สำนักงานใหญ่)`
  - Applied official English company name: `SIS Integration Co.,Ltd. (Head Office)`
  - Full registered address: `61/561 ซอยประชาร่วมใจ 31 แขวงทรายกองดิน เขตคลองสามวา กรุงเทพฯ 10510`
  - Registered Tax ID: `0105533042856` | Phone: `02-101-0834, 089-115-0330`
  - Integrated official SIS logo icon (`assets/images/logo.png`) in the document header.
- **2026-09-17 09:03**: Updated accounting email target and added CC support:
  - Set default recipient to `sisintegration005@gmail.com`.
  - Added interactive CC (Carbon Copy) field in the Email modal for forwarding copies to supervisors/team members.
  - Pre-filled CC with requester's email when applicable.
  - Linked CC support to both Gmail Web Compose and desktop mailto clients.
- **2026-09-17 08:57**: Fixed modal layout nesting and CSS display style so the slip report preview displays reliably.
- **2026-09-17 08:55**: Enhanced Vehicle Usage Report with Direct PDF Download, Email Forwarding to Accounting, and Clickable Rows:
  - Enabled clicking directly on any table row in Dashboard to open the report preview.
  - Added 1-click **Download PDF** button using `html2pdf.js` with high-resolution A4 export.
  - Added **Send Email to Accounting** modal with pre-filled Gmail Web & Outlook mailto integration.
  - Added cache-busting query strings on script and style assets to prevent browser caching issues.
- **2026-09-17 08:41**: Added Vehicle Usage Report & Expense Claim Slip (ใบขอใช้รถยนต์และบันทึกการเดินทาง) in official A4 PDF format. Features include:
  - Print/Save as PDF button on Dashboard for approved and completed trips.
  - Interactive preview modal with quick adjust toolbar for fuel expense (ค่าน้ำมัน) and receipt counts.
  - Automatic calculation of odometer differences (ไมล์เข้า - ไมล์ออก) and total claim expenses.
  - Standard 4-party corporate signatures (Applicant/Driver, Approver, Caretaker, Accounting & Finance).
  - Clean `@media print` CSS ensuring 1-page A4 print layout without web chrome or menus.
- **2026-09-16 16:31**: Streamlined approval workflow to be strictly managed via Telegram Bot. Removed Approve/Reject buttons from Web App, keeping Web App focused on booking creation, vehicle returns, and real-time dashboard visibility.
- **2026-09-16 15:55**: Added Approver/Rejector identification modal and formatted remark recording for Column N (`หมายเหตุ`). Approving/Rejecting now records the action taker's name (e.g. `Approved โดย นาย...` / `Rejected โดย นาย... - เหตุผล: ...`).
- **2026-09-16 15:39**: Fixed slow initial loading of employee and vehicle dropdowns by implementing Instant Local Caching (LocalStorage + Master Data Fallback) with background Google Apps Script sync (SWR pattern). Dropdowns now load in 0ms immediately.
- **2026-09-16 15:30**: Successfully published and deployed to GitHub Pages at `https://plapongpumpuy-alt.github.io/SIS-Car-Booking-System/`.
- **2026-09-16 15:12**: Initialized Git repository, installed Git environment, and prepared deployment configuration for GitHub Pages.
- **2026-09-16 10:35**: Added `history.html` and `assets/js/history.js` to view booking history. Updated `index.html` header to include a navigation menu.
- **2026-09-15 16:41**: (Phase 2 Completed) Connected the frontend form to the live Google Sheets Backend via Google Apps Script API. Replaced mockSubmit with real `fetch()` API call. Added loading spinner on submit.
- **2026-09-15 16:37**: Refactored the UI to align strictly with Google Sheets database structures. Changed user input to an employee dropdown that autofills email/tel/position. Updated vehicle selection to use license plates. Changed payload structure to map directly to the `ตารางบันทึกการใช้รถ` columns.
- **2026-09-15 16:22**: Developed Phase 1 Frontend. Added `index.html`, `assets/css/style.css`, `assets/js/utils.js`, `assets/js/app.js`. Implemented UI with Tailwind CSS, real-time preview, form validation, and mock submit function.
- **2026-09-15 16:19**: Initialized the project structure.

## Deployment to GitHub Pages (วิธีเผยแพร่เว็บ)
1. สร้าง Repository ใหม่บน GitHub เช่น ชื่อ `sis-car-booking` (เลือกแบบ Public)
2. เชื่อมต่อ Remote และ Push โค้ด:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. เปิดไปที่ GitHub Repository -> **Settings** -> **Pages**
4. ในส่วน **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: เลือก `main` และโฟลเดอร์ `/ (root)` แล้วกด **Save**
5. รอระบบประมวลผลประมาณ 1 นาที จะได้รับ URL สำหรับเข้าใช้งาน เช่น `https://<your-username>.github.io/<repo-name>/`

## User Manual
### How to Run the Application Locally
1. Navigate to the project folder: `e:\Project\SIS Car Booking System\`
2. Double-click the `index.html` file to open it in your preferred web browser (Google Chrome, Microsoft Edge, Safari, etc.).

### Features (คู่มือฟีเจอร์หลักทั้ง 5 แท็บ)
- **1. แบบฟอร์มการจอง (`แบบฟอร์มการจอง`):** เลือกชื่อพนักงานและทะเบียนรถ (โหลดเร็วทันที 0ms จาก Local Cache + ซิงค์ข้อมูลเบื้องหลัง), คำนวณจำนวนวันอัตโนมัติ, ระบุเลขไมล์ออก/ค่าน้ำมันล่วงหน้าได้, แสดงสรุป Live Preview แบบเรียลไทม์, ป้องกันการจองรถซ้ำทั้งหน้าเว็บและหลังบ้าน พร้อมส่งแจ้งเตือนปุ่มอนุมัติ/ปฏิเสธเข้า Telegram Bot
- **2. แดชบอร์ดจัดการ (`แดชบอร์ดจัดการ`):**
  - **สรุปการใช้รถรายวัน (Daily Fleet Summary):** เลือกดูข้อมูลรายวัน แสดงการ์ดสถานะรถใช้งาน/คืนแล้ว/รถว่าง/ระยะทางรวม พร้อมออกรายงานสรุปคัดลอกข้อความหรือส่งเข้ากลุ่ม Telegram ได้ในคลิกเดียว
  - **ตารางคำขอและใบเบิกค่าใช้จ่าย (A4 PDF):** ค้นหาและกรองตามสถานะ แสดงคอลัมน์ค่าน้ำมัน กดบันทึกคืนรถ (เลขไมล์ออก-เข้า, ค่าน้ำมัน, ค่าทางด่วน) และคลิกที่แถวเพื่อพิมพ์/ดาวน์โหลด PDF **ใบขอใช้รถยนต์และบันทึกการเดินทาง** พร้อมส่งอีเมลหาฝ่ายบัญชี (`sisintegration005@gmail.com`)
- **3. ปฏิทินการใช้รถ (`ปฏิทินการใช้รถ`):** ตารางคิวรถ 7 วัน รองรับการแสดงหลายคิวในวันเดียวกันแบบไม่ซ้อนทับ คลิกที่แถบการจองเพื่อบันทึกคืนรถหรือดูใบรายงาน PDF ได้ทันที
- **4. งานซ่อมบำรุง (`งานซ่อมบำรุง`):** บันทึกและติดตามประวัติการเช็คระยะ เปลี่ยนถ่ายของเหลว เปลี่ยนอะไหล่/ยาง คำนวณยอดค่าซ่อมสะสม และแจ้งเตือนเข้า Telegram อัตโนมัติ
- **5. ภาษี & ประกันภัย (`ภาษี & ประกัน`):** ติดตามวันหมดอายุป้ายภาษีประจำปี, พ.ร.บ., และประกันภัยภาคสมัครใจ แยกสีแจ้งเตือนอัตโนมัติ พร้อมระบบบันทึกต่ออายุ (+1 ปีอัตโนมัติ)

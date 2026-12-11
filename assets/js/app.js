const APP_VERSION = "v.2026.12.11.0905";
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxFDhxfRoLMyLQu7aQjy3eTNGFHvKhgX02Z_BeRaE2RRVZWtNRwTLIXs50JGm1ujAPICA/exec";
const TELEGRAM_BOT_TOKEN = "8232899917:AAGL6nl13xIF3U6kHNIA0hlnPAo__bALH0c";
const TELEGRAM_CHAT_ID = "-5435344787";

// Master data fallback (โหลดได้ทันที 0ms ไม่ต้องรอ Google Sheets)
const DEFAULT_USERS = [
    { "Name": "นาย ประพัฒน์ สกุลรัตนกุลชัย", "Nickname": "พัฒน์", "Tel": "0891150330", "Email": "prapat09@gmail.com", "Position": "Manager" },
    { "Name": "นาย สมคิด เอี่ยมสำอางค์", "Nickname": "ปุ้ย", "Tel": "0898978454", "Email": "plapongpumpuy@gmail.com", "Position": "Engineer" },
    { "Name": "นาย อัมมาร์ สมานพิทักษ์", "Nickname": "มาร์", "Tel": "0894631615", "Email": "ammamvsk.new@gmail.com", "Position": "Engineer" },
    { "Name": "นาย วันจักรี เนียมพุ่มพวง", "Nickname": "ต้น", "Tel": "0982843460", "Email": "wanjakkri.n@gmail.com", "Position": "Engineer" },
    { "Name": "นาย วิษณุ วงษ์คำ", "Nickname": "นุ", "Tel": "0649371489", "Email": "witsanu.wongkam.1996@gmail.com", "Position": "Technician" },
    { "Name": "น.ส. วิภาวรรณ จันตา", "Nickname": "ป็อปอาย", "Tel": "0898686964", "Email": "Popeye.wipawan@gmail.com", "Position": "Admin ACC" },
    { "Name": "น.ส.วีณา แสงสุวรรณ", "Nickname": "วี", "Tel": "0626639899", "Email": "accsisint@gmail.com", "Position": "ACC" },
    { "Name": "นาย ปัญญา แย้มพุชชง", "Nickname": "ปิ๊ก", "Tel": "0633859821", "Email": "payyayaemphuchchng@gmail.com", "Position": "Technician" },
    { "Name": "นาย ณิชาบล พงษ์ศักดิ์", "Nickname": "โด่ง", "Tel": "065667950", "Email": "dong065667950@gmail.com", "Position": "Technician" },
    { "Name": "นาย อัษฎาวุฒิ พลอยโสพล", "Nickname": "เติล", "Tel": "", "Email": "adsadawut028@gmail.com", "Position": "Technician" },
    { "Name": "นาย ธนเดช อินช่วย", "Nickname": "อั๋น", "Tel": "0944847953", "Email": "Tanadet080@gmail.com", "Position": "Technician" },
    { "Name": "นาย ดาวกระจาย ศรีชัย", "Nickname": "ปู", "Tel": "0981505495", "Email": "daokrachais@gmail.com", "Position": "Technician" },
    { "Name": "นาย ประวัตร กองคำ", "Nickname": "โทน", "Tel": "", "Email": "Prawatit88@gmail.com", "Position": "Technician" },
    { "Name": "นาย กิตติกวิน เรียบร้อย", "Nickname": "ซอฟ", "Tel": "0626253030", "Email": "kittikwinreiybrxy718@gmail.com", "Position": "นักศึกษาฝึกงาน" }
];

const DEFAULT_CARS = [
    { "ทะเบียนรถ": "1ฒม3823", "รุ่น": "D-Max", "สี": "เทา", "ยี่ห้อ": "ISUSU", "Code": "SIS005", "ชื่อคนดูแล": "นาย วิษณุ วงษ์คำ" },
    { "ทะเบียนรถ": "7กฌ2554", "รุ่น": "Yamaha", "สี": "แดง", "ยี่ห้อ": "Yamaha", "Code": "SIS001", "ชื่อคนดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย" },
    { "ทะเบียนรถ": "4ขข7395", "รุ่น": "Civic EHEV", "สี": "ขาว", "ยี่ห้อ": "Honda", "Code": "SIS002", "ชื่อคนดูแล": "นาย สมคิด เอี่ยมสำอางค์" },
    { "ทะเบียนรถ": "ฮฐ1300", "รุ่น": "Toyota", "สี": "ขาว", "ยี่ห้อ": "Toyota", "Code": "SIS001", "ชื่อคนดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย" },
    { "ทะเบียนรถ": "3ฒจ4298", "รุ่น": "Toyota Revo", "สี": "ขาว", "ยี่ห้อ": "Toyota", "Code": "SIS004", "ชื่อคนดูแล": "นาย วันจักรี เนียมพุ่มพวง" },
    { "ทะเบียนรถ": "5ขจ9318", "รุ่น": "Yaris Cross", "สี": "เทา", "ยี่ห้อ": "Toyota", "Code": "SIS001", "ชื่อคนดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย" },
    { "ทะเบียนรถ": "3ฒฮ8017", "รุ่น": "Hilux Champ", "สี": "ขาว", "ยี่ห้อ": "Toyota", "Code": "Champ", "ชื่อคนดูแล": "นาย ธนเดช อินช่วย" },
    { "ทะเบียนรถ": "2ฆณ 2556", "รุ่น": "Yadea GS70", "สี": "เทา", "ยี่ห้อ": "Yadea", "Code": "EV01", "ชื่อคนดูแล": "" }
];

const DEFAULT_MAINTENANCE = [
    {
        "รหัสรายการ": "MNT-202609-001",
        "วันที่เข้าซ่อม": "2026-09-10",
        "ทะเบียนรถ": "1ฒม3823",
        "ประเภทงาน": "เช็คระยะตามรอบ",
        "รายการซ่อม/เช็คระยะ": "เปลี่ยนถ่ายน้ำมันเครื่อง สังเคราะห์แท้ + ไส้กรองน้ำมันเครื่อง",
        "เลขไมล์เข้าซ่อม": 95000,
        "เลขไมล์รอบถัดไป": 105000,
        "อู่หรือศูนย์บริการ": "ศูนย์ Isuzu ตรีเพชร",
        "ค่าใช้จ่าย": 2450,
        "ผู้ส่งซ่อม": "นาย วิษณุ วงษ์คำ",
        "สถานะ": "เสร็จสิ้น",
        "หมายเหตุ/เลขที่ใบเสร็จ": "RC-69021"
    },
    {
        "รหัสรายการ": "MNT-202609-002",
        "วันที่เข้าซ่อม": "2026-09-12",
        "ทะเบียนรถ": "3ฒจ4298",
        "ประเภทงาน": "เปลี่ยนอะไหล่/ยาง",
        "รายการซ่อม/เช็คระยะ": "สลับยาง ถ่วงล้อ 4 เส้น + ตั้งศูนย์",
        "เลขไมล์เข้าซ่อม": 48200,
        "เลขไมล์รอบถัดไป": 58200,
        "อู่หรือศูนย์บริการ": "B-Quik สาขามีนบุรี",
        "ค่าใช้จ่าย": 850,
        "ผู้ส่งซ่อม": "นาย วันจักรี เนียมพุ่มพวง",
        "สถานะ": "เสร็จสิ้น",
        "หมายเหตุ/เลขที่ใบเสร็จ": "BQ-8812"
    },
    {
        "รหัสรายการ": "MNT-202609-003",
        "วันที่เข้าซ่อม": "2026-09-15",
        "ทะเบียนรถ": "4ขข7395",
        "ประเภทงาน": "เช็คระยะตามรอบ",
        "รายการซ่อม/เช็คระยะ": "เช็คระยะ 40,000 กม. เปลี่ยนน้ำมันเบรก และกรองแอร์ PM2.5",
        "เลขไมล์เข้าซ่อม": 41200,
        "เลขไมล์รอบถัดไป": 51200,
        "อู่หรือศูนย์บริการ": "ศูนย์ Honda สุขาภิบาล 3",
        "ค่าใช้จ่าย": 3890,
        "ผู้ส่งซ่อม": "นาย สมคิด เอี่ยมสำอางค์",
        "สถานะ": "เสร็จสิ้น",
        "หมายเหตุ/เลขที่ใบเสร็จ": "HD-44390"
    }
];

const DEFAULT_TAX_INSURANCE = [
    { "ทะเบียนรถ": "1ฒม3823", "รุ่น": "D-Max", "ผู้ดูแล": "นาย วิษณุ วงษ์คำ", "วันหมดอายุภาษี": "2026-11-15", "วันหมดอายุพรบ": "2026-11-15", "วันหมดอายุประกัน": "2026-11-15", "ประเภทประกัน": "ชั้น 1", "บริษัทประกัน": "วิริยะประกันภัย", "เลขที่กรมธรรม์": "VIR-2025-8831", "ค่าใช้จ่ายภาษีล่าสุด": 900, "ค่าเบี้ยประกันล่าสุด": 16500, "หมายเหตุ": "ดูแลเรียบร้อย" },
    { "ทะเบียนรถ": "7กฌ2554", "รุ่น": "Yamaha", "ผู้ดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย", "วันหมดอายุภาษี": "2026-10-30", "วันหมดอายุพรบ": "2026-10-30", "วันหมดอายุประกัน": "2026-10-30", "ประเภทประกัน": "พ.ร.บ. เท่านั้น", "บริษัทประกัน": "กลางคุ้มครองผู้ประสบภัย", "เลขที่กรมธรรม์": "NVP-2025-1120", "ค่าใช้จ่ายภาษีล่าสุด": 150, "ค่าเบี้ยประกันล่าสุด": 645, "หมายเหตุ": "มอเตอร์ไซค์" },
    { "ทะเบียนรถ": "4ขข7395", "รุ่น": "Civic EHEV", "ผู้ดูแล": "นาย สมคิด เอี่ยมสำอางค์", "วันหมดอายุภาษี": "2026-12-20", "วันหมดอายุพรบ": "2026-12-20", "วันหมดอายุประกัน": "2026-12-20", "ประเภทประกัน": "ชั้น 1", "บริษัทประกัน": "โตเกียวมารีน", "เลขที่กรมธรรม์": "TKM-88921-A", "ค่าใช้จ่ายภาษีล่าสุด": 1800, "ค่าเบี้ยประกันล่าสุด": 22000, "หมายเหตุ": "รถประจำตำแหน่ง" },
    { "ทะเบียนรถ": "ฮฐ1300", "รุ่น": "Toyota", "ผู้ดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย", "วันหมดอายุภาษี": "2026-10-10", "วันหมดอายุพรบ": "2026-10-10", "วันหมดอายุประกัน": "2026-10-10", "ประเภทประกัน": "ชั้น 2+", "บริษัทประกัน": "ทิพยประกันภัย", "เลขที่กรมธรรม์": "TIP-55421-B", "ค่าใช้จ่ายภาษีล่าสุด": 1200, "ค่าเบี้ยประกันล่าสุด": 8900, "หมายเหตุ": "ใกล้ครบกำหนด" },
    { "ทะเบียนรถ": "3ฒจ4298", "รุ่น": "Toyota Revo", "ผู้ดูแล": "นาย วันจักรี เนียมพุ่มพวง", "วันหมดอายุภาษี": "2027-01-25", "วันหมดอายุพรบ": "2027-01-25", "วันหมดอายุประกัน": "2027-01-25", "ประเภทประกัน": "ชั้น 1", "บริษัทประกัน": "กรุงเทพประกันภัย", "เลขที่กรมธรรม์": "BKI-99321", "ค่าใช้จ่ายภาษีล่าสุด": 950, "ค่าเบี้ยประกันล่าสุด": 17500, "หมายเหตุ": "" },
    { "ทะเบียนรถ": "5ขจ9318", "รุ่น": "Yaris Cross", "ผู้ดูแล": "นาย ประพัฒน์ สกุลรัตนกุลชัย", "วันหมดอายุภาษี": "2027-02-18", "วันหมดอายุพรบ": "2027-02-18", "วันหมดอายุประกัน": "2027-02-18", "ประเภทประกัน": "ชั้น 1", "บริษัทประกัน": "วิริยะประกันภัย", "เลขที่กรมธรรม์": "VIR-2026-0041", "ค่าใช้จ่ายภาษีล่าสุด": 1450, "ค่าเบี้ยประกันล่าสุด": 19000, "หมายเหตุ": "" },
    { "ทะเบียนรถ": "3ฒฮ8017", "รุ่น": "Hilux Champ", "ผู้ดูแล": "นาย ธนเดช อินช่วย", "วันหมดอายุภาษี": "2026-11-05", "วันหมดอายุพรบ": "2026-11-05", "วันหมดอายุประกัน": "2026-11-05", "ประเภทประกัน": "ชั้น 1", "บริษัทประกัน": "เมืองไทยประกันภัย", "เลขที่กรมธรรม์": "MTI-44120-C", "ค่าใช้จ่ายภาษีล่าสุด": 900, "ค่าเบี้ยประกันล่าสุด": 15500, "หมายเหตุ": "" },
    { "ทะเบียนรถ": "2ฆณ 2556", "รุ่น": "Yadea GS70", "ผู้ดูแล": "-", "วันหมดอายุภาษี": "2026-10-01", "วันหมดอายุพรบ": "2026-10-01", "วันหมดอายุประกัน": "-", "ประเภทประกัน": "พ.ร.บ. เท่านั้น", "บริษัทประกัน": "กลางคุ้มครองผู้ประสบภัย", "เลขที่กรมธรรม์": "NVP-2025-9981", "ค่าใช้จ่ายภาษีล่าสุด": 100, "ค่าเบี้ยประกันล่าสุด": 324, "หมายเหตุ": "รถมอเตอร์ไซค์ไฟฟ้า EV" }
];

// จะถูกเติมข้อมูลจาก LocalStorage หรือ Default ทันที และซิงค์กับ Google Sheet ในพื้นหลัง
let userDB = [];
let vehicleDB = [];

// App State
window.appState = {
    bookings: (function(){
        try {
            const h = localStorage.getItem('sis_history');
            return h ? JSON.parse(h) : [];
        } catch(e) { return []; }
    })(),
    maintenance: (function(){
        try {
            const m = localStorage.getItem('sis_maintenance');
            return m ? JSON.parse(m) : DEFAULT_MAINTENANCE;
        } catch(e) { return DEFAULT_MAINTENANCE; }
    })(),
    taxInsurance: (function(){
        try {
            const t = localStorage.getItem('sis_tax_insurance');
            return t ? JSON.parse(t) : DEFAULT_TAX_INSURANCE;
        } catch(e) { return DEFAULT_TAX_INSURANCE; }
    })(),
    isHistoryLoaded: false,
    timelineStartDate: new Date(),
    dailySummaryDate: null,
    currentPayload: null,
    
    setSyncStatus: function(state) {
        const el = document.getElementById('sync-status');
        if (!el) return;
        if (state === 'syncing') {
            el.className = "text-xs px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1.5 bg-brand-50 text-brand-600 border border-brand-200 transition-all";
            el.innerHTML = '<i class="fa-solid fa-rotate fa-spin text-xs"></i> กำลังซิงค์ข้อมูล...';
        } else if (state === 'synced') {
            el.className = "text-xs px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 transition-all";
            el.innerHTML = '<i class="fa-solid fa-circle-check text-xs"></i> ข้อมูลล่าสุดแล้ว';
        } else if (state === 'offline') {
            el.className = "text-xs px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 transition-all";
            el.innerHTML = '<i class="fa-solid fa-cloud text-xs"></i> ใช้งานข้อมูลจากแคช';
        } else if (state === 'error') {
            el.className = "text-xs px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 transition-all";
            el.innerHTML = '<i class="fa-solid fa-triangle-exclamation text-xs"></i> ซิงค์ไม่สำเร็จ';
        }
    },

    // ดึงข้อมูลทั้งหมดในพื้นหลัง (ประวัติ, รถ, พนักงาน, ซ่อมบำรุง, ภาษี/ประกัน)
    fetchAllData: async function() {
        this.setSyncStatus('syncing');
        const tbody = document.getElementById('dash-tbody');
        if(tbody && (!this.bookings || this.bookings.length === 0)) {
            tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-gray-500"><i class="fa-solid fa-spinner fa-spin text-3xl mb-3 text-brand-500 block"></i><p>กำลังเชื่อมต่อฐานข้อมูล...</p></td></tr>`;
        }
        
        try {
            const response = await fetch(GOOGLE_SCRIPT_URL + "?action=get_all");
            const data = await response.json();
            if (data.status === 'success') {
                if (data.history) {
                    this.bookings = data.history;
                    this.isHistoryLoaded = true;
                    try { localStorage.setItem('sis_history', JSON.stringify(data.history)); } catch(e){}
                }
                if (data.users && data.users.length > 0) {
                    userDB = data.users;
                    try { localStorage.setItem('sis_users', JSON.stringify(data.users)); } catch(e){}
                }
                if (data.cars && data.cars.length > 0) {
                    vehicleDB = data.cars;
                    try { localStorage.setItem('sis_cars', JSON.stringify(data.cars)); } catch(e){}
                }
                if (data.maintenance && data.maintenance.length > 0) {
                    this.maintenance = data.maintenance;
                    try { localStorage.setItem('sis_maintenance', JSON.stringify(data.maintenance)); } catch(e){}
                }
                if (data.taxInsurance && data.taxInsurance.length > 0) {
                    this.taxInsurance = data.taxInsurance;
                    try { localStorage.setItem('sis_tax_insurance', JSON.stringify(data.taxInsurance)); } catch(e){}
                }
                
                this.populateDropdowns();
                this.renderDashboard();
                this.renderTimeline();
                this.renderMaintenance();
                this.renderTaxInsurance();
                this.renderDailySummary();
                this.setSyncStatus('synced');
            } else {
                this.setSyncStatus('error');
            }
        } catch (error) {
            console.warn('Background sync error, maintaining local cache:', error);
            this.setSyncStatus('offline');
        }
    },

    // ดึงเฉพาะประวัติ (ใช้ตอนกดปุ่มรีเฟรชใน Dashboard)
    fetchBookings: async function() {
        this.setSyncStatus('syncing');
        try {
            const response = await fetch(GOOGLE_SCRIPT_URL + "?action=get_history");
            const data = await response.json();
            if (data.status === 'success' && data.data) {
                this.bookings = data.data;
                this.isHistoryLoaded = true;
                try { localStorage.setItem('sis_history', JSON.stringify(data.data)); } catch(e){}
                this.renderDashboard();
                this.renderTimeline();
                this.renderDailySummary();
                this.setSyncStatus('synced');
            }
        } catch (error) {
            console.warn('Error fetching bookings:', error);
            this.setSyncStatus('offline');
        }
    },

    // นำข้อมูลลง Dropdown
    populateDropdowns: function() {
        const reqUserSelect = document.getElementById('req-user');
        const vehPlateSelect = document.getElementById('veh-plate');
        const maintFilterCar = document.getElementById('maint-filter-car');
        const maintCarSelect = document.getElementById('maint-car-select');
        const maintReqSelect = document.getElementById('maint-requester');
        const taxCarSelect = document.getElementById('tax-car-select');

        if(reqUserSelect) {
            const currentVal = reqUserSelect.value;
            reqUserSelect.innerHTML = '<option value="" disabled selected>เลือกรายชื่อพนักงาน</option>';
            userDB.forEach((u, i) => {
                const name = u['Name'] || u['ชื่อ'] || 'Unknown';
                const nick = u['Nickname'] || u['ชื่อเล่น'] || '';
                reqUserSelect.insertAdjacentHTML('beforeend', `<option value="${i}">${name} ${nick ? `(${nick})` : ''}</option>`);
            });
            if(currentVal) reqUserSelect.value = currentVal;
        }

        if(vehPlateSelect) {
            const currentVal = vehPlateSelect.value;
            vehPlateSelect.innerHTML = '<option value="" disabled selected>เลือกทะเบียนรถ</option>';
            vehicleDB.forEach(c => {
                const plate = c['ทะเบียนรถ'] || c['Plate'] || 'Unknown';
                const model = c['รุ่น'] || c['Model'] || '';
                vehPlateSelect.insertAdjacentHTML('beforeend', `<option value="${plate}">${plate} ${model ? `(${model})` : ''}</option>`);
            });
            if(currentVal) vehPlateSelect.value = currentVal;
        }

        // Dropdown กรองรถในหน้าซ่อมบำรุง
        if (maintFilterCar) {
            const currentVal = maintFilterCar.value || 'all';
            maintFilterCar.innerHTML = '<option value="all">รถทุกคัน</option>';
            vehicleDB.forEach(c => {
                const plate = c['ทะเบียนรถ'] || c['Plate'] || 'Unknown';
                const model = c['รุ่น'] || c['Model'] || '';
                maintFilterCar.insertAdjacentHTML('beforeend', `<option value="${plate}">${plate} ${model ? `(${model})` : ''}</option>`);
            });
            maintFilterCar.value = currentVal;
        }

        // Dropdown เลือกรถในฟอร์มซ่อมบำรุง
        if (maintCarSelect) {
            const currentVal = maintCarSelect.value;
            maintCarSelect.innerHTML = '<option value="" disabled selected>เลือกทะเบียนรถ</option>';
            vehicleDB.forEach(c => {
                const plate = c['ทะเบียนรถ'] || c['Plate'] || 'Unknown';
                const model = c['รุ่น'] || c['Model'] || '';
                maintCarSelect.insertAdjacentHTML('beforeend', `<option value="${plate}">${plate} ${model ? `(${model})` : ''}</option>`);
            });
            if (currentVal) maintCarSelect.value = currentVal;
        }

        // Dropdown เลือกผู้ส่งซ่อม
        if (maintReqSelect) {
            const currentVal = maintReqSelect.value;
            maintReqSelect.innerHTML = '<option value="">เลือกผู้รับผิดชอบ</option>';
            userDB.forEach(u => {
                const name = u['Name'] || u['ชื่อ'] || 'Unknown';
                const nick = u['Nickname'] || u['ชื่อเล่น'] || '';
                maintReqSelect.insertAdjacentHTML('beforeend', `<option value="${name}">${name} ${nick ? `(${nick})` : ''}</option>`);
            });
            if (currentVal) maintReqSelect.value = currentVal;
        }

        // Dropdown เลือกรถในฟอร์มต่ออายุภาษี/ประกัน
        if (taxCarSelect) {
            const currentVal = taxCarSelect.value;
            taxCarSelect.innerHTML = '<option value="" disabled selected>เลือกทะเบียนรถ</option>';
            vehicleDB.forEach(c => {
                const plate = c['ทะเบียนรถ'] || c['Plate'] || 'Unknown';
                const model = c['รุ่น'] || c['Model'] || '';
                taxCarSelect.insertAdjacentHTML('beforeend', `<option value="${plate}">${plate} ${model ? `(${model})` : ''}</option>`);
            });
            if (currentVal) taxCarSelect.value = currentVal;
        }
    },

    renderMaintenance: function() {
        const tbody = document.getElementById('maint-tbody');
        if (!tbody) return;

        const carFilter = document.getElementById('maint-filter-car')?.value || 'all';
        const catFilter = document.getElementById('maint-filter-cat')?.value || 'all';
        const searchKeyword = (document.getElementById('maint-search')?.value || '').toLowerCase().trim();

        const list = (this.maintenance || []).filter(item => {
            const plate = (item['ทะเบียนรถ'] || item['plate'] || '').toString();
            const cat = (item['ประเภทงาน'] || item['category'] || '').toString();
            const items = (item['รายการซ่อม/เช็คระยะ'] || item['items'] || '').toString();
            const garage = (item['อู่หรือศูนย์บริการ'] || item['garage'] || '').toString();
            const req = (item['ผู้ส่งซ่อม'] || item['requester'] || '').toString();

            if (carFilter !== 'all' && plate !== carFilter) return false;
            if (catFilter !== 'all' && cat !== catFilter) return false;
            if (searchKeyword) {
                const matched = plate.toLowerCase().includes(searchKeyword) ||
                                items.toLowerCase().includes(searchKeyword) ||
                                garage.toLowerCase().includes(searchKeyword) ||
                                req.toLowerCase().includes(searchKeyword);
                if (!matched) return false;
            }
            return true;
        });

        // Update KPIs
        let totalCost = 0;
        let pendingCount = 0;
        (this.maintenance || []).forEach(m => {
            const c = Number(m['ค่าใช้จ่าย'] || m['cost'] || 0);
            if (!isNaN(c)) totalCost += c;
            const st = (m['สถานะ'] || m['status'] || '').toString();
            if (st.includes('กำลังซ่อม') || st.includes('นัดหมาย') || st.includes('Progress') || st.includes('Scheduled')) {
                pendingCount++;
            }
        });

        const kpiCount = document.getElementById('maint-kpi-count');
        const kpiCost = document.getElementById('maint-kpi-cost');
        const kpiPending = document.getElementById('maint-kpi-pending');
        if (kpiCount) kpiCount.textContent = (this.maintenance || []).length;
        if (kpiCost) kpiCost.textContent = totalCost.toLocaleString() + ' ฿';
        if (kpiPending) kpiPending.textContent = pendingCount;

        if (list.length === 0) {
            tbody.innerHTML = `<tr><td colspan="10" class="p-8 text-center text-gray-400"><i class="fa-solid fa-wrench text-3xl mb-2 block text-gray-300"></i>ไม่มีรายการซ่อมบำรุงที่ตรงกับเงื่อนไข</td></tr>`;
            return;
        }

        // Sort by date descending
        const sorted = [...list].sort((a, b) => {
            const da = a['วันที่เข้าซ่อม'] || a['serviceDate'] || '';
            const db = b['วันที่เข้าซ่อม'] || b['serviceDate'] || '';
            return db.localeCompare(da);
        });

        let html = '';
        sorted.forEach(m => {
            const rawDate = m['วันที่เข้าซ่อม'] || m['serviceDate'] || '-';
            const dateStr = formatDateShort(rawDate);
            const plate = m['ทะเบียนรถ'] || m['plate'] || '-';
            const car = vehicleDB.find(v => (v['ทะเบียนรถ'] || v['Plate']) === plate);
            const model = car ? (car['รุ่น'] || car['Model'] || '') : '';
            const cat = m['ประเภทงาน'] || m['category'] || '-';
            const items = m['รายการซ่อม/เช็คระยะ'] || m['items'] || '-';
            const mileageIn = m['เลขไมล์เข้าซ่อม'] || m['mileage'];
            const mileageNext = m['เลขไมล์รอบถัดไป'] || m['nextMileage'];
            const garage = m['อู่หรือศูนย์บริการ'] || m['garage'] || '-';
            const cost = Number(m['ค่าใช้จ่าย'] || m['cost'] || 0);
            const costFormatted = cost > 0 ? cost.toLocaleString() : '-';
            const req = m['ผู้ส่งซ่อม'] || m['requester'] || '-';
            const status = m['สถานะ'] || m['status'] || 'เสร็จสิ้น';
            const note = m['หมายเหตุ/เลขที่ใบเสร็จ'] || m['notes'] || '';
            const rawPhotos = (m['รูปภาพประกอบ'] || m['photos'] || m['images'] || '').toString().trim();
            const photoUrls = rawPhotos
                ? rawPhotos.split(/[\n,]+/).map(u => u.trim()).filter(u => u.startsWith('http') || u.startsWith('data:image'))
                : [];

            let photoCellHtml = '<span class="text-gray-300 text-xs">-</span>';
            if (photoUrls.length > 0) {
                const encodedUrls = encodeURIComponent(JSON.stringify(photoUrls));
                const encodedTitle = encodeURIComponent(`${plate} • ${dateStr} (${cat})`);
                photoCellHtml = `
                    <button type="button" onclick="openMaintenancePhotoModal('${encodedUrls}', '${encodedTitle}')" class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 rounded-lg text-xs font-semibold transition shadow-sm whitespace-nowrap" title="คลิกเพื่อดูรูปภาพงานซ่อม">
                        <i class="fa-solid fa-images"></i> ${photoUrls.length} รูป
                    </button>`;
            }

            let statusBadge = '<span class="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">เสร็จสิ้น</span>';
            if (status.includes('กำลังซ่อม') || status.includes('Progress')) {
                statusBadge = '<span class="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-200">กำลังซ่อม</span>';
            } else if (status.includes('นัดหมาย') || status.includes('Scheduled')) {
                statusBadge = '<span class="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200">นัดหมาย</span>';
            }

            html += `
            <tr class="hover:bg-slate-50 transition border-b border-gray-100">
                <td class="p-4 font-medium text-gray-800 whitespace-nowrap">${dateStr}</td>
                <td class="p-4">
                    <span class="font-bold text-sky-900 px-2 py-0.5 bg-sky-50 border border-sky-200 rounded font-mono text-xs">${plate}</span>
                    <span class="text-xs text-gray-500 block mt-0.5">${model}</span>
                </td>
                <td class="p-4">
                    <span class="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded font-medium mb-1">${cat}</span>
                    <p class="font-medium text-gray-900">${items}</p>
                    ${note ? `<p class="text-[11px] text-gray-500 mt-0.5"><i class="fa-solid fa-receipt text-gray-400 mr-1"></i>${note}</p>` : ''}
                </td>
                <td class="p-4 text-center font-mono font-medium text-gray-700 whitespace-nowrap">${mileageIn ? Number(mileageIn).toLocaleString() + ' กม.' : '-'}</td>
                <td class="p-4 text-center font-mono font-medium text-brand-600 whitespace-nowrap">${mileageNext ? Number(mileageNext).toLocaleString() + ' กม.' : '-'}</td>
                <td class="p-4 text-gray-700">${garage}</td>
                <td class="p-4 text-right font-mono font-bold text-gray-900 whitespace-nowrap">${costFormatted}</td>
                <td class="p-4 text-center whitespace-nowrap">${statusBadge}</td>
                <td class="p-4 text-center whitespace-nowrap">${photoCellHtml}</td>
                <td class="p-4 text-gray-600 text-xs">${req}</td>
            </tr>`;
        });
        tbody.innerHTML = html;
    },

    renderTaxInsurance: function() {
        const tbody = document.getElementById('tax-tbody');
        if (!tbody) return;

        const statusFilter = document.getElementById('tax-filter-status')?.value || 'all';
        const searchKeyword = (document.getElementById('tax-search')?.value || '').toLowerCase().trim();

        // Calculate helper for expiry badge
        const getExpiryInfo = (dateStr) => {
            if (!dateStr || dateStr === '-' || dateStr === '') {
                return { badge: '<span class="text-gray-400 text-xs">-</span>', days: null, status: 'none', dateStr: '-' };
            }
            const ymd = toBangkokYMD(dateStr);
            if (!ymd) return { badge: `<span class="text-gray-500 text-xs">${dateStr}</span>`, days: null, status: 'none', dateStr };

            const todayYMD = toBangkokYMD(new Date());
            const expMs = new Date(ymd).getTime();
            const todayMs = new Date(todayYMD).getTime();
            const diffDays = Math.ceil((expMs - todayMs) / (1000 * 60 * 60 * 24));
            const formattedDate = formatDateShort(ymd);

            if (diffDays < 0) {
                return {
                    badge: `<div class="inline-flex flex-col"><span class="font-bold text-red-600">${formattedDate}</span><span class="text-[10px] px-2 py-0.5 bg-red-100 text-red-800 rounded font-semibold border border-red-200 mt-0.5">🔴 เกินกำหนด ${Math.abs(diffDays)} วัน</span></div>`,
                    days: diffDays,
                    status: 'expired',
                    dateStr: ymd
                };
            } else if (diffDays <= 30) {
                return {
                    badge: `<div class="inline-flex flex-col"><span class="font-bold text-amber-600">${formattedDate}</span><span class="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-semibold border border-amber-200 mt-0.5">🟡 เหลืออีก ${diffDays} วัน</span></div>`,
                    days: diffDays,
                    status: 'warning',
                    dateStr: ymd
                };
            } else {
                return {
                    badge: `<div class="inline-flex flex-col"><span class="font-medium text-emerald-700">${formattedDate}</span><span class="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded font-medium border border-emerald-200 mt-0.5">🟢 ปกติ (${diffDays} วัน)</span></div>`,
                    days: diffDays,
                    status: 'ok',
                    dateStr: ymd
                };
            }
        };

        let expiredFleetCount = 0;
        let warningFleetCount = 0;
        let okFleetCount = 0;

        const fleetList = (this.taxInsurance || DEFAULT_TAX_INSURANCE).map(row => {
            const plate = row['ทะเบียนรถ'] || row['plate'] || '';
            const car = vehicleDB.find(v => (v['ทะเบียนรถ'] || v['Plate']) === plate);
            const model = row['รุ่น'] || (car ? (car['รุ่น'] || car['Model']) : '');
            const manager = row['ผู้ดูแล'] || (car ? (car['ชื่อคนดูแล'] || car['Manager']) : '-');
            const taxExp = getExpiryInfo(row['วันหมดอายุภาษี']);
            const prbExp = getExpiryInfo(row['วันหมดอายุพรบ']);
            const insExp = getExpiryInfo(row['วันหมดอายุประกัน']);
            const insType = row['ประเภทประกัน'] || '-';
            const insComp = row['บริษัทประกัน'] || '-';
            const policyNo = row['เลขที่กรมธรรม์'] || '-';
            const taxCost = Number(row['ค่าใช้จ่ายภาษีล่าสุด'] || 0);
            const insCost = Number(row['ค่าเบี้ยประกันล่าสุด'] || 0);
            const notes = row['หมายเหตุ'] || '';

            const hasExpired = taxExp.status === 'expired' || prbExp.status === 'expired' || insExp.status === 'expired';
            const hasWarning = !hasExpired && (taxExp.status === 'warning' || prbExp.status === 'warning' || insExp.status === 'warning');

            if (hasExpired) expiredFleetCount++;
            else if (hasWarning) warningFleetCount++;
            else okFleetCount++;

            return {
                plate, model, manager,
                taxExp, prbExp, insExp,
                insType, insComp, policyNo,
                taxCost, insCost, notes,
                hasExpired, hasWarning
            };
        });

        // Update KPIs
        const kpiExpired = document.getElementById('tax-kpi-expired');
        const kpiWarning = document.getElementById('tax-kpi-warning');
        const kpiOk = document.getElementById('tax-kpi-ok');
        if (kpiExpired) kpiExpired.textContent = `${expiredFleetCount} คัน`;
        if (kpiWarning) kpiWarning.textContent = `${warningFleetCount} คัน`;
        if (kpiOk) kpiOk.textContent = `${okFleetCount} คัน`;

        // Apply filters
        const filtered = fleetList.filter(item => {
            if (statusFilter === 'alert' && !item.hasExpired && !item.hasWarning) return false;
            if (statusFilter === 'ok' && (item.hasExpired || item.hasWarning)) return false;
            if (searchKeyword) {
                const match = item.plate.toLowerCase().includes(searchKeyword) ||
                              item.model.toLowerCase().includes(searchKeyword) ||
                              item.manager.toLowerCase().includes(searchKeyword) ||
                              item.insComp.toLowerCase().includes(searchKeyword);
                if (!match) return false;
            }
            return true;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-gray-400"><i class="fa-solid fa-shield-halved text-3xl mb-2 block text-gray-300"></i>ไม่พบข้อมูลรถตามเงื่อนไขที่เลือก</td></tr>`;
            return;
        }

        let html = '';
        filtered.forEach(item => {
            const totalCost = item.taxCost + item.insCost;
            html += `
            <tr class="hover:bg-slate-50 transition border-b border-gray-100 ${item.hasExpired ? 'bg-red-50/20' : item.hasWarning ? 'bg-amber-50/20' : ''}">
                <td class="p-4">
                    <span class="font-bold text-sky-900 px-2 py-0.5 bg-sky-50 border border-sky-200 rounded font-mono text-xs">${item.plate}</span>
                    <span class="font-semibold text-gray-800 text-sm block mt-1">${item.model}</span>
                </td>
                <td class="p-4 text-xs font-medium text-gray-700">
                    <i class="fa-solid fa-user-gear text-gray-400 mr-1"></i>${item.manager}
                </td>
                <td class="p-4">${item.taxExp.badge}</td>
                <td class="p-4">${item.prbExp.badge}</td>
                <td class="p-4">
                    <div class="text-xs space-y-0.5">
                        <span class="inline-block px-1.5 py-0.5 bg-indigo-50 text-indigo-700 font-semibold rounded text-[10px]">${item.insType}</span>
                        <p class="font-medium text-gray-900">${item.insComp}</p>
                        ${item.insExp.badge}
                        ${item.policyNo !== '-' ? `<p class="text-[10px] text-gray-400 font-mono mt-0.5">เลขที่: ${item.policyNo}</p>` : ''}
                    </div>
                </td>
                <td class="p-4 text-right text-xs">
                    <p class="font-mono font-bold text-gray-900">${totalCost > 0 ? totalCost.toLocaleString() + ' ฿' : '-'}</p>
                    <p class="text-[10px] text-gray-400">ภาษี: ${item.taxCost > 0 ? item.taxCost.toLocaleString() : '-'} | เบี้ย: ${item.insCost > 0 ? item.insCost.toLocaleString() : '-'}</p>
                </td>
                <td class="p-4 text-center">
                    <button type="button" onclick="openTaxModal('${item.plate}')" class="px-3 py-1.5 bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-50 rounded-lg text-xs font-semibold transition shadow-sm inline-flex items-center gap-1">
                        <i class="fa-solid fa-rotate-right"></i> ต่ออายุ
                    </button>
                </td>
            </tr>`;
        });
        tbody.innerHTML = html;
    },

    getDailySummaryData: function(targetDateStr) {
        const dateStr = targetDateStr || this.dailySummaryDate || toBangkokYMD(new Date());
        const allCars = (vehicleDB && vehicleDB.length > 0) ? [...vehicleDB] : [...DEFAULT_CARS];
        const activeBookings = [];
        const inUseList = [];
        const returnedList = [];
        let totalMileage = 0;
        let totalFuel = 0;

        (this.bookings || []).forEach(b => {
            const statusRaw = (getVal(b, ['status', 'สถานะ']) || '').toString().toLowerCase();
            if (statusRaw.includes('reject') || statusRaw.includes('ปฏิเสธ')) return;

            const fromRaw = getVal(b, ['fromdate', 'จากวันที่', 'วันที่เดินทาง']);
            const toRaw = getVal(b, ['todate', 'ถึงวันที่', 'วันสิ้นสุด']);
            if (!fromRaw || fromRaw === '-') return;

            const startYMD = toBangkokYMD(fromRaw);
            const endYMD = (!toRaw || toRaw === '-') ? startYMD : (toBangkokYMD(toRaw) || startYMD);

            if (dateStr >= startYMD && dateStr <= endYMD) {
                const plate = (getVal(b, ['plate', 'ทะเบียนรถที่จอง', 'ทะเบียนรถ', 'ทะเบียน']) || '').trim();
                const user = getVal(b, ['email', 'คนจอง(Gmail)', 'คนจอง', 'ชื่อผู้จอง', 'ผู้จอง', 'ชื่อ']) || '-';
                const purpose = getVal(b, ['purpose', 'ไปทำอะไร', 'จุดประสงค์']) || '-';
                const dest = getVal(b, ['destination', 'ไปที่ไหน', 'สถานที่']) || '-';
                const mIn = parseFloat(getVal(b, ['mileagein', 'เลขไมล์เข้า', 'ไมล์เข้า'])) || 0;
                const mOut = parseFloat(getVal(b, ['mileageout', 'เลขไมล์ออก', 'ไมล์ออก'])) || 0;
                const mileageDiff = (mIn > mOut && mOut > 0) ? (mIn - mOut) : 0;
                const fuelFee = parseFloat(getVal(b, ['fuel', 'ค่าน้ำมัน', 'เงินเติมน้ำมัน', 'เงินที่เติมน้ำมัน'])) || 0;
                const isReturned = statusRaw.includes('complete') || statusRaw.includes('คืนรถ');

                const carInfo = allCars.find(c => (c['ทะเบียนรถ'] || c['Plate'] || '').trim() === plate);
                const carModel = carInfo ? (carInfo['รุ่น'] || carInfo['Model'] || '') : '';

                const bookingItem = {
                    plate,
                    carModel,
                    user,
                    purpose,
                    dest,
                    status: statusRaw,
                    isReturned,
                    mileageDiff,
                    mIn,
                    mOut,
                    fuelFee,
                    rowIndex: b._rowIndex,
                    raw: b
                };

                activeBookings.push(bookingItem);
                totalFuel += fuelFee;

                if (isReturned) {
                    returnedList.push(bookingItem);
                    totalMileage += mileageDiff;
                } else {
                    inUseList.push(bookingItem);
                }
            }
        });

        const inUsePlates = new Set(inUseList.map(i => i.plate));
        const availableCars = allCars.filter(c => {
            const p = (c['ทะเบียนรถ'] || c['Plate'] || '').trim();
            return p && !inUsePlates.has(p);
        });

        return {
            dateStr,
            activeBookings,
            inUseList,
            returnedList,
            availableCars,
            totalMileage,
            totalFuel
        };
    },

    renderDailySummary: function(targetDateStr) {
        if (!targetDateStr) {
            targetDateStr = this.dailySummaryDate || toBangkokYMD(new Date());
        }
        this.dailySummaryDate = targetDateStr;

        const dateInput = document.getElementById('daily-summary-date');
        if (dateInput && dateInput.value !== targetDateStr) {
            dateInput.value = targetDateStr;
        }

        const data = this.getDailySummaryData(targetDateStr);

        const kpiInUse = document.getElementById('daily-kpi-inuse');
        const kpiReturned = document.getElementById('daily-kpi-returned');
        const kpiAvailable = document.getElementById('daily-kpi-available');
        const kpiMileage = document.getElementById('daily-kpi-mileage');

        if (kpiInUse) kpiInUse.textContent = `${data.inUseList.length} คัน`;
        if (kpiReturned) kpiReturned.textContent = `${data.returnedList.length} คัน`;
        if (kpiAvailable) kpiAvailable.textContent = `${data.availableCars.length} คัน`;
        if (kpiMileage) kpiMileage.textContent = `${data.totalMileage.toLocaleString()} กม.`;
    },

    shiftTimeline: function(days) {
        this.timelineStartDate.setDate(this.timelineStartDate.getDate() + days);
        this.renderTimeline();
    },

    renderDashboard: function() {
        const tbody = document.getElementById('dash-tbody');
        const filterStatus = document.getElementById('filter-status').value;
        const searchQuery = document.getElementById('dash-search').value.toLowerCase().trim();
        
        if (!tbody) return;
        tbody.innerHTML = '';
        
        let records = [...this.bookings].reverse();
        let visibleCount = 0;

        records.forEach(record => {
            const user = getVal(record, ['email', 'อีเมล', 'ชื่อผู้จอง', 'ผู้จอง', 'ชื่อ', 'พนักงาน', 'คนจอง', 'gmail']);
            const plate = getVal(record, ['plate', 'ทะเบียนรถ', 'ทะเบียน', 'รถ', 'ยานพาหนะ']);
            const dtRaw = getVal(record, ['bookingdatetime', 'เวลาที่จอง', 'วันที่จอง', 'เวลาทำรายการ']);
            const fromDate = getVal(record, ['fromdate', 'วันที่เดินทาง', 'ตั้งแต่วันที่', 'จากวันที่']);
            const toDate = getVal(record, ['todate', 'ถึงวันที่', 'วันสิ้นสุด']);
            const purpose = getVal(record, ['purpose', 'ไปทำอะไร', 'จุดประสงค์']);
            const dest = getVal(record, ['destination', 'ไปที่ไหน', 'สถานที่']);
            const fuelFeeVal = parseFloat(getVal(record, ['fuel', 'ค่าน้ำมัน', 'เงินเติมน้ำมัน', 'เงินที่เติมน้ำมัน'])) || 0;
            let statusRaw = getVal(record, ['status', 'สถานะ']);
            const mileageIn = getVal(record, ['mileagein', 'ไมล์เข้า', 'เลขไมล์เข้า']);
            const mileageOut = getVal(record, ['mileageout', 'ไมล์ออก', 'เลขไมล์ออก']);
            const remark = getVal(record, ['remark', 'หมายเหตุ', 'เหตุผล']);
            const rowIndex = record._rowIndex;
            
            if (!statusRaw || statusRaw === '-') {
                statusRaw = (mileageIn && mileageIn !== '-') ? 'completed' : 'pending';
            }

            const statusLower = statusRaw.toString().toLowerCase();
            let statusKey = 'pending';
            if (statusLower.includes('approve')) statusKey = 'approved';
            else if (statusLower.includes('reject')) statusKey = 'rejected';
            else if (statusLower.includes('complete') || statusLower.includes('คืนรถแล้ว') || statusLower.includes('เสร็จ')) statusKey = 'completed';
            else if (statusLower.includes('pending') || statusLower.includes('รอ')) statusKey = 'pending';

            if (filterStatus !== 'all' && statusKey !== filterStatus) return;
            
            const searchableText = `${user} ${plate} ${purpose} ${dest}`.toLowerCase();
            if (searchQuery && !searchableText.includes(searchQuery)) return;
            
            visibleCount++;

            let statusHtml = '';
            let actionHtml = '-';
            
            if (statusKey === 'pending') {
                statusHtml = `<span class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">รออนุมัติ</span>`;
                actionHtml = `
                    <div class="flex items-center justify-center gap-1.5 flex-wrap">
                        <span class="text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-200 inline-flex items-center gap-1 whitespace-nowrap"><i class="fa-brands fa-telegram text-sky-500"></i> รออนุมัติ</span>
                        <button onclick="event.stopPropagation(); window.openSlipModal(${rowIndex})" class="px-2 py-1 bg-gray-100 hover:bg-sky-50 hover:text-sky-700 text-gray-700 border border-gray-200 rounded text-xs font-medium transition whitespace-nowrap flex items-center gap-1" title="ดูตัวอย่างใบขอใช้รถ">
                            <i class="fa-solid fa-file-lines"></i> ดูรายงาน
                        </button>
                    </div>`;
            } else if (statusKey === 'approved') {
                statusHtml = `
                    <div class="flex flex-col gap-1 items-start">
                        <span class="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">อนุมัติแล้ว</span>
                        ${remark && remark !== '-' ? `<span class="text-[11px] text-emerald-800 font-medium max-w-[170px] truncate" title="${remark}"><i class="fa-solid fa-circle-check text-[10px] mr-1 text-emerald-600"></i>${remark}</span>` : ''}
                    </div>`;
                actionHtml = `
                    <div class="flex items-center justify-center gap-1.5 flex-wrap">
                        <button onclick="event.stopPropagation(); window.openReturnModal('${plate}', '${mileageOut === '-' ? '' : mileageOut}', ${rowIndex})" class="px-2.5 py-1.5 bg-brand-50 text-brand-600 border border-brand-200 rounded-lg text-xs font-medium hover:bg-brand-600 hover:text-white transition whitespace-nowrap"><i class="fa-solid fa-pen-to-square mr-1"></i>คืนรถ</button>
                        <button onclick="event.stopPropagation(); window.openSlipModal(${rowIndex})" class="px-2.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold transition whitespace-nowrap shadow-sm flex items-center gap-1" title="เปิดดูใบขอใช้รถยนต์และเบิกค่าใช้จ่าย"><i class="fa-solid fa-file-invoice-dollar mr-1"></i>ใบใช้รถ (PDF)</button>
                    </div>`;
            } else if (statusKey === 'rejected') {
                statusHtml = `
                    <div class="flex flex-col gap-1 items-start">
                        <span class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">ปฏิเสธแล้ว</span>
                        ${remark && remark !== '-' ? `<span class="text-[11px] text-red-600 font-medium max-w-[170px] truncate" title="${remark}"><i class="fa-solid fa-ban text-[10px] mr-1 text-red-500"></i>${remark}</span>` : ''}
                    </div>`;
                actionHtml = `
                    <div class="flex items-center justify-center">
                        <button onclick="event.stopPropagation(); window.openSlipModal(${rowIndex})" class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200 rounded text-xs font-medium transition whitespace-nowrap flex items-center gap-1">
                            <i class="fa-solid fa-file-lines"></i> ดูรายงาน
                        </button>
                    </div>`;
            } else {
                statusHtml = `
                    <div class="flex flex-col gap-1 items-start">
                        <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">คืนรถแล้ว</span>
                        ${remark && remark !== '-' ? `<span class="text-[11px] text-gray-600 font-medium max-w-[170px] truncate" title="${remark}">${remark}</span>` : ''}
                    </div>`;
                actionHtml = `
                    <div class="flex items-center justify-center gap-1.5">
                        <button onclick="event.stopPropagation(); window.openSlipModal(${rowIndex})" class="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold transition whitespace-nowrap shadow-sm flex items-center gap-1.5" title="เปิดดูใบขอใช้รถยนต์และแนบบิลส่งบัญชี">
                            <i class="fa-solid fa-file-invoice-dollar"></i> ดูใบรายงาน / PDF
                        </button>
                    </div>`;
            }

            let dateDisplay = formatDateShort(fromDate);
            if (fromDate !== toDate && toDate !== '-') dateDisplay += ` - ${formatDateShort(toDate)}`;

            const tr = document.createElement('tr');
            tr.className = 'hover:bg-sky-50 transition border-b border-gray-100 cursor-pointer group';
            tr.title = 'คลิกที่แถวนี้เพื่อเปิดดูใบรายงาน / ใบขอใช้รถ (PDF)';
            tr.onclick = (e) => {
                if (e.target.closest('button') || e.target.closest('a')) return;
                window.openSlipModal(rowIndex);
            };
            tr.innerHTML = `
                <td class="p-4 text-gray-800">${user}</td>
                <td class="p-4 text-gray-800 font-semibold whitespace-nowrap"><span class="bg-gray-100 px-2 py-1 rounded border border-gray-200">${plate}</span></td>
                <td class="p-4 text-gray-600 whitespace-nowrap">${dateDisplay}</td>
                <td class="p-4 text-gray-600 text-xs">
                    <p class="font-medium text-gray-800 mb-0.5">${purpose !== '-' ? purpose : ''}</p>
                    <p class="text-gray-500">${dest !== '-' ? dest : ''}</p>
                </td>
                <td class="p-4 text-gray-500 text-xs whitespace-nowrap">${dtRaw !== '-' ? formatDateShort(dtRaw) : '-'}</td>
                <td class="p-4 whitespace-nowrap">
                    ${fuelFeeVal > 0 ? `<span class="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 font-mono"><i class="fa-solid fa-gas-pump text-amber-500"></i> ${fuelFeeVal.toLocaleString()} ฿</span>` : `<span class="text-gray-400 text-xs font-mono">-</span>`}
                </td>
                <td class="p-4">${statusHtml}</td>
                <td class="p-4 text-center">${actionHtml}</td>
            `;
            tbody.appendChild(tr);
        });

        if (visibleCount === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-gray-500">ไม่พบรายการที่ตรงกับเงื่อนไข</td></tr>`;
        }
        this.renderDailySummary();
    },

    renderTimeline: function() {
        const container = document.getElementById('timeline-container');
        const rangeLabel = document.getElementById('timeline-range-label');
        if (!container) return;

        let start = new Date(this.timelineStartDate);
        start.setHours(0,0,0,0);
        
        let end = new Date(start);
        end.setDate(end.getDate() + 6);
        
        rangeLabel.textContent = `${formatDateShort(start)} - ${formatDateShort(end)}`;

        let html = `<div class="timeline-header bg-gray-100 border-b border-gray-200" style="grid-row: 1; grid-column: 1;">ทะเบียนรถ</div>`;
        
        for(let i=0; i<7; i++) {
            let d = new Date(start);
            d.setDate(d.getDate() + i);
            const isToday = d.toDateString() === new Date().toDateString();
            const dateStr = d.toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'short' });
            html += `<div class="timeline-header ${isToday ? 'text-brand-600 bg-brand-50' : ''}" style="grid-row: 1; grid-column: ${i+2};">${dateStr}</div>`;
        }

        const MS_PER_DAY = 1000 * 60 * 60 * 24;

        const vehicleRowsData = vehicleDB.map((car, index) => {
            const carPlate = car['ทะเบียนรถ'] || car['Plate'] || 'Unknown';
            const row = index + 2;

            const visibleItems = [];
            (this.bookings || []).forEach(b => {
                const bPlate = getVal(b, ['plate', 'ทะเบียนรถ', 'ทะเบียน']);
                let status = getVal(b, ['status', 'สถานะ']).toString().toLowerCase();
                if (status.includes('reject') || status.includes('ปฏิเสธ')) return;
                if (bPlate !== carPlate) return;

                let fromRaw = getVal(b, ['fromdate', 'จากวันที่']);
                let Auto_todate = getVal(b, ['todate', 'ถึงวันที่']);
                let toRaw = (!Auto_todate || Auto_todate === '-') ? fromRaw : Auto_todate;
                if (!fromRaw || fromRaw === '-') return;

                let bStartYMD = toBangkokYMD(fromRaw);
                let bEndYMD = toBangkokYMD(toRaw) || bStartYMD;
                if (!bStartYMD) return;

                let bStart = new Date(bStartYMD + 'T00:00:00');
                let bEnd = new Date(bEndYMD + 'T00:00:00');
                if (bEnd < start || bStart > end) return;

                let colStartOffset = Math.max(0, Math.floor((bStart - start) / MS_PER_DAY));
                let colEndOffset = Math.min(6, Math.floor((bEnd - start) / MS_PER_DAY));
                let span = colEndOffset - colStartOffset + 1;

                visibleItems.push({ b, colStartOffset, colEndOffset, span });
            });

            visibleItems.sort((a, b) => (a.colStartOffset - b.colStartOffset) || (b.span - a.span));

            // จัดแถวซ้อน (Lane Stacking) อัตโนมัติกรณีรถคันเดิมวิ่งหลายคิวในวัน/สัปดาห์เดียวกัน
            const laneEnds = [];
            visibleItems.forEach(item => {
                let assignedLane = -1;
                for (let l = 0; l < laneEnds.length; l++) {
                    if (laneEnds[l] < item.colStartOffset) {
                        assignedLane = l;
                        laneEnds[l] = item.colEndOffset;
                        break;
                    }
                }
                if (assignedLane === -1) {
                    assignedLane = laneEnds.length;
                    laneEnds.push(item.colEndOffset);
                }
                item.lane = assignedLane;
            });

            const totalLanes = Math.max(1, laneEnds.length);
            const rowMinHeight = totalLanes > 1 ? (16 + totalLanes * 44) : 60;

            return { carPlate, row, visibleItems, rowMinHeight };
        });

        vehicleRowsData.forEach(vRow => {
            html += `<div class="timeline-cell flex items-center justify-center font-bold text-gray-700 bg-gray-50 text-sm whitespace-nowrap" style="grid-row: ${vRow.row}; grid-column: 1; min-height: ${vRow.rowMinHeight}px; z-index: 5;">${vRow.carPlate}</div>`;
            for(let i=0; i<7; i++) {
                html += `<div class="timeline-cell relative border-l border-dashed border-gray-200" style="grid-row: ${vRow.row}; grid-column: ${i+2}; min-height: ${vRow.rowMinHeight}px; z-index: 1;"></div>`;
            }
        });

        container.innerHTML = html;

        vehicleRowsData.forEach(vRow => {
            const carPlate = vRow.carPlate;
            vRow.visibleItems.forEach(item => {
                const b = item.b;
                let gridColStart = item.colStartOffset + 2; 
                let gridRow = vRow.row; 

                let status = getVal(b, ['status', 'สถานะ']).toString().toLowerCase();
                let statusClass = 'status-pending';
                if(status.includes('approve')) statusClass = 'status-approved';
                else if(status.includes('complete') || status.includes('คืนรถ')) statusClass = 'status-completed';

                let user = getVal(b, ['email', 'คนจอง', 'ชื่อผู้จอง']);
                let dest = getVal(b, ['destination', 'ไปที่ไหน']);
                let mileageOut = getVal(b, ['mileageout', 'ไมล์ออก', 'เลขไมล์ออก']);
                let isCompleted = status.includes('complete') || status.includes('คืนรถ');
                let rowIndex = b._rowIndex;

                let bar = document.createElement('div');
                bar.className = `timeline-bar ${statusClass} cursor-pointer hover:shadow-md hover:brightness-95 transition group select-none`;
                bar.style.gridColumn = `${gridColStart} / span ${item.span}`;
                bar.style.gridRow = `${gridRow}`;
                bar.style.position = 'relative';
                bar.style.top = '0px';
                bar.style.left = '0px';
                bar.style.right = 'auto';
                bar.style.marginLeft = '4px';
                bar.style.marginRight = '4px';
                bar.style.marginTop = `${10 + item.lane * 44}px`;
                bar.style.alignSelf = 'start';
                bar.style.zIndex = '10'; // Ensure it sits above the cells
                
                const titleAction = isCompleted ? 'คลิกเพื่อดูใบใช้รถ (PDF)' : 'คลิกเพื่อบันทึกคืนรถ';
                bar.title = `${user}\nจุดประสงค์/สถานที่: ${dest}\n(${titleAction})`;

                const actionBadge = !isCompleted 
                    ? `<span class="ml-1 px-1.5 py-0.5 bg-white/30 hover:bg-white text-white hover:text-slate-900 rounded text-[9px] font-bold shrink-0 transition flex items-center gap-0.5 shadow-sm" title="กดคืนรถ"><i class="fa-solid fa-rotate-left"></i> คืนรถ</span>` 
                    : `<span class="ml-1 px-1.5 py-0.5 bg-white/20 text-white rounded text-[9px] font-medium shrink-0 flex items-center gap-0.5"><i class="fa-solid fa-check"></i> คืนแล้ว</span>`;

                bar.innerHTML = `
                    <div class="flex items-center justify-between w-full overflow-hidden leading-tight">
                        <span class="font-bold truncate">${user.split('@')[0]}</span>
                        ${actionBadge}
                    </div>
                    <span class="text-[10px] truncate opacity-90 block leading-tight mt-0.5">${dest}</span>
                `;

                bar.onclick = function(e) {
                    e.stopPropagation();
                    if (isCompleted) {
                        if (window.openSlipModal && rowIndex) {
                            window.openSlipModal(rowIndex);
                        }
                    } else {
                        const mOut = (mileageOut === '-' || !mileageOut) ? '' : mileageOut;
                        window.openReturnModal(carPlate, mOut, rowIndex);
                    }
                };
                
                container.appendChild(bar);
            });
        });
    }
};

// --- Utilities ---
function getVal(record, keywords) {
    const keys = Object.keys(record);
    for (let k of keys) {
        const cleanKey = k.toLowerCase().replace(/[\s\(\)\[\]\.\-_]/g, '');
        for (let word of keywords) {
            const cleanWord = word.toLowerCase().replace(/[\s\(\)\[\]\.\-_]/g, '');
            if (cleanKey.includes(cleanWord)) return record[k];
        }
    }
    return '-';
}

function formatDateShort(dateString) {
    if(!dateString || dateString === '-') return '-';
    try {
        const ymd = toBangkokYMD(dateString);
        if (!ymd) return dateString;
        const parts = ymd.split('-');
        const d = parseInt(parts[2], 10);
        const m = parseInt(parts[1], 10);
        const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        return `${d} ${months[m - 1]}`;
    } catch(e) {
        return dateString;
    }
}

// --- Tab Navigation ---
window.switchTab = function(tabId) {
    const tabs = ['form', 'dash', 'time', 'maint', 'tax'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        const view = document.getElementById(`view-${t}`);
        if (btn) btn.classList.remove('active');
        if (view) view.classList.add('hidden');
    });
    const activeBtn = document.getElementById(`tab-${tabId}`);
    const activeView = document.getElementById(`view-${tabId}`);
    if (activeBtn) activeBtn.classList.add('active');
    if (activeView) activeView.classList.remove('hidden');

    if(tabId === 'dash' || tabId === 'time') {
        if(appState.bookings.length === 0) appState.fetchAllData();
        else { appState.renderDashboard(); appState.renderTimeline(); }
    } else if (tabId === 'maint') {
        appState.renderMaintenance();
    } else if (tabId === 'tax') {
        appState.renderTaxInsurance();
    }
}



function submitStatusUpdate(rowIndex, newStatus, fullRemark, actorName) {
    const booking = appState.bookings.find(b => b._rowIndex === parseInt(rowIndex));
    if(booking) {
        const keys = Object.keys(booking);
        const statusKey = keys.find(k => k.toLowerCase().includes('สถานะ')) || 'สถานะ';
        const remarkKey = keys.find(k => k.toLowerCase().includes('หมายเหตุ')) || 'หมายเหตุ';
        booking[statusKey] = newStatus;
        booking[remarkKey] = fullRemark;
        try { localStorage.setItem('sis_history', JSON.stringify(appState.bookings)); } catch(e){}
        appState.renderDashboard();
        appState.renderTimeline();
    }

    const payload = { 
        action: "update_status", 
        rowIndex: rowIndex, 
        status: newStatus, 
        rejectReason: fullRemark, // For backwards compatibility with older Apps Script code
        remark: fullRemark,
        note: fullRemark,
        reason: fullRemark,
        actorName: actorName,
        approvedBy: actorName
    };
    
    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
    })
    .then(r => r.json())
    .then(data => {
        if(data.status !== "success") alert(`❌ อัปเดตล้มเหลว: ${data.message}`);
        else {
            appState.fetchBookings(); // Sync silently
        }
    }).catch(err => {
        console.warn("Server update notice:", err);
    });
}

// --- Return Car Modal ---
const returnModal = document.getElementById('return-modal');
const returnForm = document.getElementById('modal-return-form');
window.openReturnModal = function(plate, mileageOutStr, rowIndex) {
    document.getElementById('modal-plate-display').textContent = plate;
    document.getElementById('modal-plate-value').value = plate;
    document.getElementById('modal-return-row').value = rowIndex; 
    
    const mOutInput = document.getElementById('modal-mileage-out');
    if (mileageOutStr && mileageOutStr !== 'undefined' && mileageOutStr !== 'null') {
        mOutInput.value = mileageOutStr;
    } else {
        mOutInput.value = '';
    }

    let targetBooking = null;
    if (rowIndex) {
        targetBooking = appState.bookings.find(b => b._rowIndex === parseInt(rowIndex));
    }
    const fuelInput = document.getElementById('modal-fuel-fee');
    const tollInput = document.getElementById('modal-toll-fee');
    const tollBalInput = document.getElementById('modal-toll-balance');
    const mInInput = document.getElementById('modal-mileage-in');
    
    if (targetBooking) {
        const existingFuel = getVal(targetBooking, ['fuel', 'ค่าน้ำมัน', 'เงินเติมน้ำมัน', 'เงินที่เติมน้ำมัน']);
        const existingToll = getVal(targetBooking, ['ค่าทางด่วน', 'tollfee', 'toll']);
        const existingTollBal = getVal(targetBooking, ['บัตรทางด่วนคงเหลือ', 'ทางด่วนคงเหลือ', 'tollbalance']);
        const existingMIn = getVal(targetBooking, ['เลขไมล์เข้า', 'ไมล์เข้า', 'mileagein']);
        
        if (fuelInput) fuelInput.value = (existingFuel && existingFuel !== '-' && !isNaN(parseFloat(existingFuel))) ? parseFloat(existingFuel) : '';
        if (tollInput) tollInput.value = (existingToll && existingToll !== '-' && !isNaN(parseFloat(existingToll))) ? parseFloat(existingToll) : '';
        if (tollBalInput) tollBalInput.value = (existingTollBal && existingTollBal !== '-' && !isNaN(parseFloat(existingTollBal))) ? parseFloat(existingTollBal) : '';
        if (mInInput && existingMIn && existingMIn !== '-') mInInput.value = existingMIn;
    } else {
        if (fuelInput) fuelInput.value = '';
        if (tollInput) tollInput.value = '';
        if (tollBalInput) tollBalInput.value = '';
        if (mInInput) mInInput.value = '';
    }
    
    returnModal.classList.remove('hidden');
    setTimeout(() => returnModal.classList.add('show', 'opacity-100'), 10);
};

window.closeReturnModal = function() {
    returnModal.classList.remove('show', 'opacity-100');
    setTimeout(() => { returnModal.classList.add('hidden'); if(returnForm) returnForm.reset(); }, 300);
}

if (returnForm) {
    returnForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (returnForm.checkValidity()) {
            const btn = document.getElementById('return-submit-btn');
            const ogText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังอัปเดต...';
            btn.disabled = true;

            const rIndex = document.getElementById('modal-return-row').value;
            const payload = {
                action: "update",
                searchPlate: document.getElementById('modal-plate-value').value, 
                rowIndex: rIndex || null, 
                mileageOut: document.getElementById('modal-mileage-out').value,
                mileageIn: document.getElementById('modal-mileage-in').value,
                fuelFee: document.getElementById('modal-fuel-fee')?.value || "",
                tollFee: document.getElementById('modal-toll-fee').value || "",
                tollBalance: document.getElementById('modal-toll-balance').value || ""
            };

            // อัปเดตข้อมูลบนหน้าจอทันที (Optimistic Cache) ทั้งในตารางและปฏิทิน
            let targetBooking = null;
            if (rIndex) {
                targetBooking = appState.bookings.find(b => b._rowIndex === parseInt(rIndex));
            }
            if (!targetBooking && payload.searchPlate) {
                targetBooking = appState.bookings.find(b => {
                    const p = getVal(b, ['plate', 'ทะเบียนรถ', 'ทะเบียน']);
                    const st = getVal(b, ['status', 'สถานะ']).toLowerCase();
                    return p === payload.searchPlate && !st.includes('complete');
                });
            }

            if (targetBooking) {
                const keys = Object.keys(targetBooking);
                const statusKey = keys.find(k => k.toLowerCase().includes('สถานะ')) || 'สถานะ';
                const mailInKey = keys.find(k => k.toLowerCase().includes('ไมล์เข้า')) || 'เลขไมล์เข้า';
                const mailOutKey = keys.find(k => k.toLowerCase().includes('ไมล์ออก')) || 'เลขไมล์ออก';
                const tollKey = keys.find(k => k.toLowerCase().includes('ค่าทางด่วน')) || 'ค่าทางด่วน';
                const tollBalKey = keys.find(k => k.toLowerCase().includes('บัตรทางด่วนคงเหลือ')) || 'บัตรทางด่วนคงเหลือ';
                const fuelKey = keys.find(k => k.toLowerCase().includes('น้ำมัน')) || 'ค่าน้ำมัน';
                targetBooking[statusKey] = 'completed';
                if (payload.mileageIn) targetBooking[mailInKey] = payload.mileageIn;
                if (payload.mileageOut) targetBooking[mailOutKey] = payload.mileageOut;
                if (payload.fuelFee !== undefined) targetBooking[fuelKey] = payload.fuelFee;
                if (payload.tollFee) targetBooking[tollKey] = payload.tollFee;
                if (payload.tollBalance) targetBooking[tollBalKey] = payload.tollBalance;
                try { localStorage.setItem('sis_history', JSON.stringify(appState.bookings)); } catch(e){}
                appState.renderDashboard();
                appState.renderTimeline();
            }

            fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload),
            })
            .then(r => r.json())
            .then(data => {
                if(data.status === "success") {
                    alert(`✅ บันทึกข้อมูลคืนรถสำเร็จ!`);
                    closeReturnModal();
                    appState.fetchBookings(); 
                } else { alert(`❌ เกิดข้อผิดพลาด: ${data.message}`); }
            })
            .catch(err => alert("❌ ไม่สามารถติดต่อเซิร์ฟเวอร์ได้"))
            .finally(() => { btn.innerHTML = ogText; btn.disabled = false; });
        }
    });
}

// --- Vehicle Usage Slip & PDF Printing ---
window.openSlipModal = function(rowIndex) {
    const slipModal = document.getElementById('slip-modal');
    if (!slipModal) {
        console.error("slipModal element not found!");
        return;
    }

    try {
        const booking = appState.bookings.find(b => b._rowIndex === parseInt(rowIndex)) || 
                        appState.bookings[rowIndex] || {};
        
        // 1. Resolve User details
        const userIdentifier = getVal(booking, ['email', 'อีเมล', 'ชื่อผู้จอง', 'ผู้จอง', 'ชื่อ', 'พนักงาน', 'คนจอง', 'gmail']);
        let matchedUser = userDB.find(u => {
            const uEmail = (u['Email'] || '').toLowerCase();
            const uName = (u['Name'] || u['ชื่อ'] || '').toLowerCase();
            const uNick = (u['Nickname'] || u['ชื่อเล่น'] || '').toLowerCase();
            const ident = userIdentifier.toLowerCase();
            return (uEmail && ident.includes(uEmail)) || 
                   (uName && (ident.includes(uName) || uName.includes(ident))) || 
                   (uNick && ident.includes(uNick));
        }) || {};

        const displayName = matchedUser['Name'] || matchedUser['ชื่อ'] || userIdentifier;
        const displayNick = matchedUser['Nickname'] || matchedUser['ชื่อเล่น'] || '';
        const displayPos = matchedUser['Position'] || matchedUser['ตำแหน่ง'] || '-';
        const displayTel = matchedUser['Tel'] || matchedUser['เบอร์โทร'] || '-';
        const displayEmail = matchedUser['Email'] || (userIdentifier.includes('@') ? userIdentifier : '-');

        // 2. Resolve Car details
        const plate = getVal(booking, ['plate', 'ทะเบียนรถ', 'ทะเบียน', 'รถ', 'ยานพาหนะ']);
        let matchedCar = vehicleDB.find(c => {
            const cPlate = c['ทะเบียนรถ'] || c['Plate'] || '';
            return cPlate && plate.includes(cPlate);
        }) || {};

        const displayModel = `${matchedCar['ยี่ห้อ'] || ''} ${matchedCar['รุ่น'] || ''} ${matchedCar['สี'] ? `(${matchedCar['สี']})` : ''}`.trim() || '-';
        const displayCarCode = matchedCar['Code'] || matchedCar['รหัสรถ'] || '-';
        const displayCarManager = matchedCar['ชื่อคนดูแล'] || matchedCar['ผู้ดูแล'] || '-';

        // 3. Trip & Dates
        const purpose = getVal(booking, ['purpose', 'ไปทำอะไร', 'จุดประสงค์']);
        const dest = getVal(booking, ['destination', 'ไปที่ไหน', 'สถานที่']);
        const fromDate = getVal(booking, ['fromdate', 'วันที่เดินทาง', 'ตั้งแต่วันที่', 'จากวันที่']);
        const toDate = getVal(booking, ['todate', 'ถึงวันที่', 'วันสิ้นสุด']);
        const days = getVal(booking, ['days', 'จำนวนวัน', 'กี่วัน']);
        const statusRaw = getVal(booking, ['status', 'สถานะ']);
        const remark = getVal(booking, ['remark', 'หมายเหตุ', 'เหตุผล']);

        let dateDisplay = formatDateShort(fromDate);
        if (fromDate !== toDate && toDate !== '-') dateDisplay += ` ถึง ${formatDateShort(toDate)}`;

        // 4. Odometer & Mileage
        const mOut = getVal(booking, ['mileageout', 'ไมล์ออก', 'เลขไมล์ออก']);
        const mIn = getVal(booking, ['mileagein', 'ไมล์เข้า', 'เลขไมล์เข้า']);
        const mOutNum = parseFloat(mOut);
        const mInNum = parseFloat(mIn);
        let totalKm = '-';
        if (!isNaN(mInNum) && !isNaN(mOutNum) && mInNum >= mOutNum) {
            totalKm = (mInNum - mOutNum).toLocaleString() + ' กม.';
        }

        // 5. Toll Fee & Toll Balance
        const tollFee = getVal(booking, ['tollfee', 'ค่าทางด่วน']);
        const tollBalance = getVal(booking, ['tollbalance', 'ทางด่วนคงเหลือ']);
        const tollFeeNum = parseFloat(tollFee) || 0;

        // Doc Number & Date
        const today = new Date();
        const docDateStr = today.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
        const ymd = today.toISOString().slice(0, 10).replace(/-/g, '');
        const docNo = `SIS-${ymd}-${String(rowIndex || 1).padStart(3, '0')}`;

        // Fill DOM in Slip
        const setTxt = (id, txt) => {
            const el = document.getElementById(id);
            if (el) el.textContent = txt;
        };

        setTxt('slip-doc-no', docNo);
        setTxt('slip-doc-date', docDateStr);

        // Status Badge
        const badgeEl = document.getElementById('slip-status-badge');
        if (badgeEl) {
            const sLower = (statusRaw || '').toString().toLowerCase();
            if (sLower.includes('complete') || sLower.includes('คืน')) {
                badgeEl.textContent = 'คืนรถแล้ว';
                badgeEl.className = 'mt-1.5 inline-block text-[11px] px-2 py-0.5 rounded font-bold uppercase border bg-slate-100 text-slate-700 border-slate-300';
            } else if (sLower.includes('approve') || sLower.includes('อนุมัติ')) {
                badgeEl.textContent = 'อนุมัติแล้ว';
                badgeEl.className = 'mt-1.5 inline-block text-[11px] px-2 py-0.5 rounded font-bold uppercase border bg-emerald-50 text-emerald-700 border-emerald-300';
            } else {
                badgeEl.textContent = 'รอการใช้งาน';
                badgeEl.className = 'mt-1.5 inline-block text-[11px] px-2 py-0.5 rounded font-bold uppercase border bg-amber-50 text-amber-700 border-amber-300';
            }
        }

        // Populate Info
        setTxt('slip-user-name', `${displayName} ${displayNick ? `(${displayNick})` : ''}`);
        setTxt('slip-user-position', displayPos);
        setTxt('slip-user-tel', displayTel);
        setTxt('slip-user-email', displayEmail);

        setTxt('slip-car-plate', plate !== '-' ? plate : 'ไม่ระบุ');
        setTxt('slip-car-model', displayModel);
        setTxt('slip-car-code', displayCarCode);
        setTxt('slip-car-manager', displayCarManager);

        setTxt('slip-purpose', purpose !== '-' ? purpose : 'ปฏิบัติงานตามที่ได้รับมอบหมาย');
        setTxt('slip-dest', dest !== '-' ? dest : '-');
        setTxt('slip-dates', dateDisplay);
        setTxt('slip-days', days !== '-' ? (days.includes('วัน') ? days : `${days} วัน`) : '1 วัน');

        setTxt('slip-mileage-out', (mOut && mOut !== '-') ? parseFloat(mOut).toLocaleString() + ' กม.' : 'ไม่ได้ระบุ');
        setTxt('slip-mileage-in', (mIn && mIn !== '-') ? parseFloat(mIn).toLocaleString() + ' กม.' : '-');
        setTxt('slip-mileage-total', totalKm);

        // Toll Fee Row
        setTxt('slip-table-toll', tollFeeNum > 0 ? tollFeeNum.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00');
        let tollNote = '-';
        if (tollBalance && tollBalance !== '-') {
            tollNote = `คงเหลือในบัตร Easy Pass: ${parseFloat(tollBalance).toLocaleString()} บาท`;
        }
        setTxt('slip-table-toll-note', tollNote);

        // Signatures
        setTxt('slip-sign-requester', `( ${displayName} )`);
        
        // Approver matching
        let approverName = '....................................................';
        if (remark && (remark.includes('Approved โดย') || remark.includes('อนุมัติโดย'))) {
            approverName = remark.replace(/^Approved โดย\s*/i, '').replace(/^อนุมัติโดย\s*/i, '').trim();
        }
        setTxt('slip-sign-approver', `( ${approverName} )`);
        setTxt('slip-sign-caretaker', `( ${displayCarManager !== '-' ? displayCarManager : '....................................................'} )`);

        // Populate recorded fuel if available, or reset
        const recordedFuel = getVal(booking, ['fuel', 'ค่าน้ำมัน', 'เงินเติมน้ำมัน', 'เงินที่เติมน้ำมัน']);
        const fuelIn = document.getElementById('slip-input-fuel');
        if (fuelIn) {
            fuelIn.value = (recordedFuel && recordedFuel !== '-' && !isNaN(parseFloat(recordedFuel)) && parseFloat(recordedFuel) > 0) ? parseFloat(recordedFuel) : '';
        }
        const fuelBillsIn = document.getElementById('slip-input-fuel-bills');
        if (fuelBillsIn) fuelBillsIn.value = '1';
        const otherIn = document.getElementById('slip-input-other');
        if (otherIn) otherIn.value = '';
        window.updateSlipAccountingValues();

        // Show modal
        slipModal.classList.remove('hidden');
        slipModal.style.display = 'flex';
        setTimeout(() => slipModal.classList.add('show', 'opacity-100'), 10);
    } catch(err) {
        console.error("Error opening slip modal:", err);
        alert("เกิดข้อผิดพลาดในการโหลดข้อมูลใบใช้รถ: " + err.message);
    }
};

window.closeSlipModal = function() {
    const slipModal = document.getElementById('slip-modal');
    if (!slipModal) return;
    slipModal.classList.remove('show', 'opacity-100');
    setTimeout(() => {
        slipModal.classList.add('hidden');
        slipModal.style.display = 'none';
    }, 250);
};

window.updateSlipAccountingValues = function() {
    const fuelVal = parseFloat(document.getElementById('slip-input-fuel')?.value) || 0;
    const fuelBills = parseInt(document.getElementById('slip-input-fuel-bills')?.value) || 1;
    const otherVal = parseFloat(document.getElementById('slip-input-other')?.value) || 0;

    const tollText = document.getElementById('slip-table-toll')?.textContent?.replace(/,/g, '') || '0';
    const tollVal = parseFloat(tollText) || 0;

    // Fuel row
    const fuelEl = document.getElementById('slip-table-fuel');
    if (fuelEl) fuelEl.textContent = fuelVal.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    const fuelNoteEl = document.getElementById('slip-table-fuel-note');
    if (fuelNoteEl) fuelNoteEl.textContent = fuelVal > 0 ? `แนบใบเสร็จ ${fuelBills} ใบ` : 'แนบใบเสร็จ 1 ใบ';

    // Other row
    const otherEl = document.getElementById('slip-table-other');
    if (otherEl) otherEl.textContent = otherVal.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Total row
    const total = fuelVal + tollVal + otherVal;
    const totalEl = document.getElementById('slip-table-total');
    if (totalEl) totalEl.textContent = total.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

window.printSlip = function() {
    window.print();
};

window.downloadSlipPDF = function() {
    const slipElement = document.getElementById('printable-slip');
    if (!slipElement) return;

    const btnTop = document.getElementById('btn-download-pdf-top');
    const btnBottom = document.getElementById('btn-download-pdf-bottom');
    const originalTopText = btnTop ? btnTop.innerHTML : '';
    const originalBottomText = btnBottom ? btnBottom.innerHTML : '';

    if (btnTop) btnTop.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังสร้าง PDF...';
    if (btnBottom) btnBottom.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังสร้าง PDF...';

    const docNo = (document.getElementById('slip-doc-no')?.textContent || 'SIS-CAR').trim();
    const carPlate = (document.getElementById('slip-car-plate')?.textContent || 'Car').trim();
    const fileName = `ใบใช้รถ_${carPlate}_${docNo}.pdf`;

    if (typeof html2pdf !== 'undefined') {
        const opt = {
            margin: [6, 8, 6, 8],
            filename: fileName,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, letterRendering: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(slipElement).save().then(() => {
            if (btnTop) btnTop.innerHTML = originalTopText;
            if (btnBottom) btnBottom.innerHTML = originalBottomText;
        }).catch(err => {
            console.warn("html2pdf failed, falling back to print dialog:", err);
            if (btnTop) btnTop.innerHTML = originalTopText;
            if (btnBottom) btnBottom.innerHTML = originalBottomText;
            window.print();
        });
    } else {
        if (btnTop) btnTop.innerHTML = originalTopText;
        if (btnBottom) btnBottom.innerHTML = originalBottomText;
        window.print();
    }
};

// --- Email Forwarding for Accounting Slip ---
window.openEmailModal = function() {
    const emailModal = document.getElementById('email-modal');
    if (!emailModal) return;

    const docNo = document.getElementById('slip-doc-no')?.textContent || '-';
    const userName = document.getElementById('slip-user-name')?.textContent || '-';
    const userPos = document.getElementById('slip-user-position')?.textContent || '-';
    const carPlate = document.getElementById('slip-car-plate')?.textContent || '-';
    const carModel = document.getElementById('slip-car-model')?.textContent || '-';
    const purpose = document.getElementById('slip-purpose')?.textContent || '-';
    const dest = document.getElementById('slip-dest')?.textContent || '-';
    const dates = document.getElementById('slip-dates')?.textContent || '-';
    const days = document.getElementById('slip-days')?.textContent || '-';
    const mOut = document.getElementById('slip-mileage-out')?.textContent || '-';
    const mIn = document.getElementById('slip-mileage-in')?.textContent || '-';
    const mTotal = document.getElementById('slip-mileage-total')?.textContent || '-';

    const fuel = document.getElementById('slip-table-fuel')?.textContent || '0.00';
    const fuelNote = document.getElementById('slip-table-fuel-note')?.textContent || '-';
    const toll = document.getElementById('slip-table-toll')?.textContent || '0.00';
    const tollNote = document.getElementById('slip-table-toll-note')?.textContent || '-';
    const other = document.getElementById('slip-table-other')?.textContent || '0.00';
    const total = document.getElementById('slip-table-total')?.textContent || '0.00';

    const subject = `[ใบขอใช้รถยนต์และเบิกค่าใช้จ่าย] ทะเบียน ${carPlate} - ${userName} (${docNo})`;
    const body = `เรียน ฝ่ายบัญชีและการเงิน,

ขอนำส่งใบขอใช้รถยนต์และสรุปค่าใช้จ่ายในการเดินทาง (${docNo}) เพื่อดำเนินการเบิกจ่ายตามระเบียบบริษัทฯ รายละเอียดดังนี้:

• ผู้ขอใช้รถ / ผู้ขับขี่: ${userName} (ตำแหน่ง: ${userPos})
• ข้อมูลยานพาหนะ: ทะเบียน ${carPlate} (${carModel})
• วัตถุประสงค์: ${purpose}
• สถานที่ปลายทาง: ${dest}
• กำหนดการเดินทาง: ${dates} (รวม ${days})
• ระยะทางใช้งานจริง: ${mTotal} (ไมล์ออก: ${mOut} - ไมล์เข้า: ${mIn})

สรุปรายการค่าใช้จ่ายที่ขอเบิกแนบบิล:
1. ค่าน้ำมันเชื้อเพลิง: ${fuel} บาท (${fuelNote})
2. ค่าทางด่วน / ผ่านทาง: ${toll} บาท (${tollNote})
3. ค่าใช้จ่ายอื่นๆ: ${other} บาท
---------------------------------------------
รวมเป็นเงินที่ขอเบิกจ่ายทั้งสิ้น: ${total} บาท

(หมายเหตุ: ได้แนบสลิป/ใบเสร็จรับเงินค่าน้ำมันและค่าทางด่วนฉบับจริง เพื่อส่งมอบให้ฝ่ายบัญชีเรียบร้อยแล้ว)

ขอแสดงความนับถือ,
${userName}`;

    const toInput = document.getElementById('email-recipients');
    if (toInput) toInput.value = 'sisintegration005@gmail.com';

    const ccInput = document.getElementById('email-cc');
    if (ccInput) {
        const userEmail = (document.getElementById('slip-user-email')?.textContent || '').trim();
        if (userEmail && userEmail !== '-' && userEmail.includes('@') && !userEmail.includes('sisintegration005')) {
            ccInput.value = userEmail;
        } else {
            ccInput.value = '';
        }
    }

    document.getElementById('email-subject').value = subject;
    document.getElementById('email-body').value = body;

    emailModal.classList.remove('hidden');
    emailModal.style.display = 'flex';
    setTimeout(() => emailModal.classList.add('show', 'opacity-100'), 10);
};

window.closeEmailModal = function() {
    const emailModal = document.getElementById('email-modal');
    if (!emailModal) return;
    emailModal.classList.remove('show', 'opacity-100');
    setTimeout(() => {
        emailModal.classList.add('hidden');
        emailModal.style.display = 'none';
    }, 250);
};

window.sendViaGmail = function() {
    const to = (document.getElementById('email-recipients')?.value || 'sisintegration005@gmail.com').trim();
    const cc = (document.getElementById('email-cc')?.value || '').trim();
    const su = document.getElementById('email-subject')?.value || '';
    const body = document.getElementById('email-body')?.value || '';
    
    let gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
    if (cc) {
        gmailUrl += `&cc=${encodeURIComponent(cc)}`;
    }
    window.open(gmailUrl, '_blank');
};

window.sendViaMailto = function() {
    const to = (document.getElementById('email-recipients')?.value || 'sisintegration005@gmail.com').trim();
    const cc = (document.getElementById('email-cc')?.value || '').trim();
    const su = document.getElementById('email-subject')?.value || '';
    const body = document.getElementById('email-body')?.value || '';
    
    let mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
    if (cc) {
        mailtoUrl += `&cc=${encodeURIComponent(cc)}`;
    }
    window.location.href = mailtoUrl;
};

window.copyEmailBody = function() {
    const body = document.getElementById('email-body').value;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(body).then(() => {
            const btn = document.getElementById('btn-copy-email');
            const og = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check text-green-600"></i> คัดลอกสำเร็จ!';
            setTimeout(() => btn.innerHTML = og, 2000);
        });
    } else {
        alert("กรุณาเลือกและคัดลอกข้อความในกล่องด้วยตนเองครับ");
    }
};

function initLocalCache() {
    try {
        const cachedUsers = localStorage.getItem('sis_users');
        const cachedCars = localStorage.getItem('sis_cars');
        const cachedHistory = localStorage.getItem('sis_history');
        const cachedMaint = localStorage.getItem('sis_maintenance');
        const cachedTax = localStorage.getItem('sis_tax_insurance');

        userDB = cachedUsers ? JSON.parse(cachedUsers) : DEFAULT_USERS;
        vehicleDB = cachedCars ? JSON.parse(cachedCars) : DEFAULT_CARS;
        if (cachedHistory && window.appState) {
            window.appState.bookings = JSON.parse(cachedHistory);
            if (window.appState.bookings && window.appState.bookings.length > 0) {
                window.appState.isHistoryLoaded = true;
            }
        }
        if (window.appState) {
            window.appState.maintenance = cachedMaint ? JSON.parse(cachedMaint) : DEFAULT_MAINTENANCE;
            window.appState.taxInsurance = cachedTax ? JSON.parse(cachedTax) : DEFAULT_TAX_INSURANCE;
        }
    } catch(e) {
        console.warn("Using fallback master data", e);
        userDB = DEFAULT_USERS;
        vehicleDB = DEFAULT_CARS;
        if (window.appState) {
            window.appState.maintenance = DEFAULT_MAINTENANCE;
            window.appState.taxInsurance = DEFAULT_TAX_INSURANCE;
        }
    }
}

// --- Modal Handlers for Maintenance & Tax/Insurance ---
let pendingMaintPhotos = []; // [{ name, mimeType, base64, dataUrl }]

function compressImageFile(file, maxDim = 1280, quality = 0.78) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
        reader.onload = (ev) => {
            const img = new Image();
            img.onerror = () => reject(new Error("ไฟล์รูปภาพไม่ถูกต้อง"));
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    if (w >= h) {
                        h = Math.round((h * maxDim) / w);
                        w = maxDim;
                    } else {
                        w = Math.round((w * maxDim) / h);
                        h = maxDim;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                const mimeType = 'image/jpeg';
                const dataUrl = canvas.toDataURL(mimeType, quality);
                const base64 = dataUrl.split(',')[1];
                resolve({ name: file.name, mimeType, base64, dataUrl });
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

window.handleMaintenancePhotoSelect = async function(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const maxPhotos = 5;
    const remaining = maxPhotos - pendingMaintPhotos.length;
    if (remaining <= 0) {
        alert(`แนบรูปได้สูงสุด ${maxPhotos} รูปต่อรายการครับ`);
        e.target.value = '';
        return;
    }

    const toProcess = files.slice(0, remaining);
    if (files.length > remaining) {
        alert(`แนบรูปได้สูงสุด ${maxPhotos} รูป ระบบจะเลือกเพิ่มให้ ${remaining} รูปแรกครับ`);
    }

    for (const file of toProcess) {
        if (!file.type.startsWith('image/')) continue;
        try {
            const compressed = await compressImageFile(file);
            pendingMaintPhotos.push(compressed);
        } catch (err) {
            console.warn("Image compress error:", err);
        }
    }
    e.target.value = '';
    renderMaintenancePhotoPreviews();
};

window.removeMaintenancePhoto = function(idx) {
    pendingMaintPhotos.splice(idx, 1);
    renderMaintenancePhotoPreviews();
};

function renderMaintenancePhotoPreviews() {
    const container = document.getElementById('maint-photo-preview');
    if (!container) return;
    if (!pendingMaintPhotos.length) {
        container.classList.add('hidden');
        container.innerHTML = '';
        return;
    }
    container.classList.remove('hidden');
    container.innerHTML = pendingMaintPhotos.map((p, idx) => `
        <div class="relative group rounded-lg overflow-hidden border border-gray-200 aspect-square bg-gray-100">
            <img src="${p.dataUrl}" alt="preview" class="w-full h-full object-cover">
            <button type="button" onclick="removeMaintenancePhoto(${idx})" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[10px] flex items-center justify-center shadow" title="ลบรูปนี้">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
    `).join('');
}

window.openMaintenancePhotoModal = function(encodedUrls, encodedTitle) {
    const modal = document.getElementById('maint-photo-modal');
    const body = document.getElementById('maint-photo-modal-body');
    const titleEl = document.getElementById('maint-photo-modal-title');
    if (!modal || !body) return;

    let urls = [];
    try { urls = JSON.parse(decodeURIComponent(encodedUrls)); } catch(e) {}
    const title = encodedTitle ? decodeURIComponent(encodedTitle) : 'รูปภาพงานซ่อมบำรุง';
    if (titleEl) titleEl.textContent = title;

    body.innerHTML = urls.map((url, idx) => {
        const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        const fileId = match ? match[1] : null;
        const previewSrc = fileId ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000` : url;
        return `
            <div class="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm flex flex-col">
                <div class="aspect-video bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img src="${previewSrc}" alt="รูปงานซ่อม ${idx + 1}" class="w-full h-full object-contain" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'text-xs text-gray-400 p-4 text-center\\'><i class=\\'fa-solid fa-image text-2xl mb-1 block\\'></i>คลิกเปิดดูใน Google Drive ด้านล่าง</div>'">
                </div>
                <div class="p-2.5 flex justify-between items-center bg-white border-t border-gray-100 text-xs">
                    <span class="font-semibold text-gray-700">รูปที่ ${idx + 1}</span>
                    <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-sky-600 hover:text-sky-800 font-medium inline-flex items-center gap-1">
                        <i class="fa-solid fa-up-right-from-square"></i> เปิดใน Google Drive
                    </a>
                </div>
            </div>
        `;
    }).join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => modal.classList.remove('opacity-0'), 20);
};

window.closeMaintenancePhotoModal = function() {
    const modal = document.getElementById('maint-photo-modal');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 200);
};

window.openMaintenanceModal = function(prefillPlate) {
    const modal = document.getElementById('maint-modal');
    if (!modal) return;
    
    // Default date to today (Bangkok YMD)
    const todayYMD = toBangkokYMD(new Date());
    const dateInput = document.getElementById('maint-date');

    // Reset fields & pending photos
    document.getElementById('maint-form')?.reset();
    pendingMaintPhotos = [];
    renderMaintenancePhotoPreviews();
    if (dateInput) dateInput.value = todayYMD;

    if (prefillPlate) {
        const carSelect = document.getElementById('maint-car-select');
        if (carSelect) carSelect.value = prefillPlate;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => modal.classList.remove('opacity-0'), 20);
};

window.closeMaintenanceModal = function() {
    const modal = document.getElementById('maint-modal');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 200);
};

window.submitMaintenanceForm = async function(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-submit-maint');
    const originalText = btn ? btn.innerHTML : '';
    const hasPhotos = pendingMaintPhotos.length > 0;
    if (btn) {
        btn.innerHTML = hasPhotos
            ? `<i class="fa-solid fa-spinner fa-spin mr-1"></i> กำลังอัปโหลดรูป (${pendingMaintPhotos.length}) และบันทึก...`
            : '<i class="fa-solid fa-spinner fa-spin mr-1"></i> กำลังบันทึก...';
        btn.disabled = true;
    }

    const plate = document.getElementById('maint-car-select').value;
    const serviceDate = document.getElementById('maint-date').value;
    const category = document.getElementById('maint-cat').value;
    const status = document.getElementById('maint-status').value;
    const items = document.getElementById('maint-items').value;
    const mileage = document.getElementById('maint-mileage').value;
    const nextMileage = document.getElementById('maint-next-mileage').value;
    const garage = document.getElementById('maint-garage').value;
    const cost = document.getElementById('maint-cost').value || 0;
    const requester = document.getElementById('maint-requester').value;
    const notes = document.getElementById('maint-notes').value;

    const id = "MNT-" + new Date().getFullYear() + String(new Date().getMonth()+1).padStart(2, '0') + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();

    const imagesPayload = pendingMaintPhotos.map(p => ({
        name: p.name,
        mimeType: p.mimeType,
        base64: p.base64
    }));

    const newEntry = {
        "รหัสรายการ": id,
        "วันที่เข้าซ่อม": serviceDate,
        "ทะเบียนรถ": plate,
        "ประเภทงาน": category,
        "รายการซ่อม/เช็คระยะ": items,
        "เลขไมล์เข้าซ่อม": mileage ? Number(mileage) : "",
        "เลขไมล์รอบถัดไป": nextMileage ? Number(nextMileage) : "",
        "อู่หรือศูนย์บริการ": garage,
        "ค่าใช้จ่าย": Number(cost),
        "ผู้ส่งซ่อม": requester,
        "สถานะ": status,
        "หมายเหตุ/เลขที่ใบเสร็จ": notes,
        "รูปภาพประกอบ": ""
    };

    // Async Google Apps Script sync
    const payload = {
        action: "create_maintenance",
        id: id,
        plate: plate,
        serviceDate: serviceDate,
        category: category,
        status: status,
        items: items,
        mileage: mileage,
        nextMileage: nextMileage,
        garage: garage,
        cost: cost,
        requester: requester,
        notes: notes,
        images: imagesPayload
    };

    try {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        });
        let resData = {};
        try { resData = await res.json(); } catch(parseErr) {}
        if (resData && Array.isArray(resData.imageUrls) && resData.imageUrls.length > 0) {
            newEntry["รูปภาพประกอบ"] = resData.imageUrls.join("\n");
        }

        appState.maintenance.unshift(newEntry);
        try { localStorage.setItem('sis_maintenance', JSON.stringify(appState.maintenance)); } catch(err){}
        appState.renderMaintenance();
        pendingMaintPhotos = [];
        renderMaintenancePhotoPreviews();
        closeMaintenanceModal();

        const photoMsg = (resData.imageUrls && resData.imageUrls.length > 0)
            ? ` (อัปโหลดรูปเข้า Google Drive แล้ว ${resData.imageUrls.length} รูป)`
            : '';
        alert(`✅ บันทึกงานซ่อมบำรุงเรียบร้อยแล้ว${photoMsg} และส่งแจ้งเตือนเข้า Telegram แล้วครับ`);
    } catch(err) {
        console.warn("Maintenance submit error:", err);
        appState.maintenance.unshift(newEntry);
        try { localStorage.setItem('sis_maintenance', JSON.stringify(appState.maintenance)); } catch(e2){}
        appState.renderMaintenance();
        closeMaintenanceModal();
        alert("บันทึกข้อมูลในเครื่องเรียบร้อยแล้ว (ไม่สามารถติดต่อเซิร์ฟเวอร์เพื่ออัปโหลดรูปได้ในขณะนี้)");
    } finally {
        if (btn) {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }
};

window.openTaxModal = function(prefillPlate) {
    const modal = document.getElementById('tax-modal');
    if (!modal) return;

    document.getElementById('tax-form')?.reset();
    const carSelect = document.getElementById('tax-car-select');
    if (prefillPlate && carSelect) {
        carSelect.value = prefillPlate;
    }
    onTaxCarSelected();
    onRenewTypeChanged();

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => modal.classList.remove('opacity-0'), 20);
};

window.closeTaxModal = function() {
    const modal = document.getElementById('tax-modal');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 200);
};

window.onTaxCarSelected = function() {
    const plate = document.getElementById('tax-car-select')?.value;
    const box = document.getElementById('tax-current-status-box');
    if (!plate || !box) return;

    const carData = (appState.taxInsurance || []).find(c => (c['ทะเบียนรถ'] || c['plate']) === plate);
    if (!carData) {
        box.classList.add('hidden');
        return;
    }

    const taxExp = formatDateShort(carData['วันหมดอายุภาษี'] || '-');
    const prbExp = formatDateShort(carData['วันหมดอายุพรบ'] || '-');
    const insExp = formatDateShort(carData['วันหมดอายุประกัน'] || '-');
    const insComp = carData['บริษัทประกัน'] || '-';
    const insType = carData['ประเภทประกัน'] || '-';
    const policyNo = carData['เลขที่กรมธรรม์'] || '';

    box.classList.remove('hidden');
    box.innerHTML = `
        <p class="font-semibold text-slate-700"><i class="fa-solid fa-circle-info text-sky-600 mr-1"></i> ข้อมูลวันหมดอายุปัจจุบัน:</p>
        <div class="grid grid-cols-3 gap-2 text-[11px] pt-1">
            <div><span class="text-gray-500">ภาษี:</span> <span class="font-bold text-gray-800">${taxExp}</span></div>
            <div><span class="text-gray-500">พ.ร.บ.:</span> <span class="font-bold text-gray-800">${prbExp}</span></div>
            <div><span class="text-gray-500">ประกัน:</span> <span class="font-bold text-gray-800">${insExp}</span></div>
        </div>
        <p class="text-[11px] text-gray-500 mt-1">ประกันภัย: <span class="font-medium text-gray-700">${insComp} (${insType})</span></p>
    `;

    // Pre-fill insurance fields if available
    const compInput = document.getElementById('tax-company');
    const typeSelect = document.getElementById('tax-ins-type');
    const policyInput = document.getElementById('tax-policy-no');
    if (compInput && insComp !== '-') compInput.value = insComp;
    if (typeSelect && insType !== '-') typeSelect.value = insType;
    if (policyInput && policyNo !== '-') policyInput.value = policyNo;

    // Auto set default next year expiry
    autoSetNextYearExpiry();
};

window.onRenewTypeChanged = function() {
    const renewType = document.getElementById('tax-renew-type')?.value;
    const insSection = document.getElementById('tax-ins-details-section');
    if (!insSection) return;

    if (renewType === 'tax' || renewType === 'prb') {
        insSection.classList.add('hidden');
    } else {
        insSection.classList.remove('hidden');
    }
    autoSetNextYearExpiry();
};

window.autoSetNextYearExpiry = function() {
    const plate = document.getElementById('tax-car-select')?.value;
    const renewType = document.getElementById('tax-renew-type')?.value;
    const expiryInput = document.getElementById('tax-new-expiry');
    if (!expiryInput) return;

    const carData = (appState.taxInsurance || []).find(c => (c['ทะเบียนรถ'] || c['plate']) === plate);
    let baseDateStr = '';
    if (carData) {
        if (renewType === 'tax') baseDateStr = carData['วันหมดอายุภาษี'];
        else if (renewType === 'prb') baseDateStr = carData['วันหมดอายุพรบ'];
        else if (renewType === 'insurance') baseDateStr = carData['วันหมดอายุประกัน'];
        else baseDateStr = carData['วันหมดอายุภาษี'] || carData['วันหมดอายุพรบ'];
    }

    let targetDate = new Date();
    if (baseDateStr) {
        const ymd = toBangkokYMD(baseDateStr);
        if (ymd) {
            const parts = ymd.split('-');
            targetDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        }
    }

    // Add 1 year
    targetDate.setFullYear(targetDate.getFullYear() + 1);
    expiryInput.value = toBangkokYMD(targetDate);
};

window.submitTaxRenewalForm = async function(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-submit-tax');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i> กำลังบันทึก...';
        btn.disabled = true;
    }

    const plate = document.getElementById('tax-car-select').value;
    const renewType = document.getElementById('tax-renew-type').value;
    const newExpiry = document.getElementById('tax-new-expiry').value;
    const cost = document.getElementById('tax-cost').value || 0;
    const company = document.getElementById('tax-company').value;
    const insType = document.getElementById('tax-ins-type').value;
    const policyNo = document.getElementById('tax-policy-no').value;
    const notes = document.getElementById('tax-notes').value;

    const car = vehicleDB.find(v => (v['ทะเบียนรถ'] || v['Plate']) === plate);
    const model = car ? (car['รุ่น'] || car['Model'] || '') : '';
    const manager = car ? (car['ชื่อคนดูแล'] || car['Manager'] || '-') : '-';

    // Update in local cache
    let targetCar = appState.taxInsurance.find(c => (c['ทะเบียนรถ'] || c['plate']) === plate);
    if (!targetCar) {
        targetCar = { "ทะเบียนรถ": plate, "รุ่น": model, "ผู้ดูแล": manager };
        appState.taxInsurance.push(targetCar);
    }

    if (renewType === 'tax' || renewType === 'all') {
        targetCar['วันหมดอายุภาษี'] = newExpiry;
        targetCar['ค่าใช้จ่ายภาษีล่าสุด'] = Number(cost);
    }
    if (renewType === 'prb' || renewType === 'all') {
        targetCar['วันหมดอายุพรบ'] = newExpiry;
    }
    if (renewType === 'insurance' || renewType === 'all') {
        targetCar['วันหมดอายุประกัน'] = newExpiry;
        targetCar['ค่าเบี้ยประกันล่าสุด'] = Number(cost);
        if (company) targetCar['บริษัทประกัน'] = company;
        if (insType) targetCar['ประเภทประกัน'] = insType;
        if (policyNo) targetCar['เลขที่กรมธรรม์'] = policyNo;
    }
    if (notes) {
        const prev = targetCar['หมายเหตุ'] || '';
        targetCar['หมายเหตุ'] = notes + (prev ? ' | ' + prev : '');
    }

    try { localStorage.setItem('sis_tax_insurance', JSON.stringify(appState.taxInsurance)); } catch(err){}
    appState.renderTaxInsurance();
    closeTaxModal();

    // Async Google Apps Script sync
    const payload = {
        action: "renew_tax_insurance",
        plate: plate,
        model: model,
        manager: manager,
        renewType: renewType,
        newExpiry: newExpiry,
        taxExpiry: (renewType === 'tax' || renewType === 'all') ? newExpiry : undefined,
        prbExpiry: (renewType === 'prb' || renewType === 'all') ? newExpiry : undefined,
        insExpiry: (renewType === 'insurance' || renewType === 'all') ? newExpiry : undefined,
        cost: cost,
        taxCost: (renewType === 'tax' || renewType === 'all') ? cost : undefined,
        insCost: (renewType === 'insurance' || renewType === 'all') ? cost : undefined,
        insCompany: company,
        insType: insType,
        policyNo: policyNo,
        notes: notes
    };

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        });
        alert("✅ บันทึกการต่ออายุเรียบร้อยแล้ว และส่งแจ้งเตือนเข้า Telegram แล้วครับ");
    } catch(err) {
        console.warn("Tax renewal submit error:", err);
        alert("บันทึกข้อมูลในเครื่องเรียบร้อยแล้ว (จะซิงค์กับเซิร์ฟเวอร์เมื่อมีการเชื่อมต่อ)");
    } finally {
        if (btn) {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. นำข้อมูลพนักงานและรถจากแคช/ค่าเริ่มต้นใส่ Dropdown ทันที 0ms ไม่ต้องรอ API
    initLocalCache();
    appState.populateDropdowns();
    if (appState.bookings && appState.bookings.length > 0) {
        appState.renderDashboard();
        appState.renderTimeline();
    }
    appState.renderMaintenance();
    appState.renderTaxInsurance();
    appState.renderDailySummary(toBangkokYMD(new Date()));

    // 2. ซิงค์ข้อมูลล่าสุดกับ Google Sheets ในเบื้องหลัง (Background Sync)
    appState.fetchAllData();

    // Clock
    const datetimeEl = document.getElementById('current-datetime');
    function updateClock() {
        if (datetimeEl) datetimeEl.textContent = new Date().toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Listeners for Dropdowns
    const reqUserSelect = document.getElementById('req-user');
    const vehPlateSelect = document.getElementById('veh-plate');

    if(reqUserSelect) {
        reqUserSelect.addEventListener('change', (e) => {
            const u = userDB[e.target.value];
            document.getElementById('user-info-card').classList.remove('hidden');
            document.getElementById('info-email').textContent = u['Email'] || u['อีเมล'] || '-';
            document.getElementById('info-tel').textContent = u['Tel'] || u['เบอร์โทร'] || '-';
            document.getElementById('info-position').textContent = u['Position'] || u['ตำแหน่ง'] || '-';
            updatePreview();
        });
    }

    if(vehPlateSelect) {
        vehPlateSelect.addEventListener('change', (e) => {
            const c = vehicleDB.find(v => (v['ทะเบียนรถ'] || v['Plate']) === e.target.value);
            document.getElementById('car-info-card').classList.remove('hidden');
            document.getElementById('info-model').textContent = c['รุ่น'] || c['Model'] || '-';
            document.getElementById('info-manager').textContent = c['ชื่อคนดูแล'] || c['Manager'] || '-';
            updatePreview();
        });
    }

    // Dashboard Filters Event Listeners
    document.getElementById('filter-status')?.addEventListener('change', () => appState.renderDashboard());
    document.getElementById('dash-search')?.addEventListener('input', () => appState.renderDashboard());

    // Booking Form Submit Logic
    const bookingForm = document.getElementById('booking-form');
    if(bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (bookingForm.checkValidity()) {
                const dtStart = document.getElementById('dt-start');
                const dtEnd = document.getElementById('dt-end');
                const dtError = document.getElementById('dt-error');
                
                if (new Date(dtStart.value) > new Date(dtEnd.value)) {
                    dtError.classList.remove('hidden');
                    return;
                }
                dtError.classList.add('hidden');

                // หากประวัติการจองยังโหลดไม่เสร็จ ให้รอโหลดข้อมูลจริงก่อน เพื่อป้องกันการจองซ้ำ
                if (!appState.isHistoryLoaded && (!appState.bookings || appState.bookings.length === 0)) {
                    const btn = document.getElementById('btn-submit');
                    const ogText = btn ? btn.innerHTML : '';
                    if (btn) {
                        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ตรวจสอบสถานะรถล่าสุด...';
                        btn.disabled = true;
                    }
                    try {
                        await appState.fetchAllData();
                    } catch(err) {
                        console.warn("Wait for history fetch error:", err);
                    } finally {
                        if (btn) {
                            btn.innerHTML = ogText;
                            btn.disabled = false;
                        }
                    }
                }

                // --- ระบบป้องกันการจองซ้ำ (เช็คช่วงเวลาและสถานะรถแบบ Timezone-safe) ---
                const newStartYMD = toBangkokYMD(dtStart.value);
                const newEndYMD = toBangkokYMD(dtEnd.value) || newStartYMD;
                const selectedPlate = (vehPlateSelect.value || '').trim();

                const overlapping = appState.bookings.find(b => {
                    const bPlate = (getVal(b, ['plate', 'ทะเบียนรถที่จอง', 'ทะเบียนรถ', 'ทะเบียน']) || '').toString().trim();
                    if (bPlate !== selectedPlate) return false;

                    let status = (getVal(b, ['status', 'สถานะ']) || '').toString().toLowerCase();
                    // ถ้ารถคืนแล้ว (completed) หรือถูกปฏิเสธ (rejected) ถือว่ารถว่าง
                    if (status.includes('reject') || status.includes('ปฏิเสธ') || status.includes('complete') || status.includes('คืนรถ')) return false;

                    let bStartRaw = getVal(b, ['fromdate', 'จากวันที่']);
                    let Auto_todate = getVal(b, ['todate', 'ถึงวันที่']);
                    let bEndRaw = (!Auto_todate || Auto_todate === '-') ? bStartRaw : Auto_todate;
                    
                    if (!bStartRaw || bStartRaw === '-') return false;
                    
                    const bStartYMD = toBangkokYMD(bStartRaw);
                    const bEndYMD = toBangkokYMD(bEndRaw) || bStartYMD;
                    if (!bStartYMD) return false;

                    // เช็คว่า วันที่จองใหม่ ทับซ้อนกับ วันที่จองเดิมที่ยังไม่คืนรถ หรือไม่
                    // (StartA <= EndB) และ (EndA >= StartB)
                    return (newStartYMD <= bEndYMD && newEndYMD >= bStartYMD);
                });

                if (overlapping) {
                    const existFrom = formatDateShort(getVal(overlapping, ['fromdate', 'จากวันที่']));
                    const existTo = formatDateShort(getVal(overlapping, ['todate', 'ถึงวันที่']));
                    const existUser = getVal(overlapping, ['email', 'คนจอง', 'ชื่อผู้จอง']);
                    const dateRangeText = (existFrom === existTo || existTo === '-') ? existFrom : `${existFrom} - ${existTo}`;
                    alert(`❌ ไม่สามารถจองได้!\nรถทะเบียน [ ${selectedPlate} ] มีการจองค้างอยู่แล้วในช่วงวันที่ ${dateRangeText}\nผู้จอง: ${existUser}\n\nกรุณาเลือกรถคันอื่น หรือเลือกวันเดินทางช่วงอื่นครับ`);
                    return;
                }
                // ----------------------------------------------------

                const selectedUser = userDB[reqUserSelect.value];
                const emailToSave = selectedUser ? (selectedUser['Email'] || selectedUser['Name'] || selectedUser['ชื่อ'] || '') : '';

                appState.currentPayload = {
                    action: "create",
                    bookingDatetime: (new Date()).toISOString(),
                    fromDate: dtStart.value,
                    toDate: dtEnd.value,
                    days: document.getElementById('dt-days').value,
                    email: emailToSave,
                    plate: vehPlateSelect.value,
                    purpose: document.getElementById('purpose').value,
                    destination: document.getElementById('dest').value,
                    mileageOut: document.getElementById('mileage-out').value || "",
                    fuelFee: document.getElementById('booking-fuel-fee')?.value || ""
                };
                
                document.getElementById('submit-modal').classList.remove('hidden');
            }
        });
    }

    const modalConfirm = document.getElementById('modal-confirm');
    const modalCancel = document.getElementById('modal-cancel');
    const submitModal = document.getElementById('submit-modal');
    
    if(modalCancel) modalCancel.addEventListener('click', () => submitModal.classList.add('hidden'));
    
    if(modalConfirm) {
        modalConfirm.addEventListener('click', async () => {
            const originalConfirmText = modalConfirm.innerHTML;
            modalConfirm.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังส่งคำขอ...';
            modalConfirm.disabled = true;

            const targetBtn = document.getElementById('btn-submit');
            const originalBtnText = targetBtn ? targetBtn.innerHTML : '';
            if (targetBtn) {
                targetBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังบันทึกข้อมูล...';
                targetBtn.disabled = true;
            }

            try {
                const response = await fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(appState.currentPayload),
                });
                const data = await response.json();

                if(data.status === "success") {
                    // Optimistic update: เพิ่มลง state และ localStorage ทันที ป้องกันการจองซ้ำทันที 100%
                    const nextRowIndex = (appState.bookings && appState.bookings.length > 0) 
                        ? (Math.max(...appState.bookings.map(b => parseInt(b._rowIndex) || 0)) + 1) 
                        : 2;

                    const newBookingRecord = {
                        _rowIndex: nextRowIndex,
                        "วันที่ เวลา ที่จอง": appState.currentPayload.bookingDatetime,
                        "คนจอง(Gmail)": appState.currentPayload.email,
                        "จากวันที่": appState.currentPayload.fromDate,
                        "ถึงวันที่": appState.currentPayload.toDate,
                        "จำนวนกี่วัน": appState.currentPayload.days,
                        "ไปทำอะไร": appState.currentPayload.purpose,
                        "ไปที่ไหน": appState.currentPayload.destination,
                        "ทะเบียนรถที่จอง": appState.currentPayload.plate,
                        "เลขไมล์ออก": appState.currentPayload.mileageOut || "",
                        "เลขไมล์เข้า": "",
                        "ค่าน้ำมัน": appState.currentPayload.fuelFee || "",
                        "ค่าทางด่วน": "",
                        "บัตรทางด่วนคงเหลือ": "",
                        "สถานะ": "รออนุมัติ",
                        "หมายเหตุ": ""
                    };
                    appState.bookings.push(newBookingRecord);
                    try { localStorage.setItem('sis_history', JSON.stringify(appState.bookings)); } catch(e){}
                    appState.renderDashboard();
                    appState.renderTimeline();

                    submitModal.classList.add('hidden');
                    alert(`✅ ส่งคำขอจองรถสำเร็จ!\nระบบได้บันทึกข้อมูลและส่งแจ้งเตือนไปยังผู้ดูแลเรียบร้อยแล้ว`);
                    resetBookingFormUI();
                    appState.fetchBookings(); // Sync silently in background
                } else {
                    submitModal.classList.add('hidden');
                    alert(`❌ ไม่สามารถทำการจองได้:\n${data.message || 'เกิดข้อผิดพลาดจากเซิร์ฟเวอร์'}`);
                }
            } catch(err) {
                submitModal.classList.add('hidden');
                alert("❌ ไม่สามารถติดต่อเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต");
            } finally {
                modalConfirm.innerHTML = originalConfirmText;
                modalConfirm.disabled = false;
                if (targetBtn) {
                    targetBtn.innerHTML = originalBtnText;
                    targetBtn.disabled = false;
                }
            }
        });
    }

    // Auto-calculate Days
    const inputs = ['dt-start', 'dt-end'];
    inputs.forEach(id => {
        document.getElementById(id)?.addEventListener('change', () => {
            const start = document.getElementById('dt-start').value;
            const end = document.getElementById('dt-end').value;
            if(start && end) {
                const s = new Date(start); const e = new Date(end);
                if(e >= s) {
                    const days = Math.floor((e - s) / (1000 * 60 * 60 * 24)) + 1;
                    document.getElementById('dt-days').value = days + " วัน";
                } else {
                    document.getElementById('dt-days').value = "วันที่ไม่ถูกต้อง";
                }
            }
            updatePreview();
        });
    });

    ['purpose', 'dest', 'booking-fuel-fee'].forEach(id => document.getElementById(id)?.addEventListener('input', updatePreview));

    function resetBookingFormUI() {
        if (bookingForm) bookingForm.reset();
        document.getElementById('user-info-card')?.classList.add('hidden');
        document.getElementById('car-info-card')?.classList.add('hidden');
        document.getElementById('dt-error')?.classList.add('hidden');
        document.getElementById('pv-fuel-container')?.classList.add('hidden');
        ['pv-user', 'pv-email', 'pv-start', 'pv-end', 'pv-days', 'pv-purpose', 'pv-dest', 'pv-fuel', 'pv-plate', 'pv-model'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = '-';
        });
    }

    document.getElementById('btn-reset')?.addEventListener('click', () => {
        resetBookingFormUI();
    });

    function updatePreview() {
        const uIdx = document.getElementById('req-user').value;
        if(uIdx && userDB[uIdx]) {
            document.getElementById('pv-user').textContent = userDB[uIdx]['Name'] || userDB[uIdx]['ชื่อ'] || '-';
            document.getElementById('pv-email').textContent = userDB[uIdx]['Email'] || userDB[uIdx]['อีเมล'] || '-';
        }
        
        const s = document.getElementById('dt-start').value;
        const e = document.getElementById('dt-end').value;
        document.getElementById('pv-start').textContent = s ? new Date(s).toLocaleDateString('th-TH') : '-';
        document.getElementById('pv-end').textContent = e ? new Date(e).toLocaleDateString('th-TH') : '-';
        document.getElementById('pv-days').textContent = document.getElementById('dt-days').value || '-';
        
        document.getElementById('pv-purpose').textContent = document.getElementById('purpose').value || '-';
        document.getElementById('pv-dest').textContent = document.getElementById('dest').value || '-';
        
        const fuelVal = document.getElementById('booking-fuel-fee')?.value;
        const pvFuel = document.getElementById('pv-fuel');
        const pvFuelContainer = document.getElementById('pv-fuel-container');
        if (pvFuel && pvFuelContainer) {
            if (fuelVal && parseFloat(fuelVal) > 0) {
                pvFuel.textContent = parseFloat(fuelVal).toLocaleString() + ' บาท';
                pvFuelContainer.classList.remove('hidden');
            } else {
                pvFuel.textContent = '-';
                pvFuelContainer.classList.add('hidden');
            }
        }
        
        const p = document.getElementById('veh-plate').value;
        if(p) {
            document.getElementById('pv-plate').textContent = p;
            const c = vehicleDB.find(v => (v['ทะเบียนรถ'] || v['Plate']) === p);
            document.getElementById('pv-model').textContent = c ? (c['รุ่น'] || c['Model'] || '-') : '-';
        }
    }
});

// --- Daily Summary Widget & Modal Actions ---
window.shiftDailySummary = function(days) {
    let cur = window.appState.dailySummaryDate ? new Date(window.appState.dailySummaryDate + 'T00:00:00') : new Date();
    cur.setDate(cur.getDate() + days);
    const nextYMD = toBangkokYMD(cur);
    window.appState.renderDailySummary(nextYMD);
};

window.resetDailySummaryToday = function() {
    const todayYMD = toBangkokYMD(new Date());
    window.appState.renderDailySummary(todayYMD);
};

window.onDailyDateChanged = function() {
    const dateVal = document.getElementById('daily-summary-date')?.value;
    if (dateVal) {
        window.appState.renderDailySummary(dateVal);
    }
};

window.generateDailySummaryText = function(isHtml) {
    const data = window.appState.getDailySummaryData(window.appState.dailySummaryDate);
    let dateTitle = data.dateStr;
    try {
        const parts = data.dateStr.split('-');
        const dt = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        dateTitle = dt.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    } catch(e){}

    if (isHtml) {
        const inUseLines = data.inUseList.length > 0 
            ? data.inUseList.map(item => {
                const u = item.user.includes('@') ? item.user.split('@')[0] : item.user;
                const fuelText = item.fuelFee > 0 ? ` [เติมน้ำมัน ${item.fuelFee.toLocaleString()} บ.]` : '';
                return `• <b>${item.plate}</b>: ${u} - ${item.dest} (${item.purpose})${fuelText}`;
              }).join('\n')
            : '• ไม่มีรถที่กำลังปฏิบัติงาน';

        const retLines = data.returnedList.length > 0
            ? data.returnedList.map(item => {
                const u = item.user.includes('@') ? item.user.split('@')[0] : item.user;
                const distText = item.mileageDiff > 0 ? ` (วิ่ง ${item.mileageDiff.toLocaleString()} กม.)` : '';
                const fuelText = item.fuelFee > 0 ? ` [เติมน้ำมัน ${item.fuelFee.toLocaleString()} บ.]` : '';
                return `• <b>${item.plate}</b>: ${u}${distText}${fuelText}`;
              }).join('\n')
            : '• ยังไม่มีรถคืน';

        const availLines = data.availableCars.length > 0
            ? data.availableCars.map(c => `• <b>${c['ทะเบียนรถ'] || c['Plate']}</b> (${c['รุ่น'] || c['Model'] || '-'})`).join('\n')
            : '• ไม่มีรถว่าง';

        return `📊 <b>สรุปการใช้รถ SIS ประจำวันที่ ${dateTitle}</b>\n` +
               `---------------------------------\n` +
               `🚗 <b>รถที่อยู่ระหว่างปฏิบัติงาน (${data.inUseList.length} คัน):</b>\n${inUseLines}\n\n` +
               `✅ <b>รถที่คืนแล้วในวัน (${data.returnedList.length} คัน):</b>\n${retLines}\n\n` +
               `🅿️ <b>รถว่างพร้อมใช้งาน (${data.availableCars.length} คัน):</b>\n${availLines}\n\n` +
               `📈 <b>สรุปรวม:</b>\n` +
               `- คำขอใช้งานทั้งสิ้น: ${data.activeBookings.length} รายการ\n` +
               `- ระยะทางที่วิ่งรวมวันนี้: ${data.totalMileage.toLocaleString()} กม.` +
               (data.totalFuel > 0 ? `\n- ยอดเติมน้ำมันรวมวันนี้: ${data.totalFuel.toLocaleString()} บาท` : '');
    } else {
        const inUseLines = data.inUseList.length > 0 
            ? data.inUseList.map(item => {
                const u = item.user.includes('@') ? item.user.split('@')[0] : item.user;
                const fuelText = item.fuelFee > 0 ? ` [เติมน้ำมัน ${item.fuelFee.toLocaleString()} บ.]` : '';
                return `• ${item.plate}: ${u} - ${item.dest} (${item.purpose})${fuelText}`;
              }).join('\n')
            : '• ไม่มีรถที่กำลังปฏิบัติงาน';

        const retLines = data.returnedList.length > 0
            ? data.returnedList.map(item => {
                const u = item.user.includes('@') ? item.user.split('@')[0] : item.user;
                const distText = item.mileageDiff > 0 ? ` (วิ่ง ${item.mileageDiff.toLocaleString()} กม.)` : '';
                const fuelText = item.fuelFee > 0 ? ` [เติมน้ำมัน ${item.fuelFee.toLocaleString()} บ.]` : '';
                return `• ${item.plate}: ${u}${distText}${fuelText}`;
              }).join('\n')
            : '• ยังไม่มีรถคืน';

        const availLines = data.availableCars.length > 0
            ? data.availableCars.map(c => `• ${c['ทะเบียนรถ'] || c['Plate']} (${c['รุ่น'] || c['Model'] || '-'})`).join('\n')
            : '• ไม่มีรถว่าง';

        return `📊 สรุปการใช้รถ SIS ประจำวันที่ ${dateTitle}\n` +
               `---------------------------------\n` +
               `🚗 รถที่อยู่ระหว่างปฏิบัติงาน (${data.inUseList.length} คัน):\n${inUseLines}\n\n` +
               `✅ รถที่คืนแล้วในวัน (${data.returnedList.length} คัน):\n${retLines}\n\n` +
               `🅿️ รถว่างพร้อมใช้งาน (${data.availableCars.length} คัน):\n${availLines}\n\n` +
               `📈 สรุปรวม:\n` +
               `- คำขอใช้งานทั้งสิ้น: ${data.activeBookings.length} รายการ\n` +
               `- ระยะทางที่วิ่งรวมวันนี้: ${data.totalMileage.toLocaleString()} กม.` +
               (data.totalFuel > 0 ? `\n- ยอดเติมน้ำมันรวมวันนี้: ${data.totalFuel.toLocaleString()} บาท` : '');
    }
};

window.openDailySummaryModal = function() {
    const modal = document.getElementById('daily-summary-modal');
    if (!modal) return;

    const data = window.appState.getDailySummaryData(window.appState.dailySummaryDate);
    const subtitle = document.getElementById('daily-modal-subtitle');
    const content = document.getElementById('daily-modal-content');

    let dateTitle = data.dateStr;
    try {
        const parts = data.dateStr.split('-');
        const dt = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        dateTitle = dt.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    } catch(e){}

    if (subtitle) subtitle.textContent = `ประจำวันที่ ${dateTitle}`;

    let html = '';

    // Summary Quick Stat Row
    html += `
        <div class="grid grid-cols-2 ${data.totalFuel > 0 ? 'sm:grid-cols-5' : 'sm:grid-cols-4'} gap-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
            <div class="text-center">
                <span class="text-[11px] text-gray-500 block">ออกปฏิบัติงาน</span>
                <span class="text-base font-bold text-amber-700 font-mono">${data.inUseList.length} คัน</span>
            </div>
            <div class="text-center border-l border-slate-200">
                <span class="text-[11px] text-gray-500 block">คืนแล้วในวัน</span>
                <span class="text-base font-bold text-emerald-700 font-mono">${data.returnedList.length} คัน</span>
            </div>
            <div class="text-center border-l border-slate-200">
                <span class="text-[11px] text-gray-500 block">ว่างพร้อมใช้</span>
                <span class="text-base font-bold text-sky-700 font-mono">${data.availableCars.length} คัน</span>
            </div>
            <div class="text-center border-l border-slate-200">
                <span class="text-[11px] text-gray-500 block">ระยะทางรวม</span>
                <span class="text-base font-bold text-slate-800 font-mono">${data.totalMileage.toLocaleString()} กม.</span>
            </div>
            ${data.totalFuel > 0 ? `
            <div class="text-center border-l border-slate-200 col-span-2 sm:col-span-1">
                <span class="text-[11px] text-amber-600 block">ยอดเติมน้ำมัน</span>
                <span class="text-base font-bold text-amber-700 font-mono">${data.totalFuel.toLocaleString()} ฿</span>
            </div>` : ''}
        </div>
    `;

    // 1. In Use
    html += `
        <div class="space-y-2">
            <h4 class="font-bold text-sm text-amber-900 flex items-center gap-2">
                <i class="fa-solid fa-car-side text-amber-600"></i> รถที่อยู่ระหว่างปฏิบัติงาน (${data.inUseList.length} คัน)
            </h4>
    `;
    if (data.inUseList.length === 0) {
        html += `<div class="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center text-gray-400 text-xs">ไม่มีรถที่อยู่ระหว่างปฏิบัติงานในวันนี้</div>`;
    } else {
        html += `<div class="space-y-2">`;
        data.inUseList.forEach(item => {
            const userName = item.user.includes('@') ? item.user.split('@')[0] : item.user;
            html += `
                <div class="p-3 bg-amber-50/50 border border-amber-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-bold text-sky-900 px-2 py-0.5 bg-white border border-sky-200 rounded font-mono text-xs">${item.plate}</span>
                            ${item.carModel ? `<span class="text-xs text-gray-600 font-medium">${item.carModel}</span>` : ''}
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status.includes('approve') ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-800'}">
                                ${item.status.includes('approve') ? 'อนุมัติแล้ว' : 'รออนุมัติ'}
                            </span>
                            ${item.fuelFee > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200"><i class="fa-solid fa-gas-pump mr-0.5"></i>${item.fuelFee.toLocaleString()} บ.</span>` : ''}
                        </div>
                        <p class="text-xs text-gray-700 mt-1">
                            <i class="fa-solid fa-user text-gray-400 mr-1"></i><b>${userName}</b>
                            <span class="text-gray-400 mx-1">|</span>
                            <i class="fa-solid fa-location-dot text-red-500 mr-1"></i>${item.dest}
                        </p>
                        ${item.purpose && item.purpose !== '-' ? `<p class="text-[11px] text-gray-500 mt-0.5"><i class="fa-solid fa-briefcase text-gray-400 mr-1"></i>${item.purpose}</p>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 self-end sm:self-center">
                        <button type="button" onclick="closeDailySummaryModal(); openReturnModal('${item.plate}', '${item.mOut || ''}', ${item.rowIndex || 0})" class="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold shadow-sm transition inline-flex items-center gap-1">
                            <i class="fa-solid fa-rotate-left"></i> คืนรถ
                        </button>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }
    html += `</div>`;

    // 2. Returned
    html += `
        <div class="space-y-2">
            <h4 class="font-bold text-sm text-emerald-900 flex items-center gap-2">
                <i class="fa-solid fa-circle-check text-emerald-600"></i> รถที่คืนแล้วในวัน (${data.returnedList.length} คัน)
            </h4>
    `;
    if (data.returnedList.length === 0) {
        html += `<div class="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center text-gray-400 text-xs">ยังไม่มีรถที่คืนในวันนี้</div>`;
    } else {
        html += `<div class="space-y-2">`;
        data.returnedList.forEach(item => {
            const userName = item.user.includes('@') ? item.user.split('@')[0] : item.user;
            html += `
                <div class="p-3 bg-emerald-50/40 border border-emerald-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-sky-900 px-2 py-0.5 bg-white border border-sky-200 rounded font-mono text-xs">${item.plate}</span>
                            ${item.carModel ? `<span class="text-xs text-gray-600 font-medium">${item.carModel}</span>` : ''}
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">คืนแล้ว</span>
                        </div>
                        <p class="text-xs text-gray-700 mt-1">
                            <i class="fa-solid fa-user text-gray-400 mr-1"></i><b>${userName}</b>
                            <span class="text-gray-400 mx-1">|</span>
                            <i class="fa-solid fa-location-dot text-red-500 mr-1"></i>${item.dest}
                        </p>
                    </div>
                    <div class="text-right self-end sm:self-center">
                        <span class="text-xs font-bold text-emerald-800 font-mono block">${item.mileageDiff > 0 ? `+${item.mileageDiff.toLocaleString()} กม.` : 'ไมล์ปกติ'}</span>
                        ${item.fuelFee > 0 ? `<span class="text-[11px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 block mt-0.5 whitespace-nowrap"><i class="fa-solid fa-gas-pump text-amber-500 mr-0.5"></i>${item.fuelFee.toLocaleString()} บ.</span>` : ''}
                        ${item.rowIndex ? `<button type="button" onclick="closeDailySummaryModal(); openSlipModal(${item.rowIndex})" class="text-[11px] text-sky-700 hover:underline mt-0.5 inline-block"><i class="fa-solid fa-file-invoice-dollar mr-0.5"></i>ดูใบรายงาน</button>` : ''}
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }
    html += `</div>`;

    // 3. Available Cars
    html += `
        <div class="space-y-2">
            <h4 class="font-bold text-sm text-sky-900 flex items-center gap-2">
                <i class="fa-solid fa-square-parking text-sky-600"></i> รถว่างพร้อมใช้งาน (${data.availableCars.length} คัน)
            </h4>
    `;
    if (data.availableCars.length === 0) {
        html += `<div class="p-3 bg-red-50 rounded-xl border border-red-100 text-center text-red-600 text-xs">ไม่มีรถว่างในวันนี้ รถทุกลำติดภารกิจ</div>`;
    } else {
        html += `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">`;
        data.availableCars.forEach(c => {
            const plate = c['ทะเบียนรถ'] || c['Plate'] || '-';
            const model = c['รุ่น'] || c['Model'] || '';
            const manager = c['ชื่อคนดูแล'] || c['Manager'] || '';
            html += `
                <div class="p-2.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                    <span class="font-bold text-sky-900 px-1.5 py-0.5 bg-white border border-sky-200 rounded font-mono text-xs">${plate}</span>
                    <p class="text-xs font-semibold text-gray-800 mt-1 truncate">${model}</p>
                    ${manager ? `<p class="text-[10px] text-gray-500 truncate"><i class="fa-solid fa-user-gear text-[9px] mr-1"></i>${manager}</p>` : ''}
                </div>
            `;
        });
        html += `</div>`;
    }
    html += `</div>`;

    if (content) content.innerHTML = html;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => modal.classList.remove('opacity-0'), 20);
};

window.closeDailySummaryModal = function() {
    const modal = document.getElementById('daily-summary-modal');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 200);
};

window.copyDailySummaryText = function() {
    const text = window.generateDailySummaryText(false);
    const btn = document.getElementById('btn-copy-daily-text');
    const og = btn ? btn.innerHTML : '';

    function onCopied() {
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-check text-emerald-600"></i> คัดลอกแล้ว!';
            setTimeout(() => { btn.innerHTML = og; }, 2000);
        }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onCopied).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            onCopied();
        });
    } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onCopied();
    }
};

window.sendDailySummaryToTelegram = async function() {
    const btnNav = document.getElementById('btn-send-daily-tg');
    const btnModal = document.getElementById('btn-modal-send-daily-tg');
    const ogNav = btnNav ? btnNav.innerHTML : '';
    const ogModal = btnModal ? btnModal.innerHTML : '';
    
    if (btnNav) {
        btnNav.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังส่ง...';
        btnNav.disabled = true;
    }
    if (btnModal) {
        btnModal.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังส่ง...';
        btnModal.disabled = true;
    }

    const summaryHtml = window.generateDailySummaryText(true);
    const dateStr = window.appState.dailySummaryDate || toBangkokYMD(new Date());

    try {
        let success = false;
        let lastError = null;

        // ขั้นตอนที่ 1: ส่งตรงเข้า Telegram Bot API แบบ POST (รวดเร็ว ทันที ไม่ต้องรอคิว)
        try {
            const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: summaryHtml,
                    parse_mode: 'HTML'
                })
            });
            const tgData = await tgRes.json();
            if (tgData && tgData.ok) {
                success = true;
            } else if (tgData && tgData.description) {
                lastError = tgData.description;
            }
        } catch (tgErr) {
            console.warn('Direct Telegram POST failed, trying GET fallback:', tgErr);
            lastError = tgErr.message;
        }

        // ขั้นตอนที่ 2: หาก POST ติดปัญหา ให้ลองแบบ GET (ข้าม CORS preflight ได้ 100%)
        if (!success) {
            try {
                const getUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(summaryHtml)}&parse_mode=HTML`;
                const tgGetRes = await fetch(getUrl);
                const tgGetData = await tgGetRes.json();
                if (tgGetData && tgGetData.ok) {
                    success = true;
                }
            } catch (getErr) {
                console.warn('Telegram GET fallback failed, trying GAS proxy:', getErr);
            }
        }

        // ขั้นตอนที่ 3: หากยังไม่สำเร็จ ให้ลองผ่าน Google Apps Script สำรอง
        if (!success) {
            try {
                const gasRes = await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'send_daily_summary',
                        date: dateStr,
                        message: summaryHtml,
                        summaryText: summaryHtml
                    })
                });
                const gasData = await gasRes.json();
                if (gasData && gasData.status === 'success') {
                    success = true;
                }
            } catch (gasErr) {
                console.warn('GAS proxy failed:', gasErr);
            }
        }

        if (success) {
            alert('✅ ส่งสรุปการใช้รถรายวันเข้ากลุ่ม Telegram "SIS อนุมัติการจองรถ" เรียบร้อยแล้ว!');
        } else {
            alert('⚠️ ไม่สามารถส่งเข้า Telegram ได้ในขณะนี้ (' + (lastError || 'การเชื่อมต่อขัดข้อง') + ')\n\n👉 ระบบขอแนะนำให้กดปุ่ม "คัดลอกข้อความสรุป" เพื่อนำไปวางส่งในกลุ่ม Telegram หรือ LINE ได้ทันทีครับ');
        }
    } catch(e) {
        console.error('Send daily summary error:', e);
        alert('⚠️ ไม่สามารถเชื่อมต่อระบบส่งข้อความได้ กรุณากด "คัดลอกข้อความสรุป" เพื่อวางส่งในกลุ่มแทนครับ');
    } finally {
        if (btnNav) {
            btnNav.innerHTML = ogNav;
            btnNav.disabled = false;
        }
        if (btnModal) {
            btnModal.innerHTML = ogModal;
            btnModal.disabled = false;
        }
    }
};

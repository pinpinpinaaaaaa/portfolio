const PORTFOLIO_DATA = {
	profile: {
		name: 'Devina',
		fullName: 'Devina Dewi Faustina Basam',
		location: 'Kota Harapan Indah',
		cvFile: 'CV_DevinaDewi.pdf',
		photo: 'assets/img/devina.png',
		aboutLead: {
			en: "I'm a Business and Systems Analyst with a developer background. I start with the real problem: I gather requirements, map the process and structure the data before anything gets designed, and I can build the system myself when needed.",
			id: 'Saya Business dan Systems Analyst dengan latar belakang developer. Saya mulai dari masalah sebenarnya: menggali kebutuhan, memetakan proses, dan menata data sebelum apa pun dirancang, dan saya bisa membangun sistemnya sendiri bila diperlukan.',
		},
		aboutText: {
			en: 'During my internship at LM FEB UI, I was the only analyst and developer on SIMASTER, an asset management system that replaced spreadsheets, paper forms and WhatsApp approvals. I handled requirements, process redesign, a 55-table data model, development and user validation, and the system is now live in production. I hold the IBM Systems Analyst Professional Certificate and a BNSP Data Analyst certification.',
			id: 'Selama magang di LM FEB UI, saya menjadi satu-satunya analis dan developer SIMASTER, sistem manajemen aset yang menggantikan spreadsheet, formulir kertas, dan persetujuan lewat WhatsApp. Saya menangani analisis kebutuhan, perancangan ulang proses, model data 55 tabel, pengembangan, hingga validasi pengguna, dan sistemnya kini sudah berjalan di production. Saya memegang IBM Systems Analyst Professional Certificate dan sertifikasi BNSP Data Analyst.',
		},
		aboutClosing: {
			en: "I'm detail-oriented, a fast learner, and I care about solutions that actually fit what people need.",
			id: 'Saya teliti, cepat belajar, dan peduli dengan solusi yang benar-benar sesuai kebutuhan pengguna.',
		},
		roles: {
			en: [
				'Business Analyst',
				'System Analyst',
				'Data Analyst',
				'Full-Stack Developer',
			],
			id: [
				'Analis Bisnis',
				'Analis Sistem',
				'Analis Data',
				'Pengembang Full-Stack',
			],
		},
		tags: {
			en: [
				'Business Analyst',
				'System Analyst',
				'Data Analyst',
				'Full-Stack Developer',
				'UI/UX',
			],
			id: [
				'Analis Bisnis',
				'Analis Sistem',
				'Analis Data',
				'Pengembang Full-Stack',
				'UI/UX',
			],
		},
	},

	contact: {
		email: 'vinafaustina1011@gmail.com',
		linkedin: {
			label: 'devina dewi',
			href: 'https://www.linkedin.com/in/devina-dewi-faustina-basam-092237341',
		},
		github: {
			label: 'github.com/pinpinpinaaaaaa',
			href: 'https://github.com/pinpinpinaaaaaa',
		},
		instagram: {
			label: '@vinafstn10',
			href: 'https://www.instagram.com/vinafstn10/',
		},
	},

	education: [
		{
			year: 'Jun 2022 - Aug 2026',
			title: 'S1 Teknik Informatika',
			org: 'Universitas Esa Unggul',
			desc: {
				en: 'Graduated with a degree in Informatics Engineering, GPA 3.86. Thesis: a multi-agent AI system with human review for drafting consulting proposals. Completed a Data Analysis Bootcamp and Dicoding Machine Learning training, and actively participated in technology and data seminars.',
				id: 'Lulus dari program studi Teknik Informatika dengan IPK 3,86. Skripsi: sistem multi-agen AI dengan peninjauan manusia untuk menyusun proposal konsultan. Menyelesaikan Bootcamp Data Analysis dan pelatihan Dicoding Machine Learning, serta aktif mengikuti seminar di bidang teknologi dan data.',
			},
		},
	],

	experience: [
		{
			year: 'Sep 2025 - Sep 2026',
			type: { en: 'Internship', id: 'Magang' },
			title: 'IT Intern',
			org: 'Lembaga Management FEB UI',
			desc: {
				en: 'Sole analyst and developer of SIMASTER, an asset management system with 17 modules and approval workflows, now live in production. Gathered requirements from General Affairs staff, redesigned the processes, modelled 55 tables and built the system in Laravel. Also built ProposalAI, a multi-agent AI proposal generator, as my thesis project.',
				id: 'Satu-satunya analis dan developer SIMASTER, sistem manajemen aset dengan 17 modul dan alur persetujuan, kini berjalan di production. Menggali kebutuhan dari staf General Affairs, merancang ulang proses, memodelkan 55 tabel, dan membangun sistemnya dengan Laravel. Juga membangun ProposalAI, generator proposal berbasis multi-agen AI, sebagai proyek skripsi.',
			},
		},
		{
			year: 'Mar - Aug 2025',
			type: { en: 'Internship', id: 'Magang' },
			title: 'Web Developer',
			org: 'PT. Malaka Teknologi Indonesia',
			desc: {
				en: 'Developed & maintained client websites using WordPress, implemented Figma designs into web pages (Elementor, HTML, CSS), supported UI/UX redesigns, and handled server management & website maintenance.',
				id: 'Mengembangkan & memelihara website klien menggunakan WordPress, mengimplementasikan desain Figma ke web (Elementor, HTML, CSS), mendukung redesign UI/UX, serta mengelola server & maintenance website.',
			},
		},
	],

	projects: [
		{
			title: 'SIMASTER: Asset Management System',
			category: ['system', 'web'],
			tag: { en: 'Live in Production', id: 'Sudah Production' },
			desc: {
				en: 'Integrated asset management system for LM FEB UI, now live. 17 modules, 55 tables, recorded approval workflows and public request forms. I was the sole analyst and developer.',
				id: 'Sistem manajemen aset terintegrasi untuk LM FEB UI yang kini sudah berjalan. 17 modul, 55 tabel, alur persetujuan yang tercatat, dan formulir permintaan publik. Saya satu-satunya analis dan developer.',
			},
			detail: {
				en: 'LM FEB UI managed assets, room bookings, vehicle requests, warehouse stock and procurement through spreadsheets, paper forms and approvals over WhatsApp, so decisions left no record and double bookings were possible. I mapped the manual workflows with General Affairs staff, wrote the requirements and business rules, redesigned the processes around one approval pattern, and modelled the data. I then built the system, validated it with users until the flows matched their work, and handed it over for production use. The case study includes a BRD, functional specification with traceability matrix, as-is and to-be processes, state and sequence diagrams, a data dictionary and a retrospective review.',
				id: 'LM FEB UI mengelola aset, peminjaman ruangan, permintaan kendaraan, stok gudang, dan pengadaan lewat spreadsheet, formulir kertas, dan persetujuan via WhatsApp, sehingga keputusan tidak tercatat dan bentrok jadwal bisa terjadi. Saya memetakan alur manual bersama staf General Affairs, menulis kebutuhan dan aturan bisnis, merancang ulang proses dengan satu pola persetujuan, dan memodelkan data. Setelah itu saya membangun sistemnya, memvalidasinya bersama pengguna sampai alurnya sesuai cara kerja mereka, lalu menyerahkannya untuk dipakai di production. Case study-nya memuat BRD, spesifikasi fungsional dengan traceability matrix, proses as-is dan to-be, state dan sequence diagram, data dictionary, serta retrospective review.',
			},
			highlights: {
				en: [
					'Live in production and run by LM FEB UI',
					'17 modules: assets, loans, room and vehicle booking, warehouse, procurement, RKAT budget and more',
					'55-table data model across 14 domains',
					'Recorded approvals with rejection reasons; availability checks prevent double booking',
					'Eight public forms and a status check for external parties',
					'Retrospective review of the delivered system with recommended fixes',
				],
				id: [
					'Sudah berjalan di production dan dioperasikan LM FEB UI',
					'17 modul: aset, peminjaman, booking ruangan dan kendaraan, gudang, pengadaan, anggaran RKAT, dan lainnya',
					'Model data 55 tabel dalam 14 domain',
					'Persetujuan tercatat beserta alasan penolakan; cek ketersediaan mencegah bentrok jadwal',
					'Delapan formulir publik dan cek status untuk pihak eksternal',
					'Retrospective review atas sistem yang diserahkan, lengkap dengan rekomendasi perbaikan',
				],
			},
			stack: ['BRD', 'RTM', 'ERD', 'UML', 'UAT', 'Laravel 12', 'MySQL', 'Blade', 'Tailwind CSS'],
			images: [
				'assets/img/asset-1.jpg',
				'assets/img/asset-2.jpg',
				'assets/img/asset-3.jpg',
			],
			year: '2025 - 2026',
			github: 'https://github.com/pinpinpinaaaaaa/simaster-case-study',
		},
		{
			title: 'ProposalAI: Multi-Agent Proposal Generator',
			category: ['system', 'web'],
			tag: { en: 'Thesis · AI with Human Review', id: 'Skripsi · AI dengan Peninjauan Manusia' },
			desc: {
				en: 'Eight AI agents draft a consulting proposal, budget and pitch deck from one RFP, with a consultant reviewing every step. Drafting time fell from 3 to 5 days to about 43 minutes in testing.',
				id: 'Delapan agen AI menyusun proposal, anggaran, dan pitch deck konsultan dari satu RFP, dengan konsultan meninjau setiap langkah. Waktu penyusunan turun dari 3 sampai 5 hari menjadi sekitar 43 menit dalam pengujian.',
			},
			detail: {
				en: 'At a management consulting firm, one consultant wrote the technical proposal, the budget and the pitch deck alone, in Word, Excel and PowerPoint, and numbers drifted between them. I analysed the process through observation, interviews and document study, then designed a seven-step wizard where AI agents draft each part and the consultant approves it before the next step starts. The AI never calculates money: budgets, taxes and three pricing schemes are computed by program code, and the internal and external budgets must match. A head of division gives final approval before anything is exported. The case study covers the BRD, functional specification with traceability matrix, process, system design and eight test scenarios.',
				id: 'Di sebuah firma konsultan manajemen, satu konsultan menyusun proposal teknis, anggaran, dan pitch deck sendirian di Word, Excel, dan PowerPoint, dan angka di antara ketiganya sering tidak sama. Saya menganalisis prosesnya lewat observasi, wawancara, dan studi dokumen, lalu merancang wizard tujuh langkah: agen AI menyusun tiap bagian dan konsultan menyetujuinya sebelum langkah berikutnya dimulai. AI tidak pernah menghitung uang: anggaran, pajak, dan tiga skema harga dihitung oleh kode program, dan total anggaran internal dan eksternal harus sama. Kepala divisi memberi persetujuan akhir sebelum dokumen diekspor. Case study-nya memuat BRD, spesifikasi fungsional dengan traceability matrix, proses, desain sistem, dan delapan skenario uji.',
			},
			highlights: {
				en: [
					'Eight specialised agents with a seven-step human review wizard',
					'Budget arithmetic in code, not AI: VAT, withholding tax, overhead and three pricing schemes',
					'Average drafting time 42 min 40 s against a 3 to 5 day baseline',
					'Budget accuracy test: zero difference against manual calculation',
					'SUS usability score 75.5 (Good) from five consultants',
					'Exports DOCX, XLSX with live formulas, and PPTX after final approval',
				],
				id: [
					'Delapan agen khusus dengan wizard peninjauan manusia tujuh langkah',
					'Perhitungan anggaran oleh kode, bukan AI: PPN, PPh, overhead, dan tiga skema harga',
					'Rata-rata waktu penyusunan 42 menit 40 detik dibanding baseline 3 sampai 5 hari',
					'Uji akurasi anggaran: nol selisih dibanding perhitungan manual',
					'Skor usability SUS 75,5 (Good) dari lima konsultan',
					'Ekspor DOCX, XLSX dengan rumus aktif, dan PPTX setelah persetujuan akhir',
				],
			},
			stack: ['BRD', 'RTM', 'ERD', 'UML', 'UAT', 'Laravel 11', 'MariaDB', 'Python (parsing)', 'OpenRouter LLM', 'Tailwind CSS'],
			images: ['assets/img/ai-proposal-1.jpg', 'assets/img/ai-proposal-2.jpg'],
			year: '2026',
			github: 'https://github.com/pinpinpinaaaaaa/ai-proposal-generator-case-study',
		},
		{
			title: 'Nusa ERP: Analysis Before Code',
			category: 'system',
			tag: { en: 'Business Analysis · In Progress', id: 'Analisis Bisnis · Berjalan' },
			desc: {
				en: 'ERP for a fictional halal food distributor, specified before any code is written and built module by module from January to July 2027.',
				id: 'ERP untuk distributor makanan halal fiktif, dispesifikasikan sebelum kode ditulis dan dibangun modul demi modul dari Januari sampai Juli 2027.',
			},
			detail: {
				en: 'PT Nusa Pangan Distribusi supplies about 850 outlets from 8 partner factories, with orders on WhatsApp, credit checked against a weekly spreadsheet and a 10-day month-end close. The blueprint phase produced a BRD with 37 business rules covering credit limits, discount authority, food compliance limits and Indonesian tax, order-to-cash processes in BPMN 2.0, 26 user stories with Gherkin acceptance criteria, a traceability matrix, use cases, status models, conceptual and physical data models, an OpenAPI draft and a test plan. Each later phase starts with its own specification.',
				id: 'PT Nusa Pangan Distribusi memasok sekitar 850 outlet dari 8 pabrik mitra, dengan pesanan lewat WhatsApp, cek kredit dari spreadsheet mingguan, dan tutup buku 10 hari. Fase blueprint menghasilkan BRD dengan 37 aturan bisnis tentang limit kredit, wewenang diskon, batas gizi produk, dan pajak Indonesia, proses order-to-cash dalam BPMN 2.0, 26 user story dengan acceptance criteria Gherkin, traceability matrix, use case, model status, model data konseptual dan fisik, draf OpenAPI, serta test plan. Setiap fase berikutnya dimulai dengan spesifikasinya sendiri.',
			},
			highlights: {
				en: [
					'BRD with 37 business rules, risks and tracked open questions',
					'Order to cash as-is and to-be in BPMN 2.0, with interim manual steps named',
					'26 user stories with Gherkin acceptance criteria and a 3-sprint plan',
					'Traceability from problem to rule, story and test case',
					'Conceptual model for all phases and a 24-table physical model for Phase 1',
				],
				id: [
					'BRD dengan 37 aturan bisnis, risiko, dan open question yang dilacak',
					'Order to cash as-is dan to-be dalam BPMN 2.0, dengan langkah manual sementara yang dicatat',
					'26 user story dengan acceptance criteria Gherkin dan rencana 3 sprint',
					'Ketertelusuran dari masalah ke aturan, user story, dan test case',
					'Model konseptual untuk semua fase dan model fisik 24 tabel untuk Fase 1',
				],
			},
			stack: ['BRD', 'User Stories', 'Gherkin', 'RTM', 'BPMN 2.0', 'UML', 'ERD', 'OpenAPI', 'FastAPI', 'PostgreSQL', 'Power BI'],
			images: [
				'assets/img/nusa-1.png',
				'assets/img/nusa-2.png',
				'assets/img/nusa-3.png',
			],
			year: '2026 - 2027',
			github: 'https://github.com/pinpinpinaaaaaa/nusa-erp-case-study',
		},
		{
			title: 'Digital Loan Pre-Approval: BA Case Study',
			category: 'system',
			tag: { en: 'Business Analysis', id: 'Analisis Bisnis' },
			desc: {
				en: 'An end-to-end business & systems analysis case study for an automated digital loan pre-approval and onboarding system (MVP).',
				id: 'Studi kasus analisis bisnis & sistem end-to-end untuk sistem pra-persetujuan dan onboarding pinjaman digital otomatis (MVP).',
			},
			detail: {
				en: 'A capstone case study (fictional scenario) covering the full business-analysis lifecycle: discovery & requirements (FR/NFR, MoSCoW, user stories with acceptance criteria), to-be process modeling (BPMN), business rules, data entity modeling, KPIs & dashboard design, Gherkin test cases & UAT, deployment readiness, and stakeholder communication. Every artifact is traceable from user story to business rule to test case. Produced as the capstone for the IBM Systems Analyst Professional Certificate.',
				id: 'Studi kasus capstone (skenario fiktif) yang mencakup seluruh siklus analisis bisnis: discovery & kebutuhan (FR/NFR, MoSCoW, user story dengan acceptance criteria), pemodelan proses to-be (BPMN), business rules, pemodelan entitas data, KPI & desain dashboard, test case Gherkin & UAT, kesiapan deployment, serta komunikasi stakeholder. Setiap artefak dapat ditelusuri dari user story ke business rule hingga test case. Dibuat sebagai capstone IBM Systems Analyst Professional Certificate.',
			},
			highlights: {
				en: [
					'As-Is/To-Be process modeling (BPMN) with swimlanes',
					'Requirements: FR/NFR, MoSCoW, user stories + acceptance criteria',
					'Business rules, data entity model & KPI dashboard design',
					'Gherkin test cases, UAT plan & deployment readiness',
					'Full traceability: user story → business rule → test case',
				],
				id: [
					'Pemodelan proses As-Is/To-Be (BPMN) dengan swimlane',
					'Kebutuhan: FR/NFR, MoSCoW, user story + acceptance criteria',
					'Business rules, model entitas data & desain dashboard KPI',
					'Test case Gherkin, rencana UAT & kesiapan deployment',
					'Ketertelusuran penuh: user story → business rule → test case',
				],
			},
			stack: ['User Stories', 'Gherkin', 'RTM', 'UAT', 'BPMN', 'SQL', 'IBM Cognos', 'Jira', 'Confluence'],
			images: [
				'assets/img/loan-ba-1.png',
				'assets/img/loan-ba-2.png',
				'assets/img/loan-ba-3.png',
			],
			year: '2026',
			github:
				'https://github.com/pinpinpinaaaaaa/digital-loan-onboarding-case-study',
		},
		{
			title: 'Web Manajemen Kos',
			category: 'web',
			tag: { en: 'Full-Stack', id: 'Full-Stack' },
			desc: {
				en: 'A boarding house (kos) management website with reservation, transaction, and add-on service features. Includes an admin dashboard and role-based access (Admin, Staff, Owner).',
				id: 'Web manajemen kos dengan fitur reservasi, transaksi, dan layanan tambahan. Dilengkapi dashboard admin serta role-based access (Admin, Karyawan, Owner).',
			},
			detail: {
				en: 'A web-based boarding house (kos) management application built to help owners run day-to-day operations digitally - from room reservations and payment transaction records to add-on services such as laundry or cleaning. The system includes an admin dashboard summarizing occupancy and revenue, plus role-based access so Admin, Staff, and Owner accounts each get permissions suited to their responsibilities.',
				id: 'Aplikasi manajemen kos berbasis web yang dibangun untuk membantu pemilik kos mengelola operasional sehari-hari secara digital - mulai dari reservasi kamar, pencatatan transaksi pembayaran, hingga layanan tambahan seperti laundry atau kebersihan. Sistem ini dilengkapi dashboard admin yang menampilkan ringkasan okupansi dan pendapatan, serta role-based access sehingga Admin, Karyawan, dan Owner masing-masing memiliki hak akses sesuai tanggung jawabnya.',
			},
			highlights: {
				en: [
					'Room reservations with real-time availability checks',
					'Transaction records & tenant payment history',
					'Add-on service management (laundry, cleaning, etc.)',
					'Role-based access for Admin, Staff, and Owner',
					'Admin dashboard with occupancy & revenue overview',
				],
				id: [
					'Reservasi kamar dengan pengecekan ketersediaan secara real-time',
					'Pencatatan transaksi & riwayat pembayaran penyewa',
					'Manajemen layanan tambahan (laundry, kebersihan, dll.)',
					'Role-based access untuk Admin, Karyawan, dan Owner',
					'Dashboard admin dengan ringkasan okupansi & pendapatan',
				],
			},
			stack: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
			images: [
				'assets/img/kos-1.jpg',
				'assets/img/kos-2.jpg',
				'assets/img/kos-3.jpg',
			],
			year: '2024',
			github: '',
		},
		{
			title: 'Web Alat Ukur Psikologi',
			category: 'web',
			tag: { en: 'Assessment', id: 'Asesmen' },
			desc: {
				en: 'A psychological assessment website with automatic score calculation and result categorization. Responsive layout for different devices.',
				id: 'Web assessment psikologi dengan perhitungan skor otomatis dan kategorisasi hasil tes. Tampilan responsif untuk berbagai perangkat.',
			},
			detail: {
				en: 'A web-based psychological assessment platform that lets users take tests online, with automatic score calculation and result categorization based on the measurement standard used. Built with a responsive layout for a comfortable experience on both desktop and mobile devices.',
				id: 'Platform assessment psikologi berbasis web yang memungkinkan pengguna mengerjakan tes secara online, dengan sistem perhitungan skor otomatis dan kategorisasi hasil sesuai standar alat ukur yang digunakan. Dibangun dengan tampilan responsif agar nyaman diakses baik dari desktop maupun perangkat mobile.',
			},
			highlights: {
				en: [
					'Online psychological test administration',
					'Automatic score calculation based on the measurement formula',
					'Automatic categorization of test results',
					'Responsive layout across devices',
				],
				id: [
					'Pengerjaan tes psikologi secara online',
					'Perhitungan skor otomatis berbasis rumus alat ukur',
					'Kategorisasi hasil tes secara otomatis',
					'Tampilan responsif di berbagai perangkat',
				],
			},
			stack: ['Flask', 'SQL', 'HTML', 'CSS'],
			images: ['assets/img/psikologi-1.jpg', 'assets/img/psikologi-2.jpg'],
			year: '2024',
			github: '',
		},
		{
			title: 'WebJadiin',
			category: 'web',
			tag: { en: 'Service Platform', id: 'Platform Jasa' },
			desc: {
				en: 'A service-ordering platform for a web development agency, letting clients order website packages online while admins manage orders and services through a dashboard.',
				id: 'Platform pemesanan jasa untuk agensi web development, memungkinkan klien memesan paket website secara online sementara admin mengelola pesanan dan jasa lewat dashboard.',
			},
			detail: {
				en: 'WebJadiin is a service-ordering platform built for a web development agency, letting clients browse available website packages (landing page, company profile, online store, blog), see an auto-calculated price, and submit an order along with their contact details and project brief. On the admin side, a login-protected dashboard tracks incoming orders by status (received, in progress, completed) and includes a service management screen for adding, editing, and removing the packages offered. The project also scoped a Python-based microservice backend (separate client, project, and payment services with JWT authentication) to extend the platform with client accounts and payment verification.',
				id: 'WebJadiin adalah platform pemesanan jasa untuk agensi web development, memungkinkan klien menelusuri paket website yang tersedia (landing page, company profile, toko online, blog), melihat estimasi harga otomatis, dan mengirim pesanan lengkap dengan data kontak serta brief project. Di sisi admin, dashboard yang dilindungi login melacak pesanan masuk berdasarkan status (masuk, diproses, selesai) serta dilengkapi halaman kelola jasa untuk menambah, mengubah, dan menghapus paket yang ditawarkan. Project ini juga merancang backend microservice berbasis Python (client, project, dan payment service terpisah dengan autentikasi JWT) untuk mengembangkan platform ini lebih lanjut dengan akun klien dan verifikasi pembayaran.',
			},
			highlights: {
				en: [
					'Online order form with automatic price calculation per website package',
					'Admin dashboard to track orders by status (received, in progress, completed)',
					'Service management (CRUD) for the packages offered',
					'Session-based admin authentication with hashed passwords',
					'Planned microservice backend (Python, JWT, MySQL) for client accounts & payment verification',
				],
				id: [
					'Form pemesanan online dengan perhitungan harga otomatis per paket website',
					'Dashboard admin untuk melacak pesanan berdasarkan status (masuk, diproses, selesai)',
					'Manajemen jasa (CRUD) untuk paket yang ditawarkan',
					'Autentikasi admin berbasis session dengan password terenkripsi',
					'Rancangan backend microservice (Python, JWT, MySQL) untuk akun klien & verifikasi pembayaran',
				],
			},
			stack: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
			images: ['assets/img/webjadiin-1.jpg', 'assets/img/webjadiin-2.jpg'],
			year: '2025',
			github: '',
		},
		{
			title: 'Website Redesign & WordPress Migration',
			category: 'web',
			tag: { en: 'Redesign & Migration', id: 'Redesign & Migrasi' },
			desc: {
				en: 'Redesigned and rebuilt a client website, migrating it from hand-coded pages to a maintainable WordPress site.',
				id: 'Meredesain dan membangun ulang website klien, memigrasikan dari halaman hand-code ke WordPress yang mudah dirawat.',
			},
			detail: {
				en: "Audited an existing hand-coded client website, then redesigned the UI/UX in Figma to modernize the layout and improve usability. The site was rebuilt on WordPress using Elementor, with all content and page structure migrated over while keeping the new design responsive across devices. The result is a site the client's non-technical team can update on their own without touching code.",
				id: 'Melakukan audit terhadap website klien yang sebelumnya dibangun secara hand-code, kemudian meredesain UI/UX di Figma untuk memperbarui tampilan dan meningkatkan kenyamanan penggunaan. Website dibangun ulang di WordPress menggunakan Elementor, dengan seluruh konten dan struktur halaman dimigrasikan sambil memastikan desain baru tetap responsif di berbagai perangkat. Hasilnya adalah website yang bisa diperbarui sendiri oleh tim non-teknis klien tanpa perlu koding.',
			},
			highlights: {
				en: [
					'Migrated a custom-coded website to WordPress',
					'Rebuilt the UI from Figma designs with Elementor',
					'Improved responsiveness and page structure',
					'Enabled content updates without coding',
				],
				id: [
					'Migrasi website hand-code ke WordPress',
					'Bangun ulang UI dari desain Figma via Elementor',
					'Tingkatkan responsivitas & struktur halaman',
					'Update konten tanpa perlu koding',
				],
			},
			stack: ['WordPress', 'Elementor', 'HTML', 'CSS', 'PHP'],
			images: ['assets/img/redesign-1.jpg', 'assets/img/redesign-2.jpg'],
			year: '2026',
			github: '',
		},
	],

	certifications: [
		{
			title: 'IBM Systems Analyst Professional Certificate',
			issuer: 'IBM · Coursera',
			year: '2026',
			url: 'https://coursera.org/verify/professional-cert/8XIXB6ZE50L7',
		},
		{
			title: 'Microsoft Power BI Data Analyst Professional Certificate',
			issuer: 'Microsoft · Coursera',
			year: '2026',
			url: 'https://coursera.org/verify/professional-cert/IHLCFKDW0U7Y',
		},
		{
			title: 'Sertifikasi BNSP - Data Analyst',
			issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
			year: '2026',
			url: '',
		},
		{
			title: 'IBM Full-Stack JavaScript Developer Professional Certificate',
			issuer: 'IBM · Coursera',
			year: '2026',
			url: 'https://coursera.org/verify/professional-cert/LGHR1KPPACEA',
		},
		{
			title: 'Machine Learning (Fresh Graduate Academy)',
			issuer: 'Digital Talent Scholarship',
			year: '2025',
			url: '',
		},
		{
			title: 'Dicoding Machine Learning',
			issuer: 'Dicoding',
			year: '2025',
			url: '',
		},
	],

	// Skills are built from the "stack" of every project, so each tool links to real work.
	// groups: how tools are grouped on the page. groupOf: which group a tool belongs to
	// (tools not listed go to "dev"). aliases: merge spellings. implies: a tool that also
	// counts as another (a Laravel project is also a PHP project). extra: tools you want to
	// show without a project yet, with the reason shown instead of a project count.
	skills: {
		groups: [
			{ id: 'analysis', title: { en: 'Analysis & Design', id: 'Analisis & Desain' }, note: { en: 'Core strength', id: 'Keahlian utama' } },
			{ id: 'data', title: { en: 'Data & Databases', id: 'Data & Database' }, note: { en: 'Proficient', id: 'Mahir' } },
			{ id: 'dev', title: { en: 'Development', id: 'Pengembangan' }, note: { en: 'Proficient', id: 'Mahir' } },
		],
		groupOf: {
			BRD: 'analysis',
			'User Stories': 'analysis',
			Gherkin: 'analysis',
			'Traceability matrix (RTM)': 'analysis',
			UAT: 'analysis',
			BPMN: 'analysis',
			UML: 'analysis',
			ERD: 'analysis',
			OpenAPI: 'analysis',
			Jira: 'analysis',
			Confluence: 'analysis',
			'Power BI': 'data',
			'IBM Cognos': 'data',
			SQL: 'data',
			MySQL: 'data',
			MariaDB: 'data',
			PostgreSQL: 'data',
			Excel: 'data',
		},
		aliases: {
			'BPMN 2.0': 'BPMN',
			RTM: 'Traceability matrix (RTM)',
			'Laravel 11': 'Laravel',
			'Laravel 12': 'Laravel',
			'Python (parsing)': 'Python',
			JS: 'JavaScript',
			'OpenRouter LLM': 'LLM (OpenRouter)',
		},
		implies: {
			Laravel: ['PHP'],
			WordPress: ['PHP'],
			FastAPI: ['Python'],
			Flask: ['Python'],
			React: ['JavaScript'],
			MySQL: ['SQL'],
			MariaDB: ['SQL'],
			PostgreSQL: ['SQL'],
		},
		extra: [
			{ name: 'Excel', reason: { en: 'Power BI certificate', id: 'Sertifikat Power BI' } },
			{ name: 'React', reason: { en: 'Freelance work', id: 'Pekerjaan freelance' } },
		],
	},
};

const I18N = {
	en: {
		loader: 'Loading Portfolio',
		meta: {
			title:
				'Devina Dewi · Business & Systems Analyst',
			description:
				'Business and Systems Analyst with a developer background. Case studies in requirements, process modelling, data design and testing, including a system now live in production.',
		},
		nav: {
			home: 'Home',
			about: 'About',
			skills: 'Skills',
			projects: 'Projects',
			certifications: 'Certifications',
			experience: 'Experience',
			contact: 'Contact',
			cta: "Let's talk",
		},
		hero: {
			eyebrow: 'Available for opportunities',
			greeting: "Hello, I'm",
			roleIntro: 'a',
			subtitle:
				'I turn messy business processes into clear requirements, process models and data designs, then into systems people use. My internship system is live in production.',
			ctaProjects: 'View Projects',
			ctaCv: 'Download CV',
			metaProject: 'Projects',
			metaExperience: 'Experience',
			metaCertificate: 'Certificates',
			badgeSystem: 'Business & System Analyst',
			badgeData: 'Data Analyst',
			badgeFullstack: 'Full-Stack Developer',
			currently: 'Currently',
			status: 'Open to Work',
			online: 'Online',
		},
		about: {
			eyebrow: '01 - About',
			titleHtml:
				'Analyzing <em>business needs</em>,<br />designing <em>systems</em>, building <em>solutions</em>.',
			statSkill: 'Skills',
		},
		skills: {
			eyebrow: '02 - Skills',
			titleHtml: 'Tools, <em>backed by projects</em>.',
			hint: 'Each tool is counted from my projects. Click one to see where I used it.',
			projectOne: '1 project',
			projectMany: '{n} projects',
		},
		projects: {
			eyebrow: '03 - Projects',
			titleHtml: 'Selected <em>work</em>.',
			filterAll: 'All',
			filterSystem: 'System Design',
			filterData: 'Data & Analytics',
			filterWeb: 'Web Development',
			filterClear: 'Clear filter',
			viewDetails: 'View Details',
		},
		certifications: {
			eyebrow: '04 - Certifications',
			titleHtml: 'Credentials & <em>continuous learning</em>.',
			verify: 'Verify',
			prev: 'Previous certificate',
			next: 'Next certificate',
		},
		journey: {
			eyebrow: '05 - Journey',
			titleHtml: 'Experience & <em>milestones</em>.',
			educationType: 'Education',
		},
		contact: {
			eyebrow: '06 - Contact',
			titleHtml: "Let's build something <em>meaningful</em>.",
			lead: "Reach me by email or the channels below. I'm open to Business Analyst and System Analyst roles, and happy to talk about systems, data and process work.",
		},
		footer: {
			tagline: 'Crafted with care.',
			backToTop: 'Back to top',
		},
		modal: {
			close: 'Close',
			gallery: 'Screenshots',
			highlights: 'Highlights',
			stack: 'Tools & Methods',
			github: 'View on GitHub',
		},
	},
	id: {
		loader: 'Memuat Portofolio',
		meta: {
			title:
				'Devina Dewi · Business & Systems Analyst',
			description:
				'Business dan Systems Analyst dengan latar belakang developer. Case study tentang analisis kebutuhan, pemodelan proses, desain data, dan pengujian, termasuk sistem yang sudah berjalan di production.',
		},
		nav: {
			home: 'Beranda',
			about: 'Tentang',
			skills: 'Skill',
			projects: 'Project',
			certifications: 'Sertifikat',
			experience: 'Pengalaman',
			contact: 'Kontak',
			cta: 'Mari mengobrol',
		},
		hero: {
			eyebrow: 'Terbuka untuk peluang kerja',
			greeting: 'Halo, saya',
			roleIntro: 'seorang',
			subtitle:
				'Saya mengubah proses bisnis yang berantakan menjadi kebutuhan, model proses, dan desain data yang jelas, lalu menjadi sistem yang dipakai orang. Sistem hasil magang saya sudah berjalan di production.',
			ctaProjects: 'Lihat Project',
			ctaCv: 'Unduh CV',
			metaProject: 'Project',
			metaExperience: 'Pengalaman',
			metaCertificate: 'Sertifikat',
			badgeSystem: 'Business & System Analyst',
			badgeData: 'Data Analyst',
			badgeFullstack: 'Full-Stack Developer',
			currently: 'Saat ini',
			status: 'Terbuka untuk Kerja',
			online: 'Online',
		},
		about: {
			eyebrow: '01 - Tentang',
			titleHtml:
				'Menganalisis <em>kebutuhan bisnis</em>,<br />merancang <em>sistem</em>, membangun <em>solusi</em>.',
			statSkill: 'Skill',
		},
		skills: {
			eyebrow: '02 - Skill',
			titleHtml: 'Tools, <em>dibuktikan lewat project</em>.',
			hint: 'Setiap tool dihitung dari project saya. Klik untuk melihat di mana saya memakainya.',
			projectOne: '1 project',
			projectMany: '{n} project',
		},
		projects: {
			eyebrow: '03 - Project',
			titleHtml: 'Karya <em>pilihan</em>.',
			filterAll: 'Semua',
			filterSystem: 'Desain Sistem',
			filterData: 'Data & Analitik',
			filterWeb: 'Pengembangan Web',
			filterClear: 'Hapus filter',
			viewDetails: 'Lihat Detail',
		},
		certifications: {
			eyebrow: '04 - Sertifikat',
			titleHtml: 'Kredensial & <em>pembelajaran berkelanjutan</em>.',
			verify: 'Verifikasi',
			prev: 'Sertifikat sebelumnya',
			next: 'Sertifikat berikutnya',
		},
		journey: {
			eyebrow: '05 - Perjalanan',
			titleHtml: 'Pengalaman & <em>pencapaian</em>.',
			educationType: 'Pendidikan',
		},
		contact: {
			eyebrow: '06 - Kontak',
			titleHtml: 'Mari membangun sesuatu yang <em>bermakna</em>.',
			lead: 'Hubungi saya lewat email atau kanal di bawah. Saya terbuka untuk posisi Business Analyst dan System Analyst, dan senang berdiskusi tentang sistem, data, dan proses bisnis.',
		},
		footer: {
			tagline: 'Dibuat dengan sepenuh hati.',
			backToTop: 'Kembali ke atas',
		},
		modal: {
			close: 'Tutup',
			gallery: 'Tangkapan Layar',
			highlights: 'Poin Utama',
			stack: 'Tools & Metode',
			github: 'Lihat di GitHub',
		},
	},
};

window.PORTFOLIO_LANG = {
	get: function () {
		const saved =
			typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null;
		return saved === 'id' ? 'id' : 'en';
	},
	set: function (lang) {
		const safe = lang === 'id' ? 'id' : 'en';
		if (typeof localStorage !== 'undefined') localStorage.setItem('lang', safe);
		return safe;
	},
};

function t(field) {
	if (field == null) return '';
	if (typeof field === 'object' && !Array.isArray(field)) {
		const lang = window.PORTFOLIO_LANG.get();
		return field[lang] != null ? field[lang] : field.en;
	}
	return field;
}
window.t = t;

window.PORTFOLIO_DATA = PORTFOLIO_DATA;
window.I18N = I18N;
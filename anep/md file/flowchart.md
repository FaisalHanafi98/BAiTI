graph TD
    Start([Mula: Daftar Akaun]) --> CheckReg{Status Pendaftaran}
    
    CheckReg -->|Daftar Baru| Unverified[Unverified Resident]
    Unverified -->|Lihat Sahaja| PublicAnjung[Pengumuman Umum Taman]
    
    Unverified -->|Permohonan Alamat| RAAdmin[RA Admin Sahkan Alamat]
    RAAdmin -->|Lulus| Verified[Verified Resident]
    
    Verified --> Access[Akses Modul Penuh]
    
    subgraph Modul_Pengurusan_RA
        Access --> Billing[Kutipan Yuran Auto / FPX / DuitNow]
        Access --> Ledger[Tabung & Rekod Telus Ledger]
        Access --> SOS[Butang SOS / Panik Kejiranan]
        Access --> Patrol[Laporan Rondaan Rukun Tetangga QR]
    end
    
    subgraph Modul_Marketplace
        Access --> Porch[Zero-Courier: Porch Pick-up / Pos Pengawal]
        Access --> PreOrder[Pre-Order Makanan Home-Cooked]
        Access --> Services[Direktori Servis Tempatan]
        Access --> Carpool[Sistem Matchmaker Carpool]
        Access --> Vouched[Vouched by Neighbor Review]
    end
    
    subgraph Monetisasi_SaaS
        SuperAdmin[Super Admin Sistem] --> SaaS[Langganan SaaS RA & Gateway Fee]
        SuperAdmin --> Ads[Pin Post & Iklan Luar 3km-5km]
    end
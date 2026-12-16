erDiagram
    TAMAN {
        int id PK
        string nama_taman
        string poskod
        boolean is_active
    }

    USERS {
        int id PK
        int taman_id FK
        string nama
        string no_telefon
        string role "SuperAdmin, RAAdmin, VerifiedResident, UnverifiedResident"
        string alamat_rumah
        boolean is_verified
    }

    INVOICE {
        int id PK
        int user_id FK
        decimal jumlah
        string status "Pending, Paid"
        date tarikh_jana
        date tarikh_bayar
    }

    TRANSACTION_LEDGER {
        int id PK
        int taman_id FK
        string jenis "In, Out"
        decimal amaun
        string keterangan
        timestamp tarikh
    }

    SOS_ALERT {
        int id PK
        int user_id FK
        decimal latitude
        decimal longitude
        string status "Active, Resolved"
        timestamp masa_pancar
    }

    MARKETPLACE_ITEM {
        int id PK
        int user_id FK
        string jenis "Food, Service, Carpool"
        string tajuk
        decimal harga
        boolean is_pinned
    }

    TAMAN ||--o{ USERS : "mempunyai"
    USERS ||--o{ INVOICE : "bayar"
    TAMAN ||--o{ TRANSACTION_LEDGER : "rekod_kewangan"
    USERS ||--o{ SOS_ALERT : "tekan_sos"
    USERS ||--o{ MARKETPLACE_ITEM : "jual_tawar"
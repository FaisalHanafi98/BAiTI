sequenceDiagram
    autonumber
    actor Resident as Verified Resident
    participant App as Frontend App
    participant API as Backend API / Server
    participant DB as Database (PostgreSQL)
    participant Gateway as Payment Gateway (FPX / DuitNow)

    Note over Resident, Gateway: Skenario 1: Tempahan Pre-Order Makanan
    Resident->>App: Pilih menu & tetapkan slot masa pre-order
    App->>API: POST /api/marketplace/order
    API->>DB: Simpan status pesanan (Pending)
    DB-->>API: Berjaya Simpan
    API-->>App: Papar Resit & Arahan Porch Pick-up
    App-->>Resident: Paparan Pengesahan Tempahan

    Note over Resident, Gateway: Skenario 2: Bayaran Yuran Bulanan RA
    Resident->>App: Klik Bayar Yuran Bulanan
    App->>API: GET /api/billing/invoice
    API-->>App: Papar Invois Dijana Automatik
    App->>Gateway: Proses Bayaran (DuitNow QR / FPX)
    Gateway-->>API: Callback / Webhook (Payment Success)
    API->>DB: Kemaskini Status Invois & Rekod Transparency Ledger
    API-->>App: Notifikasi Berjaya & Kemaskini Baki Masa Nyata
    App-->>Resident: Paparan Resit Pembayaran
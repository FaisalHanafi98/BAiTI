classDiagram
    class User {
        +int id
        +string name
        +string phone
        +string role
        +string address
        +boolean isVerified()
        +login()
        +logout()
    }

    class Resident {
        +payMonthlyFee()
        +triggerSOS()
        +createMarketplaceListing()
    }

    class RAAdmin {
        +verifyResidentAddress()
        +manageLedger()
        +viewPatrolReports()
    }

    class SuperAdmin {
        +manageTamanList()
        +configureSystemSettings()
    }

    class BillingModule {
        +int invoiceId
        +decimal amount
        +generateMonthlyInvoices()
        +processPaymentGateway()
        +sendWhatsAppReminder()
    }

    class MarketplaceModule {
        +int itemId
        +string category
        +createPreOrderSlot()
        +matchCarpool()
        +addNeighborVoucher()
    }

    class SOSModule {
        +int alertId
        +broadcastEmergency()
        +notifyNearestNeighbors()
    }

    User <|-- Resident
    User <|-- RAAdmin
    User <|-- SuperAdmin
    
    Resident --> BillingModule : guna
    Resident --> MarketplaceModule : guna
    Resident --> SOSModule : guna
    RAAdmin --> BillingModule : urus
    SuperAdmin --> BillingModule : selia
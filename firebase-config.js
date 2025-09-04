// Firebase Configuration for Roger Loyalty System
// Developer: muathtvtc501
// Updated: 2025-09-03 12:40:15 UTC

// إعدادات Firebase الحقيقية
window.firebaseConfig = {
    apiKey: "AIzaSyBo3NYLUxFTUjjkyFdZOCgXGNRfobXGiCM",
    authDomain: "rojer-7ab7f.firebaseapp.com",
    projectId: "rojer-7ab7f",
    storageBucket: "rojer-7ab7f.firebasestorage.app",
    messagingSenderId: "978537605589",
    appId: "1:978537605589:web:1dc7bca9c59f828227f55c",
    measurementId: "G-Z4PF2GYPD7"
};

// إعدادات النظام
window.systemConfig = {
    appName: "Roger POS System",
    version: "5.0.0",
    developer: "muathtvtc501",
    buildDate: "2025-09-03",
    buildTime: "12:40:15",
    currentUser: "muathtvtc501",
    environment: "production",
    
    // إعدادات API
    apiConfig: {
        apiKey: 'rgr_live_rJYD8HeBL2QlVMrj9Osbe42fZn9mp8fX',
        secretKey: 'sk_live_bjVtcteu4Agr62uPJsCFkGngK7WLtQEiXFJNiZ8i',
        storeId: 'store_1756901602857_isbhmi',
        webhookUrl: 'https://api.rogerloyalty.com/webhooks/store_1756901602857_isbhmi',
        baseURL: 'https://api.rogerloyalty.com/v1'
    },
    
    // إعدادات قاعدة البيانات
    collections: {
        customers: 'customers',
        transactions: 'transactions',
        products: 'products',
        stores: 'stores',
        systemLogs: 'system_logs'
    },
    
    // إعدادات البحث
    searchConfig: {
        fields: ['email', 'phone', 'memberId', 'name'],
        caseInsensitive: true,
        exactMatch: true
    }
};

console.log('🔧 Firebase Config Loaded:', window.firebaseConfig.projectId);
console.log('👤 Current User:', window.systemConfig.currentUser);
console.log('⏰ Build Time:', window.systemConfig.buildDate, window.systemConfig.buildTime);
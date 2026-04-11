// ads.js - Popunder Ad Integration (One per page)
(function() {
    // এক পেজে একবার মাত্র popunder দেখানোর জন্য localStorage চেক
    const popunderKey = 'popunder_shown_100days_saving';
    
    // চেক করুন ইতিমধ্যে popunder দেখানো হয়েছে কিনা
    if (!localStorage.getItem(popunderKey)) {
        
        // Popunder script টি ডাইনামিকভাবে লোড করা হচ্ছে
        var script = document.createElement('script');
        script.src = "https://pl29121556.profitablecpmratenetwork.com/dc/7c/9a/dc7c9a06365473fe66ef85524e35f7e6.js";
        script.async = true;
        script.defer = true;
        
        // script লোড হওয়ার পর popunder দেখানো হয়েছে mark করে রাখা
        script.onload = function() {
            localStorage.setItem(popunderKey, 'true');
            console.log('Popunder ad loaded successfully (once per page)');
        };
        
        script.onerror = function() {
            console.log('Ad script failed to load, but user experience continues.');
        };
        
        // body তে script যোগ করা
        document.body.appendChild(script);
    } else {
        console.log('Popunder already shown in this session. Skipping.');
    }
})();

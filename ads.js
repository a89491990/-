// ads.js - Complete Ad Integration (Popunder + Banner + Iframe + Invoke)
(function() {
    // ========================
    // 1. POPUNDER AD (Once per page)
    // ========================
    const popunderKey = 'popunder_shown_100days_saving';
    
    if (!localStorage.getItem(popunderKey)) {
        var popunderScript = document.createElement('script');
        popunderScript.src = "https://pl29121556.profitablecpmratenetwork.com/dc/7c/9a/dc7c9a06365473fe66ef85524e35f7e6.js";
        popunderScript.async = true;
        popunderScript.defer = true;
        popunderScript.onload = function() {
            localStorage.setItem(popunderKey, 'true');
            console.log('Popunder ad loaded (once per page)');
        };
        document.body.appendChild(popunderScript);
    }

    // ========================
    // 2. SECOND POPUNDER/NETWORK SCRIPT
    // ========================
    var secondScript = document.createElement('script');
    secondScript.src = "https://pl29121670.profitablecpmratenetwork.com/0d/19/05/0d1905455e6e8240635e9361ff8101a4.js";
    secondScript.async = true;
    secondScript.defer = true;
    document.body.appendChild(secondScript);

    // ========================
    // 3. ATCONFIGURATIONS (For Iframe Ad)
    // ========================
    window.atOptions = {
        'key' : 'b13759dc28dffadf992be00e6cac37fb',
        'format' : 'iframe',
        'height' : 60,
        'width' : 468,
        'params' : {}
    };
    
    var invokeScript = document.createElement('script');
    invokeScript.src = "https://www.highperformanceformat.com/b13759dc28dffadf992be00e6cac37fb/invoke.js";
    invokeScript.async = true;
    document.body.appendChild(invokeScript);

    // ========================
    // 4. INVOKE SCRIPT (Container based ad)
    // ========================
    var containerScript = document.createElement('script');
    containerScript.src = "https://pl29121668.profitablecpmratenetwork.com/4f770c95ca6ca782fee260ee914292af/invoke.js";
    containerScript.async = true;
    containerScript.setAttribute('data-cfasync', 'false');
    document.body.appendChild(containerScript);

    // ========================
    // 5. Create Container DIV for the invoke ad (if not exists)
    // ========================
    if (!document.getElementById('container-4f770c95ca6ca782fee260ee914292af')) {
        var containerDiv = document.createElement('div');
        containerDiv.id = 'container-4f770c95ca6ca782fee260ee914292af';
        containerDiv.style.margin = '20px auto';
        containerDiv.style.textAlign = 'center';
        
        // Insert after progress section or at a good position
        var wrapper = document.querySelector('.wrapper');
        if (wrapper) {
            var progressSection = document.querySelector('.progress-section');
            if (progressSection && progressSection.nextSibling) {
                wrapper.insertBefore(containerDiv, progressSection.nextSibling);
            } else {
                wrapper.appendChild(containerDiv);
            }
        } else {
            document.body.appendChild(containerDiv);
        }
        console.log('Container div created for invoke ad');
    }
})();

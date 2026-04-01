const outputBox = document.getElementById('outputBox');
        let popupWindow = null; // Variable to hold the reference to the popup window

        // Helper function to update output
        function logMsg(msg) {
            outputBox.innerHTML = `<span class="text-dark">${msg}</span>`;
        }

        // 1. Where We At
        function whereWeAt() {
            logMsg(`Current URL: <strong>${window.location.href}</strong>`);
        }

        // 2. Go To Google (Spelled Google in the design)
        function goToGoogle() {
            window.location.assign('https://google.com');
            logMsg("Transferred to google.com");
        }

        // 3. Replace URL
        function replaceURL() {
            window.location.replace('https://google.com');
            logMsg("URL replaced with google.com (You won't be able to go back to the previous page)");
        }

        // 4. Open Popup
        function openPopup() {
            // Opens a blank popup window
            popupWindow = window.open("", "myPopup", "width=450,height=300,left=200,top=200");
            if (popupWindow) {
                logMsg("Popup successfully opened!");
            } else {
                logMsg("<span class='text-danger'>Popup blocked! Please allow popups for this site.</span>");
            }
        }

        // 5. Fill Content In Popup
        function fillContentInPopup() {
            if (popupWindow && !popupWindow.closed) {
                popupWindow.document.write(`
                    <body style="font-family: sans-serif; background: #edf5ee; padding: 20px; text-align: center;">
                        <h2 style="color: #1e3650;">Assignment 8 by Husnain Razzaq</h2>
                        <p>This content was injected via the main window.</p>
                    </body>
                `);
                logMsg("Content successfully injected into the popup.");
            } else {
                logMsg("<span class='text-danger'>Error: You need to open the popup first.</span>");
            }
        }

        // 6. Assign URL To Popup
        function assignUrlToPopup() {
            if (popupWindow && !popupWindow.closed) {
                popupWindow.location.assign("https://www.saylanimit.com/");
                logMsg("Popup URL redirected to Saylani Website.");
            } else {
                logMsg("<span class='text-danger'>Error: You need to open the popup first.</span>");
            }
        }

        // 7. Close Popup
        function closePopup() {
            if (popupWindow && !popupWindow.closed) {
                popupWindow.close();
                logMsg("Popup successfully closed.");
            } else {
                logMsg("No active popup found to close.");
            }
        }

        // Clear Output
        function clearOutput() {
            outputBox.innerHTML = '';
        }
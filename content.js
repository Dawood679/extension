// Wait for the page to fully load
window.addEventListener('load', function() {
  if (window.location.href.startsWith('https://vulms.vu.edu.pk/')) {
    chrome.storage.local.get(['studentId', 'password', 'autofillEnabled'], function(data) {
      // Only proceed if auto-fill is enabled and credentials exist
      if (data.autofillEnabled !== false && data.studentId && data.password) {
        attemptAutoFill(data.studentId, data.password);
      }
    });
    
    function attemptAutoFill(username, password) {
      const usernameField = document.getElementById('txtStudentID');
      const passwordField = document.getElementById('txtPassword');
      const loginButton = document.getElementById('ibtnLogin');
      
      if (usernameField && passwordField && loginButton) {
        // Set the values from storage
        usernameField.value = username;
        passwordField.value = password;
        
        // Click the login button
        setTimeout(() => {
          loginButton.click();
          console.log('VULMS Auto-Fill: Form submitted with saved credentials');
        }, 500);
        
        return true;
      }
      return false;
    }
    
    // If elements not found yet, set up observer
    if (!attemptAutoFill()) {
      const observer = new MutationObserver(() => {
        chrome.storage.local.get(['studentId', 'password'], function(data) {
          if (data.studentId && data.password) {
            if (attemptAutoFill(data.studentId, data.password)) {
              observer.disconnect();
            }
          }
        });
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      
      // Stop observing after 10 seconds
      setTimeout(() => observer.disconnect(), 10000);
    }
  }
});
document.addEventListener('DOMContentLoaded', function() {
  const studentIdInput = document.getElementById('studentId')
  const passwordInput = document.getElementById('password');
  const saveBtn = document.getElementById('saveBtn');
  const disableBtn = document.getElementById('disableBtn');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const statusDiv = document.getElementById('status');

  // Load saved credentials
  chrome.storage.local.get(['studentId', 'password', 'autofillEnabled'], function(data) {
    if (data.studentId) studentIdInput.value = data.studentId;
    if (data.password) passwordInput.value = data.password;
    
    if (data.autofillEnabled === false) {
      statusDiv.textContent = "Auto-Fill is currently disabled";
    } else {
      statusDiv.textContent = "Auto-Fill is active";
    }
  });

  // Toggle password visibility
  togglePasswordBtn.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
    this.setAttribute('title', type === 'password' ? 'Show Password' : 'Hide Password');
  });

  // Save credentials
  saveBtn.addEventListener('click', function() {
    const studentId = studentIdInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!studentId || !password) {
      statusDiv.textContent = "Please enter both Student ID and Password";
      return;
    }
    
    chrome.storage.local.set({
      studentId: studentId,
      password: password,
      autofillEnabled: true
    }, function() {
      statusDiv.textContent = "Credentials saved successfully!";
      setTimeout(() => {
        statusDiv.textContent = "Auto-Fill is active";
      }, 2000);
    });
  });

  // Disable auto-fill
  disableBtn.addEventListener('click', function() {
    chrome.storage.local.set({ autofillEnabled: false }, function() {
      statusDiv.textContent = "Auto-Fill disabled";
      setTimeout(() => window.close(), 1000);
    });
  });
});

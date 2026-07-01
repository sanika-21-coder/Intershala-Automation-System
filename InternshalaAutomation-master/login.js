document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent the default form submission behavior
  
  // Get the values entered in the form
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  // Get the user data stored in localStorage using the email
  const user = JSON.parse(localStorage.getItem(email));
  
  // Check if the user exists and if the password matches
  if (user && user.password === password) {
      // Store the logged-in user's email in localStorage
      localStorage.setItem('loggedInUser', email);
      
      // Redirect to the dashboard page
      window.location.href = 'about-internshala.html';
  } else {
      // Show an alert if the credentials are incorrect
      alert('Invalid credentials');
  }
});

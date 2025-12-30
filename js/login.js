document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');


    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Simple demo authentication
            if (username.toLowerCase() === 'admin' && password === '123456') {
                Swal.fire({
                    icon: 'success',
                    title: 'Welcome!',
                    text: 'Logging in...',
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    localStorage.setItem('isLoggedIn', 'true');
                    window.location.href = 'dashboard.html';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: 'Invalid Credentials! Try admin / 123',
                    confirmButtonColor: '#D32F2F'
                });
            }
        });
    }
});

document.querySelector('button').addEventListener('click', function(e) {
    e.preventDefault();
    if (
        document.getElementById('phone').value === '01712345678' &&
        document.getElementById('pin').value === '1234'
    ) {
        window.location.href = 'home.html';
    }
    else {
        alert('Invalid phone number or PIN. Please try again.');
    }
    document.getElementById('phone').value = '';
    document.getElementById('pin').value = '';
    console.log(e);
});
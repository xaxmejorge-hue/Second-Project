function copyCode() {
            const code = document.querySelector('pre code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                alert('Code copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy code: ', err);
            });
}

const links = document.querySelectorAll('#sidebar a');
        
const currentPage = window.location.pathname.split('/').pop().toLowerCase();

links.forEach(link => {
    link.classList.remove('active');
    link.parentElement.classList.remove('active');
});

links.forEach(link => {
const linkPage = link.getAttribute('href').split('/').pop().toLowerCase();

    if (linkPage === currentPage) {
        link.classList.add('active');
        link.parentElement.classList.add('active');
    }
});
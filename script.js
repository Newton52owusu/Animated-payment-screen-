
document.addEventListener('DOMContentLoaded', function() {
    const invoice = document.querySelector('.invoice');
    invoice.style.overflow = 'hidden';
    invoice.style.height = 'auto';
    const fullHeight = invoice.offsetHeight;
    invoice.style.height = '0px';

    let start = null;
    const duration = 5000;

    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3); //ease-out for smooth animation
        const currentHeight = fullHeight * easeOut;
        invoice.style.height = currentHeight + 'px';

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Exact final height after animation
            invoice.style.height = fullHeight + 'px';
        }
    }

    requestAnimationFrame(animate);
});

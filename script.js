// Initialize AOS
AOS.init({ duration: 1000 });

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const responseMsg = document.getElementById('responseMsg');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    try {
        // Change URL to your Render backend URL after deployment
        const res = await fetch('https://portfolio-backend-uu5a.onrender.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            responseMsg.innerText = "Message sent successfully!";
            responseMsg.style.color = "#4ADE80";
            contactForm.reset();
        }
    } catch (err) {
        responseMsg.innerText = "Error connecting to server.";
        responseMsg.style.color = "#F87171";
    }
});
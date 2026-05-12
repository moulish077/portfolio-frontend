// Initialize Scroll Animations
AOS.init({ duration: 1000 });

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const responseMsg = document.getElementById('responseMsg');
    
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    try {
        // Change 'http://localhost:5000' to your Render URL after deployment
        const response = await fetch('https://portfolio-backend-uu5a.onrender.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if(response.ok) {
            responseMsg.innerHTML = "Message Sent Successfully!";
            responseMsg.style.color = "#22C55E";
            contactForm.reset();
        }
    } catch (err) {
        responseMsg.innerHTML = "Error sending message.";
        responseMsg.style.color = "#FF4B4B";
    }
});
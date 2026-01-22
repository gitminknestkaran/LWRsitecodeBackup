import { LightningElement } from 'lwc';

export default class HealthcarePlusSite extends LightningElement {
    services = [
        { id: 1, icon: 'fas fa-ambulance', title: 'Emergency Care', desc: '24/7 emergency medical services with rapid response.' },
        { id: 2, icon: 'fas fa-microscope', title: 'Diagnostics', desc: 'Lab tests, imaging, and pathology with quick results.' },
        { id: 3, icon: 'fas fa-pills', title: 'Pharmacy', desc: 'In-house pharmacy with consultation.' },
        { id: 4, icon: 'fas fa-user-md', title: 'Specialist Consultation', desc: 'Expert specialists across all fields.' },
    ];

    doctors = [
        { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg', desc: '15+ years of cardiovascular experience.' },
        { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurologist', image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg', desc: 'Expert in neurodegenerative diseases.' },
        { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Pediatrician', image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg', desc: 'Compassionate child healthcare specialist.' },
    ];

    toggleMenu() {
        const navLinks = this.template.querySelector('.nav-links');
        navLinks.classList.toggle('active');
    }

    handleSubmit(event) {
        event.preventDefault();
        alert('Message sent successfully!');
    }
}
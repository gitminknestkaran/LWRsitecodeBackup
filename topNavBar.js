import { LightningElement, track } from 'lwc';
// import healthcareImages from '@salesforce/resourceUrl/healthcareImages';

export default class TopNavBar extends LightningElement {
    // If the resource is a single file (not a zip), set logoUrl directly:
    // logoUrl = healthcareImages;

    // If the resource is a ZIP containing an inner file (adjust filename as needed):
    logoUrl = '';
    @track mobileOpen = false;
    @track active = 'home';

    get mobileMenuClass() {
        return this.mobileOpen ? 'mobile-menu open' : 'mobile-menu';
    }

    get homeClass() { return this.active === 'home' ? 'active' : ''; }
    get aboutClass() { return this.active === 'about' ? 'active' : ''; }
    get servicesClass() { return this.active === 'services' ? 'active' : ''; }
    get doctorsClass() { return this.active === 'doctors' ? 'active' : ''; }
    get contactClass() { return this.active === 'contact' ? 'active' : ''; }

    toggleMobileMenu() {
        this.mobileOpen = !this.mobileOpen;
    }

    handleNavClick(e) {
        e.preventDefault();
        const target = e.currentTarget.dataset.target;
        if (!target) return;
        this.active = target;
        this.mobileOpen = false;

        // Smooth scroll to the section in the page
        const el = document.getElementById(target);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}
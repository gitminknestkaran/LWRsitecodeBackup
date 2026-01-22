import { LightningElement, track, wire } from 'lwc';
import { NavigationMixin, CurrentPageReference } from 'lightning/navigation';

export default class InsurancePlusNavbar extends NavigationMixin(LightningElement) {

    @track isMenuOpen = false;
    @track activePage;

    // Map navbar key → LWR Page Developer Name
    pageMap = {
        home: 'Home',
        products: 'InsuranceProducts__c',
        claims: 'Claim__c',
        support: 'InsuranceSupportAndContact__c'
    };

    /* ------------------------------
       Detect active LWR page
    -------------------------------*/
    @wire(CurrentPageReference)
    getCurrentPage(pageRef) {
        if (pageRef?.attributes?.name) {
            this.activePage = pageRef.attributes.name;
        }
    }

    /* ------------------------------
       Dynamic CSS classes
    -------------------------------*/
    get homeClass() {
        return this.getNavClass('Home');
    }

    get productsClass() {
        return this.getNavClass('Insurance_Products');
    }

    get claimsClass() {
        return this.getNavClass('Claims_Guide');
    }

    get supportClass() {
        return this.getNavClass('Support_Contact');
    }

    getNavClass(pageName) {
        return `nav-item ${this.activePage === pageName ? 'active' : ''}`;
    }

    /* ------------------------------
       Navigation
    -------------------------------*/
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
    }

    navigate(event) {
        const pageKey = event.currentTarget.dataset.url;
        const pageName = this.pageMap[pageKey];

        if (!pageName) {
            console.error('No page mapped for:', pageKey);
            return;
        }

        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: pageName
            }
        });

        this.isMenuOpen = false;
    }

    navigateHome() {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'Home'
            }
        });
    }
}
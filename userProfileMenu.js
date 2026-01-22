import { LightningElement, track } from 'lwc';
import getUserInfo from '@salesforce/apex/UserMenuController.getUserInfo';

export default class UserProfileMenu extends LightningElement {
    @track userName = 'User';
    @track avatarUrl = '/img/avatar.png';
    @track menuOpen = false;

    connectedCallback() {
        getUserInfo().then(result => {
            if (result && result.isLoggedIn) {
                this.userName = result.name;
                this.avatarUrl = result.avatar;
            }
        });
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }

    get arrowClasses() {
        return this.menuOpen ? 'arrow arrow-open' : 'arrow';
    }
}
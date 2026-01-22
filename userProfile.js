import { LightningElement, wire, track } from 'lwc';
import getCurrentUserInfo from '@salesforce/apex/UserInfoController.getCurrentUserInfo';

export default class UserProfile extends LightningElement {
    @track user;
    @track canCreatePatient;
    @track debugInfo;
    @track error;

    @wire(getCurrentUserInfo)
    wiredUser({ data, error }) {
        if (data) {
            this.user = data.userDetails;
            this.canCreatePatient = data.canCreatePatient;
            this.debugInfo = data.debugInfo;
            this.error = undefined;
        } else if (error) {
            this.error = error.body.message;
            this.user = undefined;
        }
    }
}
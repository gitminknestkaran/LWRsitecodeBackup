import { LightningElement } from 'lwc';

export default class DepartmentsPage extends LightningElement {
    departments = [
        {
            id: 1,
            name: 'Cardiology',
            description: 'Specialized care for heart and cardiovascular system conditions',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:heart'
        },
        {
            id: 2,
            name: 'Emergency',
            description: '24/7 emergency medical care and trauma services',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:call'
        },
        {
            id: 3,
            name: 'Neurology',
            description: 'Diagnosis and treatment of nervous system disorders',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:medication_time'
        },
        {
            id: 4,
            name: 'Orthopedics',
            description: 'Treatment of musculoskeletal system disorders and injuries',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:award'
        },
        {
            id: 5,
            name: 'Pediatrics',
            description: 'Comprehensive healthcare for infants, children, and adolescents',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:user'
        },
        {
            id: 6,
            name: 'Radiology',
            description: 'Medical imaging and diagnostic services',
            facilities: 'Advanced Equipment',
            availability: '24/7 Service',
            icon: 'utility:photo'
        }
    ];
}
import { LightningElement, track } from 'lwc';

export default class InsuranceProducts extends LightningElement {

    /* ================= HEALTH PLANS ================= */
    @track healthPlans = [
        {
            id: 'family',
            icon: '👨‍👩‍👧‍👦',
            title: 'Family Floater',
            subtitle: 'Coverage for entire family',
            features: [
                'Up to 5 family members',
                'Cashless claims at network hospitals',
                'Annual health check-up',
                'Tax benefits up to ₹25,000'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'individual',
            icon: '❤️',
            title: 'Individual Plan',
            subtitle: 'Personal health protection',
            features: [
                'Individual coverage',
                'Cashless hospitalization',
                'Free annual check-up',
                'Tax benefits available'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'critical',
            icon: '📈',
            title: 'Critical Illness',
            subtitle: 'Protection against major illnesses',
            features: [
                'Lump sum payout',
                'Covers major illnesses',
                'No hospitalization required'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'senior',
            icon: '👴',
            title: 'Senior Citizen',
            subtitle: 'Specialized coverage for seniors',
            features: [
                'Designed for age 60+',
                'Pre-existing illness cover',
                'Regular health monitoring'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        }
    ];

    /* ================= LIFE PLANS ================= */
    @track lifePlans = [
        {
            id: 'term',
            icon: '📉',
            title: 'Term Life',
            subtitle: 'Pure life protection',
            features: [
                'High coverage at low premium',
                'Financial security for family',
                'Tax benefits available'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'whole',
            icon: '💙',
            title: 'Whole Life',
            subtitle: 'Lifetime coverage with benefits',
            features: [
                'Coverage up to age 99',
                'Savings + protection',
                'Guaranteed payouts'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'child',
            icon: '🎁',
            title: 'Child Plans',
            subtitle: 'Secure your child’s future',
            features: [
                'Education planning',
                'Life cover for parents',
                'Guaranteed maturity benefits'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        },
        {
            id: 'retirement',
            icon: '👵',
            title: 'Retirement Plans',
            subtitle: 'Secure retirement income',
            features: [
                'Regular pension income',
                'Lifetime security',
                'Tax-efficient savings'
            ],
            showQuote: false,
            quoteLabel: 'Get Quote'
        }
    ];

    /* ================= TOGGLE LOGIC ================= */
    toggleHealthQuote(event) {
        const id = event.currentTarget.dataset.id;

        this.healthPlans = this.healthPlans.map(plan => {
            const open = plan.id === id ? !plan.showQuote : false;
            return {
                ...plan,
                showQuote: open,
                quoteLabel: open ? 'Hide Quote' : 'Get Quote'
            };
        });
    }

    toggleLifeQuote(event) {
        const id = event.currentTarget.dataset.id;

        this.lifePlans = this.lifePlans.map(plan => {
            const open = plan.id === id ? !plan.showQuote : false;
            return {
                ...plan,
                showQuote: open,
                quoteLabel: open ? 'Hide Quote' : 'Get Quote'
            };
        });
    }
}
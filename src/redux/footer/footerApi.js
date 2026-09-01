import staticDb from '@/data/staticDb.json';

export const fetchFooterAPI = async () => {
    return {
        success: true,
        data: {
            settings: {
                description: "Enterprise Performance Management specialists helping organizations implement, optimize, and manage NetSuite Planning & Budgeting solutions.",
                copyright_text: "© 2026 SuiteCPM. All rights reserved"
            },
            contact: staticDb.contact?.sections?.contact_info?.contact_information?.locations || [],
            menus: [
                {
                    name: "Quick Links",
                    type: "FOOTER",
                    items: [
                        { id: 6, label: 'Home', url: '/', target: '_SELF', is_visible: 1, display_order: 1 },
                        { id: 7, label: 'Services', url: '/services', target: '_SELF', is_visible: 1, display_order: 2 },
                        { id: 8, label: 'Contact', url: '/contact', target: '_SELF', is_visible: 1, display_order: 3 }
                    ]
                }
            ]
        }
    };
};

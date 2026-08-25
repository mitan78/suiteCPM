const mockFooterData = {
    success: true,
    data: {
        settings: {
            description: "Enterprise Performance Management specialists helping organizations implement, optimize, and manage NetSuite Planning & Budgeting solutions.",
            copyright_text: "© 2026 SuiteCPM. All rights reserved"
        },
        contact: {
            address: "D - 3025 TRP Mall",
            city: "Ahmedabad",
            state: "Gujarat",
            country: "India",
            phone: "+91-9737277600",
            email: "info@suitecpm.com",
            google_map_url: "https://maps.app.goo.gl/fPW2XKTDzjMCKue59"
        },
        menus: [
            {
                name: "Menu",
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

export const fetchFooterAPI = async () => {
    return mockFooterData;
};

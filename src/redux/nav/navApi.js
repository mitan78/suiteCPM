const mockNavData = {
    success: true,
    data: [
        {
            id: 1,
            name: "Main Menu",
            type: "HEADER",
            items: [
                { id: 14, label: 'Home', url: '/', target: '_SELF', display_order: 1, is_visible: 1, item_type: 'LINK' },
                { id: 15, label: 'Services', url: '/services', target: '_SELF', display_order: 2, is_visible: 1, item_type: 'LINK' },
                { id: 16, label: 'Who we are', url: '/about', target: '_SELF', display_order: 3, is_visible: 1, item_type: 'LINK' },
                { id: 17, label: 'Contact', url: '/contact', target: '_SELF', display_order: 4, is_visible: 1, item_type: 'LINK' },
                { id: 18, label: 'Book a Call', url: '/contact', target: '_SELF', display_order: 5, is_visible: 1, item_type: 'BUTTON' }
            ]
        }
    ]
};

export const fetchNavbarAPI = async () => {
    return mockNavData;
};
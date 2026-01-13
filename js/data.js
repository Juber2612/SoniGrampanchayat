const API_URL = 'http://127.0.0.1:3001/api';

const DataManager = {
    // Note: init is no longer needed as DB handles persistence
    init: () => { },

    // Helper to converting object to FormData
    _toFormData: (data) => {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        return formData;
    },

    // --- MEMBERS ---
    getMembers: async () => {
        try {
            const res = await fetch(`${API_URL}/members`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    addMember: async (memberData) => {
        // memberData can include 'imageFile' (File object)
        const res = await fetch(`${API_URL}/members`, {
            method: 'POST',
            body: DataManager._toFormData(memberData)
            // Note: Content-Type header not set manually for FormData
        });
        return await res.json();
    },
    deleteMember: async (id) => {
        await fetch(`${API_URL}/members/${id}`, { method: 'DELETE' });
    },

    // --- SCHEMES ---
    getSchemes: async () => {
        try {
            const res = await fetch(`${API_URL}/schemes`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    addScheme: async (schemeData) => {
        const res = await fetch(`${API_URL}/schemes`, {
            method: 'POST',
            body: DataManager._toFormData(schemeData)
        });
        return await res.json();
    },
    deleteScheme: async (id) => {
        await fetch(`${API_URL}/schemes/${id}`, { method: 'DELETE' });
    },

    // --- GALLERY ---
    getGallery: async () => {
        try {
            const res = await fetch(`${API_URL}/gallery`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    addGallery: async (data) => {
        const res = await fetch(`${API_URL}/gallery`, {
            method: 'POST',
            body: DataManager._toFormData(data)
        });
        return await res.json();
    },
    deleteGallery: async (id) => {
        await fetch(`${API_URL}/gallery/${id}`, { method: 'DELETE' });
    },

    // --- NOTICES ---
    getNotices: async () => {
        try {
            const res = await fetch(`${API_URL}/notices`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    addNotice: async (data) => {
        const res = await fetch(`${API_URL}/notices`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    deleteNotice: async (id) => {
        await fetch(`${API_URL}/notices/${id}`, { method: 'DELETE' });
    },

    // --- CONTACT ---
    submitContact: async (data) => {
        const res = await fetch(`${API_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    getMessages: async () => {
        try {
            const res = await fetch(`${API_URL}/admin/messages`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    deleteMessage: async (id) => {
        await fetch(`${API_URL}/admin/messages/${id}`, { method: 'DELETE' });
    },
    updateMessageStatus: async (id, status) => {
        await fetch(`${API_URL}/admin/messages/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
    },

    updateMessageStatus: async (id, status) => {
        await fetch(`${API_URL}/admin/messages/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
    },

    // --- HERO SLIDER ---
    getHeroImages: async () => {
        try {
            const res = await fetch(`${API_URL}/hero`);
            return await res.json();
        } catch (e) { console.error(e); return []; }
    },
    addHeroImage: async (formData) => {
        const res = await fetch(`${API_URL}/hero`, {
            method: 'POST',
            body: formData // Expecting FormData object
        });
        return await res.json();
    },
    deleteHeroImage: async (id) => {
        await fetch(`${API_URL}/hero/${id}`, { method: 'DELETE' });
    },

    // Auth Utils
    isLoggedIn: () => localStorage.getItem('soni_admin_logged_in') === 'true',
    login: async (username, password) => {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (res.ok) {
            localStorage.setItem('soni_admin_logged_in', 'true');
            return true;
        }
        return false;
    },
    logout: () => localStorage.removeItem('soni_admin_logged_in')
};

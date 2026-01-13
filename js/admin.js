const AdminApp = {
    checkAuth: function () {
        if (!DataManager.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    },

    renderSidebar: function (activePage) {
        const sidebar = `
            <div class="sidebar-header">
                <h3>Admin Panel</h3>
            </div>
            <ul class="sidebar-menu">
                <li><a href="index.html" class="${activePage === 'dashboard' ? 'active' : ''}"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                <li><a href="hero.html" class="${activePage === 'hero' ? 'active' : ''}"><i class="fas fa-images"></i> Hero Slider</a></li>
                <li><a href="messages.html" class="${activePage === 'messages' ? 'active' : ''}"><i class="fas fa-envelope"></i> Messages</a></li>
                <li><a href="notices.html" class="${activePage === 'notices' ? 'active' : ''}"><i class="fas fa-bullhorn"></i> Notices</a></li>
                <li><a href="members.html" class="${activePage === 'members' ? 'active' : ''}"><i class="fas fa-users"></i> Members</a></li>
                <li><a href="schemes.html" class="${activePage === 'schemes' ? 'active' : ''}"><i class="fas fa-hand-holding-heart"></i> Schemes</a></li>
                <li><a href="gallery.html" class="${activePage === 'gallery' ? 'active' : ''}"><i class="fas fa-images"></i> Gallery</a></li>
                <li><a href="#" onclick="AdminApp.logout()"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
        `;
        document.getElementById('sidebar').innerHTML = sidebar;
    },

    logout: function () {
        DataManager.logout();
        window.location.href = 'login.html';
    },

    openModal: function (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'flex';
    },

    closeModal: function (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'none';
    },

    toggleSidebar: function () {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('active');
    }
};

// Check auth on every admin page load
AdminApp.checkAuth();

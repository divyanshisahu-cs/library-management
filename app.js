// State
let currentUser = null; // { username, role }

// Mock Data
const mockBooks = [
    { serial: 'B001', name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'fiction' },
    { serial: 'B002', name: 'Dune', author: 'Frank Herbert', category: 'sci-fi' },
    { serial: 'B003', name: 'Harry Potter', author: 'J.K. Rowling', category: 'fantasy' }
];

// Utility: Date to YYYY-MM-DD
function formatDate(date) {
    return date.toISOString().split('T')[0];
}

// Utility: Add Days to Date
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return formatDate(result);
}

// Navigation Utility
function switchScreen(screenId, tabId = null) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    if(screenId) {
        document.getElementById(`screen-${screenId}`).classList.remove('hidden');
    }
    if (tabId) {
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.add('hidden'));
        const tab = document.getElementById(`tab-${tabId}`);
        if(tab) tab.classList.remove('hidden');
    }
}

// Transaction Outcome Handlers
function handleTransactionSuccess(form) {
    if(form) form.reset();
    switchScreen('success');
}

function handleTransactionCancel(form) {
    if(form) form.reset();
    switchScreen('cancel');
}

// DOM Load
document.addEventListener('DOMContentLoaded', () => {
    
    // --- LOGIN LOGIC ---
    const loginForm = document.getElementById('login-form');
    
    document.querySelector('.btn-cancel-login').addEventListener('click', () => {
        loginForm.reset();
        document.getElementById('login-error').classList.add('hidden');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        const errorMsg = document.getElementById('login-error');

        if (user === 'adm' && pass === 'adm') {
            currentUser = { username: 'Admin User', role: 'admin' };
            loginSuccess();
        } else if (user === 'user' && pass === 'user') {
            currentUser = { username: 'Standard User', role: 'user' };
            loginSuccess();
        } else {
            errorMsg.classList.remove('hidden');
        }
    });

    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        currentUser = null;
        document.getElementById('sidebar').classList.add('hidden');
        switchScreen('login');
        loginForm.reset();
        document.getElementById('login-error').classList.add('hidden');
    });

    function loginSuccess() {
        document.getElementById('sidebar').classList.remove('hidden');
        document.getElementById('logged-in-user').textContent = currentUser.username;
        
        // Role based access
        if (currentUser.role === 'admin') {
            document.querySelectorAll('.admin-only').forEach(el => el.classList.remove('hidden'));
            document.getElementById('admin-home-content').classList.remove('hidden');
            document.getElementById('user-home-content').classList.add('hidden');
        } else {
            document.querySelectorAll('.admin-only').forEach(el => el.classList.add('hidden'));
            document.getElementById('admin-home-content').classList.add('hidden');
            document.getElementById('user-home-content').classList.remove('hidden');
        }

        switchScreen('home');
    }

    // --- NAVIGATION LOGIC ---
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (e.target.id === 'chart-link') return; // Handled separately
            e.preventDefault();
            
            document.querySelectorAll('.sidebar-nav .nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            
            const screenTarget = e.target.getAttribute('data-target');
            const tabTarget = e.target.getAttribute('data-tab');
            
            switchScreen(screenTarget, tabTarget);
        });
    });

    document.querySelectorAll('.btn-go-home').forEach(btn => {
        btn.addEventListener('click', () => {
            switchScreen('home');
            document.querySelectorAll('.sidebar-nav .nav-link').forEach(l => l.classList.remove('active'));
            document.querySelector('.sidebar-nav .nav-link[data-target="home"]').classList.add('active');
        });
    });

    // --- CHART MODAL ---
    const chartModal = document.getElementById('chart-modal');
    document.getElementById('chart-link').addEventListener('click', (e) => {
        e.preventDefault();
        chartModal.classList.remove('hidden');
    });
    document.querySelector('.close-btn').addEventListener('click', () => {
        chartModal.classList.add('hidden');
    });

    // --- CANCEL BUTTONS LOGIC ---
    document.querySelectorAll('.btn-cancel').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const form = e.target.closest('form');
            handleTransactionCancel(form);
            const err = form.querySelector('.error-msg');
            if(err) err.classList.add('hidden');
        });
    });

    // --- MAINTENANCE MODULE ---

    document.getElementById('form-add-membership').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('am-error').classList.add('hidden');
        handleTransactionSuccess(e.target);
    });

    document.getElementById('form-update-membership').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('um-error').classList.add('hidden');
        handleTransactionSuccess(e.target);
    });

    document.getElementById('form-add-book').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('ab-error').classList.add('hidden');
        handleTransactionSuccess(e.target);
    });

    document.getElementById('form-update-book').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('ub-error').classList.add('hidden');
        handleTransactionSuccess(e.target);
    });

    document.getElementById('form-user-management').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('umgt-error').classList.add('hidden');
        handleTransactionSuccess(e.target);
    });


    // --- TRANSACTIONS MODULE ---

    // Book Available
    document.getElementById('form-book-available').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('ba-name').value;
        const author = document.getElementById('ba-author').value;
        const error = document.getElementById('ba-error');
        const results = document.getElementById('ba-results');
        const tbody = document.getElementById('ba-results-body');

        if (!name && !author) {
            error.classList.remove('hidden');
            results.classList.add('hidden');
        } else {
            error.classList.add('hidden');
            tbody.innerHTML = '';
            mockBooks.forEach(b => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${b.name}</td>
                    <td>${b.author}</td>
                    <td>${b.serial}</td>
                    <td>Y</td>
                    <td><input type="radio" name="ba-select-book" value="${b.name}" data-author="${b.author}" data-serial="${b.serial}"></td>
                `;
                tbody.appendChild(tr);
            });
            results.classList.remove('hidden');
        }
    });

    document.getElementById('btn-proceed-issue').addEventListener('click', () => {
        const selected = document.querySelector('input[name="ba-select-book"]:checked');
        if (selected) {
            // Activate Book Issue tab via sidebar link click
            document.querySelector('.sidebar-nav .nav-link[data-tab="book-issue"]').click();
            
            document.getElementById('bi-name').value = selected.value;
            document.getElementById('bi-author').value = selected.getAttribute('data-author');
            
            const serialSelect = document.getElementById('bi-serial');
            serialSelect.innerHTML = `<option value="${selected.getAttribute('data-serial')}">${selected.getAttribute('data-serial')}</option>`;
            serialSelect.value = selected.getAttribute('data-serial');
        } else {
            alert('Please select a book first.');
        }
    });

    // Book Issue
    const biIssueDate = document.getElementById('bi-issue-date');
    const biReturnDate = document.getElementById('bi-return-date');
    
    document.querySelector('.sidebar-nav .nav-link[data-tab="book-issue"]').addEventListener('click', () => {
        if(!biIssueDate.value) {
            const today = new Date();
            const todayStr = formatDate(today);
            biIssueDate.value = todayStr;
            biIssueDate.setAttribute('min', todayStr);
            biReturnDate.value = addDays(today, 15);
        }
    });

    biIssueDate.addEventListener('change', (e) => {
        const selectedDate = new Date(e.target.value);
        const today = new Date();
        today.setHours(0,0,0,0);
        if (selectedDate < today) {
            alert('Issue date cannot be lesser than today.');
            e.target.value = formatDate(today);
            biReturnDate.value = addDays(today, 15);
        } else {
            biReturnDate.value = addDays(selectedDate, 15);
        }
    });

    biReturnDate.addEventListener('change', (e) => {
        const issueDate = new Date(biIssueDate.value);
        const returnDate = new Date(e.target.value);
        const diffTime = returnDate - issueDate;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 15) {
            alert('Return date cannot be more than 15 days from issue date.');
            e.target.value = addDays(issueDate, 15);
        } else if (diffDays <= 0) {
            alert('Return date must be after issue date.');
            e.target.value = addDays(issueDate, 15);
        }
    });

    document.getElementById('btn-bi-fetch').addEventListener('click', () => {
        const name = document.getElementById('bi-name').value;
        if(name) {
            const book = mockBooks.find(b => b.name.toLowerCase().includes(name.toLowerCase()));
            if(book) {
                document.getElementById('bi-author').value = book.author;
                const serialSelect = document.getElementById('bi-serial');
                serialSelect.innerHTML = `<option value="${book.serial}">${book.serial}</option>`;
            } else {
                document.getElementById('bi-author').value = 'Unknown Author';
            }
        }
    });

    document.getElementById('form-book-issue').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('bi-name').value;
        const author = document.getElementById('bi-author').value;
        const serial = document.getElementById('bi-serial').value;
        
        if (!name || !author || !serial) {
            document.getElementById('bi-error').classList.remove('hidden');
        } else {
            document.getElementById('bi-error').classList.add('hidden');
            handleTransactionSuccess(e.target);
        }
    });

    // Return Book
    document.getElementById('btn-rb-fetch').addEventListener('click', () => {
        const serial = document.getElementById('rb-serial').value;
        if (serial) {
            document.getElementById('rb-name').value = 'The Great Gatsby';
            document.getElementById('rb-author').value = 'F. Scott Fitzgerald';
            
            const today = new Date();
            const pastDate = new Date(today);
            pastDate.setDate(today.getDate() - 20); // Make it overdue for fine test
            
            document.getElementById('rb-issue-date').value = formatDate(pastDate);
            document.getElementById('rb-return-date').value = addDays(pastDate, 15);
        }
    });

    document.getElementById('form-return-book').addEventListener('submit', (e) => {
        e.preventDefault();
        const serial = document.getElementById('rb-serial').value;
        
        if (!serial) {
            document.getElementById('rb-error').classList.remove('hidden');
        } else {
            document.getElementById('rb-error').classList.add('hidden');
            
            // Go to Pay Fine directly
            document.querySelector('.sidebar-nav .nav-link[data-tab="pay-fine"]').click();
            
            document.getElementById('pf-book').value = document.getElementById('rb-name').value;
            document.getElementById('pf-author').value = document.getElementById('rb-author').value;
            document.getElementById('pf-serial').value = document.getElementById('rb-serial').value;
            
            document.getElementById('pf-issue-date').value = document.getElementById('rb-issue-date').value;
            document.getElementById('pf-return-date').value = document.getElementById('rb-return-date').value;
            document.getElementById('pf-actual-return-date').value = formatDate(new Date()); 
            
            const intendedReturnDate = new Date(document.getElementById('rb-return-date').value);
            const actualReturnDate = new Date();
            const diffTime = actualReturnDate - intendedReturnDate;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            const fine = diffDays > 0 ? diffDays * 2 : 0;
            document.getElementById('pf-fine-amount').value = fine;
            
            if (fine > 0) {
                document.getElementById('pf-paid-group').classList.remove('hidden');
                document.getElementById('pf-paid').checked = false;
            } else {
                document.getElementById('pf-paid-group').classList.add('hidden');
                document.getElementById('pf-paid').checked = true;
            }
        }
    });

    // Pay Fine
    document.getElementById('form-pay-fine').addEventListener('submit', (e) => {
        e.preventDefault();
        const fineAmt = parseInt(document.getElementById('pf-fine-amount').value || 0);
        const isPaid = document.getElementById('pf-paid').checked;

        if (fineAmt > 0 && !isPaid) {
            document.getElementById('pf-error').classList.remove('hidden');
        } else {
            document.getElementById('pf-error').classList.add('hidden');
            handleTransactionSuccess(e.target);
            document.getElementById('form-return-book').reset();
        }
    });

});

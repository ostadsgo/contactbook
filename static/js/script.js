let allContacts = []; // Stores all contacts for client-side filtering
let filteredContacts = [];
let debounceTimer;
let currentPage = 1;
const rowsPerPage = 10; // Adjust as needed

// Fetch initial data when page loads
document.addEventListener('DOMContentLoaded', function() {
    fetch('get_contacts/')
        .then(response => response.json())
        .then(data => {
            allContacts = data;
            filteredContacts = [...allContacts];
            updateResults();
            setupPagination();
        });
});


function liveSearch() {
    // Get search box value
    const query = document.getElementById('searchInput').value.trim().toLowerCase();

    // Client-side filtering
    filteredContacts = allContacts.filter(contact =>
        contact.full_name.toLowerCase().includes(query) ||
        contact.company_name.toLowerCase().includes(query) ||
        contact.city.toLowerCase().includes(query) ||
        contact.position.toLowerCase().includes(query) ||
        contact.internal_number.toLowerCase().includes(query) ||
        contact.direct_number.toLowerCase().includes(query)
    );

    currentPage = 1; // Reset to first page on new search
    updateResults();
    setupPagination();
}


function updateResults() {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = '';

    // Calculate pagination
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedContacts = filteredContacts.slice(start, end);

    // Update row counter to show actual position in filtered results
    let rowCounter = start + 1;

    paginatedContacts.forEach(contact => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${rowCounter++}</td>
            <td>${contact.full_name}</td>
            <td>${contact.company_name}</td>
            <td>${contact.city}</td>
            <td>${contact.position}</td>
            <td>${contact.internal_number}</td>
            <td>${contact.direct_number}</td>
        `;
        tableBody.appendChild(row);
    });
}


function setupPagination() {
    const paginationEl = document.getElementById('pagination');
    paginationEl.innerHTML = '';

    const totalItems = filteredContacts.length;
    const pageCount = Math.ceil(totalItems / rowsPerPage);

    // Don't show pagination if no results or single page
    if (pageCount <= 1) return;

    // Create container div
    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'paginationButtonContainer d-flex justify-content-center align-items-center btn-sm';
    paginationContainer.dir = 'rtl';

    // Previous Button
    const prevButton = createPaginationButton('قبلی', currentPage === 1, () => {
        if (currentPage > 1) {
            currentPage--;
            updateResults();
            setupPagination();
        }
    });
    // prevButton.classList.add('me-2');
    paginationContainer.appendChild(prevButton);

    // First Page Button (only show if not on first page)
    if (currentPage > 1) {
        const firstPageButton = createPaginationButton('1', false, () => {
            currentPage = 1;
            updateResults();
            setupPagination();
        });
        firstPageButton.classList.add('first-page');
        paginationContainer.appendChild(firstPageButton);
    }

    // Current Page Button (always visible)
    const currentPageButton = createPaginationButton(currentPage, false, null);
    currentPageButton.classList.add('mx-1', 'active');
    paginationContainer.appendChild(currentPageButton);

    // Ellipsis (...) if needed
    if (currentPage < pageCount - 2) {
        const ellipsis = document.createElement('span');
        ellipsis.className = 'mx-1';
        ellipsis.textContent = '...';
        paginationContainer.appendChild(ellipsis);
    }

    // Last Page Button (unless current page is last)
    if (currentPage < pageCount) {
        const lastPageButton = createPaginationButton(pageCount, false, () => {
            currentPage = pageCount;
            updateResults();
            setupPagination();
        });
        paginationContainer.appendChild(lastPageButton);
    }


    /// Next Button
    const nextButton = createPaginationButton('بعدی', currentPage === pageCount, () => {
        if (currentPage < pageCount) {
            currentPage++;
            updateResults();
            setupPagination();
        }
    });
    nextButton.classList.add('ms-2');
    paginationContainer.appendChild(nextButton);

    paginationEl.appendChild(paginationContainer);
}


// Helper function to create pagination buttons
function createPaginationButton(text, isDisabled, onClick) {
    const button = document.createElement('button');
    button.className = 'btn btn-outline-primary btn-sm';
    button.textContent = text;
    button.disabled = isDisabled;

    if (onClick) {
        button.addEventListener('click', onClick);
    }

    return button;
}


function sort_by(fieldName, direction = "asc") {
    filteredContacts = [...filteredContacts].sort((a, b) => {
        const valueA = a[fieldName] || ''; // Fallback for missing fields
        const valueB = b[fieldName] || '';

        // Case-insensitive comparison
        const comparison = valueA.localeCompare(valueB, undefined, { sensitivity: 'base' });

        return direction === 'asc' ? comparison : -comparison;
    });

    currentPage = 1;
    updateResults();
    setupPagination();
    console.log(filteredContacts);
}

document.getElementById('full_name_asc').addEventListener('click', () => sort_by("full_name", "asc"));
document.getElementById('full_name_dec').addEventListener('click', () => sort_by("full_name", "dec"));
document.getElementById('company_name_asc').addEventListener('click', () => sort_by("company_name", "asc"));
document.getElementById('company_name_dec').addEventListener('click', () => sort_by("company_name", "dec"));
document.getElementById('city_asc').addEventListener('click', () => sort_by("city", "asc"));
document.getElementById('city_dec').addEventListener('click', () => sort_by("city", "dec"));
document.getElementById('position_asc').addEventListener('click', () => sort_by("position", "asc"));
document.getElementById('position_dec').addEventListener('click', () => sort_by("position", "dec"));
document.getElementById('internal_number_asc').addEventListener('click', () => sort_by("internal_number", "asc"));
document.getElementById('internal_number_dec').addEventListener('click', () => sort_by("internal_number", "dec"));
document.getElementById('direct_number_asc').addEventListener('click', () => sort_by("direct_number", "asc"));
document.getElementById('direct_number_dec').addEventListener('click', () => sort_by("direct_number", "dec"));

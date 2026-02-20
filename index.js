/**
 * Data extracted from "Checklist Entrega Studios 12/02/2026"
 * Engineering Control System
 * This array contains all checklist items and their status for each studio.
 */
const checklistData = [
    { item: "Alizar ; Sala", s06: "Ok (Falta o verso)", s07: "Ok (Falta o verso)", s08: "Ok (Finalizado frente e verso)" },
    { item: "Alizar ; Banheiro", s06: "Ok (Falta o verso)", s07: "Ok (Falta o verso)", s08: "Ok (Finalizado frente e verso)" },
    { item: "Torneira ; Cozinha", s06: "Ok", s07: "Ok", s08: "Ok" },
    { item: "Torneira ; Banheiro", s06: "Ok", s07: "Ok", s08: "Ok" },
    { item: "Vaso", s06: "(Pendente)", s07: "Ok", s08: "Ok" },
    { item: "Chuveiro", s06: "OK", s07: "OK", s08: "Ok" },
    { item: "Pia ; Cozinha", s06: "Ok", s07: "Ok", s08: "Ok" },
    { item: "Cuba ; Banheiro", s06: "Ok", s07: "Ok", s08: "Ok" },
    { item: "Ducha", s06: "(Pendente)", s07: "OK", s08: "Ok" },
    { item: "Brise", s06: "(Em andamento)", s07: "(Pendente)", s08: "OK (Já no lugar , falta acabamento)" },
    { item: "Portas de vidro", s06: "(Em andamento)", s07: "(Pendente)", s08: "(Em andamento)" },
    { item: "Pintura de acabamento sala", s06: "(Pendente)", s07: "(Pendente)", s08: "OK" },
    { item: "Pintura de acabamento banheiro", s06: "(Pendente)", s07: "(Pendente)", s08: "(Pendente)" },
    { item: "Luminária da Sala", s06: "(Pendente)", s07: "(Pendente)", s08: "(Pendente)" },
    { item: "Luminária dos banheiros", s06: "(Pendente)", s07: "(Pendente)", s08: "(Pendente)" },
    { item: "Finalizar acabamentos bancada", s06: "(Pendente)", s07: "(Pendente)", s08: "(Pendente)" },
    { item: "Acabamentos metálicos", s06: "(Pendente)", s07: "(Pendente)", s08: "(Pendente)" }
];

// Reference to the table body element where rows will be inserted
const tableBody = document.getElementById('tableBody');

/**
 * Determines the CSS class based on the status text content.
 * This allows different styles for "Ok", "Pendente", "Em Andamento".
 * @param {string} text - The status description.
 * @returns {string} - The CSS class name.
 */
function getStatusClass(text) {
    const lowerText = text.toLowerCase(); // Convert to lowercase for easier comparison
    if (lowerText.includes('pendente')) return 'status-pendente';
    if (lowerText.includes('andamento')) return 'status-andamento';
    if (lowerText.includes('ok')) return 'status-ok';
    return ''; // Default: no class
}

/**
 * Renders the table rows based on the provided data array.
 * Each row corresponds to one checklist item with its status in each studio.
 * @param {Array} data - Array of checklist objects.
 */
function renderTable(data) {
    // Build HTML rows dynamically using template literals
    tableBody.innerHTML = data.map(row => `
        <tr>
            <td><strong>${row.item}</strong></td>
            <td><span class="${getStatusClass(row.s06)}">${row.s06}</span></td>
            <td><span class="${getStatusClass(row.s07)}">${row.s07}</span></td>
            <td><span class="${getStatusClass(row.s08)}">${row.s08}</span></td>
        </tr>
    `).join(''); // Join rows into a single string
}

/**
 * Filters the table based on the user's input.
 * It checks if the search term is included in the item name.
 */
function filterTable() {
    const term = document.getElementById('searchInput').value.toLowerCase(); // Get search term
    const filteredData = checklistData.filter(row => 
        row.item.toLowerCase().includes(term) // Keep only items that match
    );
    renderTable(filteredData); // Re-render table with filtered results
}

// Initial render of the full checklist when the page loads
renderTable(checklistData);

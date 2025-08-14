




const CUSTOMER_TYPES = [
    'Hotel Customer',
    'Local Customer',
    'Ship Customer'
];

function isValidCustomerCardPresent() {
    // Search the entire right panel for visible, selected customer cards
    // Try to find the main sale/customer panel (usually the rightmost panel)
    let rightPanel = document.querySelector('div[role="main"], .main, .sale, .register, .content, .container');
    if (!rightPanel) {
        // fallback: search the whole document
        rightPanel = document.body;
    }
    const cardCandidates = Array.from(rightPanel.querySelectorAll('[class*="customer" i]'));
    for (const card of cardCandidates) {
        // Only consider visible cards
        const style = window.getComputedStyle(card);
        if (style.display === 'none' || style.visibility === 'hidden' || card.offsetParent === null) continue;
        // Exclude dropdown suggestions (which are usually absolutely positioned or have a role/listbox)
        if (card.closest('[role="listbox"]')) continue;
        const text = card.textContent ? card.textContent.replace(/\s+/g, ' ').toLowerCase() : '';
        if (CUSTOMER_TYPES.some(type => text.includes(type.toLowerCase()))) {
            return true;
        }
    }
    return false;
}


function enforceCustomerTypeByCard() {
    const payButton = document.querySelector('button#wr-pay-button');
    if (!payButton) return;

    function updatePayButtonAndShield() {
        const valid = isValidCustomerCardPresent();
        payButton.disabled = !valid;

        let shield = document.getElementById('ls-customer-enforcer-shield');
        // Only show shield if payButton is visible and not valid
        const payButtonVisible = payButton.offsetParent !== null && window.getComputedStyle(payButton).display !== 'none' && window.getComputedStyle(payButton).visibility !== 'hidden';
        if (!valid && payButtonVisible) {
            if (!shield) {
                shield = document.createElement('div');
                shield.id = 'ls-customer-enforcer-shield';
                shield.style.position = 'absolute';
                shield.style.pointerEvents = 'auto';
                shield.style.background = 'rgba(0,0,0,0)';
                shield.style.cursor = 'pointer';
                shield.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    alert('Island booty says to proceed you must type one of the following in the add customer field to continue: Hotel Customer, Local Customer, or Ship Customer.\n\nIsla Booty dice: Para continuar, debe escribir uno de los siguientes en el campo agregar cliente: Hotel Customer, Local Customer, o Ship Customer.');
                });
                payButton.parentNode.style.position = 'relative';
                payButton.parentNode.appendChild(shield);
            }
            // Always update shield size/position in case of layout changes
            shield.style.left = payButton.offsetLeft + 'px';
            shield.style.top = payButton.offsetTop + 'px';
            shield.style.width = payButton.offsetWidth + 'px';
            shield.style.height = payButton.offsetHeight + 'px';
            shield.style.zIndex = 9999;
        } else {
            if (shield) shield.remove();
        }
    }

    // Remove previous listeners to avoid stacking
    payButton.removeEventListener('click', window._ls_customer_enforcer_click);
    payButton.removeEventListener('mousedown', window._ls_customer_enforcer_mousedown);

    window._ls_customer_enforcer_click = function(event) {
        if (!isValidCustomerCardPresent()) {
            event.preventDefault();
            event.stopImmediatePropagation();
            alert('Island booty says to proceed you must type one of the following in the add customer field to continue: Hotel Customer, Local Customer, or Ship Customer.\n\nIsla Booty dice: Para continuar, debe escribir uno de los siguientes en el campo agregar cliente: Hotel Customer, Local Customer, o Ship Customer.');
        }
    };
    window._ls_customer_enforcer_mousedown = function(event) {
        if (!isValidCustomerCardPresent()) {
            alert('Island booty says to proceed you must type one of the following in the add customer field to continue: Hotel Customer, Local Customer, or Ship Customer.\n\nIsla Booty dice: Para continuar, debe escribir uno de los siguientes en el campo agregar cliente: Hotel Customer, Local Customer, o Ship Customer.');
        }
    };
    payButton.addEventListener('click', window._ls_customer_enforcer_click, true);
    payButton.addEventListener('mousedown', window._ls_customer_enforcer_mousedown, true);

    // Initial state
    updatePayButtonAndShield();

    // Observe for changes in the DOM that might affect the button or customer card
    if (!window._ls_customer_enforcer_interval) {
        window._ls_customer_enforcer_interval = setInterval(updatePayButtonAndShield, 300);
    }
}

// Observe for dynamic changes
const robustObserver = new MutationObserver(() => {
    enforceCustomerTypeByCard();
});
robustObserver.observe(document.body, { childList: true, subtree: true });

// Also run on DOMContentLoaded
document.addEventListener('DOMContentLoaded', enforceCustomerTypeByCard);

document.addEventListener('DOMContentLoaded', function() {
    const customerTypeButtons = document.querySelectorAll('input[name="customerType"]');
    const payButton = document.getElementById('payButton');
    let selectedCustomerType = null;

    customerTypeButtons.forEach(button => {
        button.addEventListener('change', function() {
            selectedCustomerType = this.value;
        });
    });

    payButton.addEventListener('click', function(event) {
        if (!selectedCustomerType) {
            event.preventDefault();
            alert('Please select a customer type (Hotel, Local, Ship) before proceeding to payment.');
        } else {
            // Send the selected customer type to the content script
            chrome.runtime.sendMessage({ customerType: selectedCustomerType });
        }
    });
});
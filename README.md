# Lightspeed Customer Enforcer

## Overview
The Lightspeed Customer Enforcer is a browser extension designed to enhance the checkout process in the Lightspeed X Retail system. This extension ensures that cashiers select one of three customer types (Hotel, Local, Ship) before they can complete a sale by clicking the pay button.

## Features
- Enforces customer type selection before payment completion.
- User-friendly popup interface for selecting customer types.
- Background script to manage extension lifecycle and events.

## Installation
1. Download or clone the repository.
2. Open your browser and navigate to the extensions page (e.g., chrome://extensions/).
3. Enable "Developer mode" (usually found in the top right corner).
4. Click on "Load unpacked" and select the `lightspeed-customer-enforcer` directory.

## Usage
1. Once the extension is installed, it will automatically activate when you access the Lightspeed X Retail interface.
2. When you attempt to click the pay button, a prompt will appear if no customer type has been selected.
3. Use the popup interface to select either Hotel, Local, or Ship.
4. After selecting a customer type, you can proceed with the payment.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.
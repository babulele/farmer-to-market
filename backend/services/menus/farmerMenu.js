const logger = require('../../utils/logger');

class FarmerMenu {
  constructor() {
    this.states = {
      MAIN: 'main',
      SELL_PRODUCE_CROP: 'sell_produce_crop',
      SELL_PRODUCE_QUANTITY: 'sell_produce_quantity',
      SELL_PRODUCE_LOCATION: 'sell_produce_location',
      VIEW_ORDERS: 'view_orders',
      CHECK_PAYMENTS: 'check_payments'
    };
  }

  /**
   * Handle farmer menu input
   */
  async handleInput(session, input) {
    try {
      // Initialize session state if not set
      if (!session.data.state) {
        session.data.state = this.states.MAIN;
      }

      // Handle input based on current state
      switch (session.data.state) {
        case this.states.MAIN:
          return this.handleMainMenu(session, input);
        case this.states.SELL_PRODUCE_CROP:
          return this.handleSellProduceCrop(session, input);
        case this.states.SELL_PRODUCE_QUANTITY:
          return this.handleSellProduceQuantity(session, input);
        case this.states.SELL_PRODUCE_LOCATION:
          return this.handleSellProduceLocation(session, input);
        case this.states.VIEW_ORDERS:
          return this.handleViewOrders(session, input);
        case this.states.CHECK_PAYMENTS:
          return this.handleCheckPayments(session, input);
        default:
          return this.showMainMenu('Invalid selection. Please try again.');
      }
    } catch (error) {
      logger.error('Error in farmer menu:', error);
      return 'END An error occurred. Please try again later.';
    }
  }

  /**
   * Show farmer main menu
   */
  showMainMenu(message = '') {
    let menu = 'CON ';
    if (message) menu += `${message}\n\n`;
    menu += 'Farmer Menu\n';
    menu += '1. Sell Produce\n';
    menu += '2. View Orders\n';
    menu += '3. Check Payments';
    return menu;
  }

  /**
   * Handle main menu selection
   */
  handleMainMenu(session, input) {
    if (input.length === 0) {
      return this.showMainMenu();
    }

    const selection = input[0];
    switch (selection) {
      case '1': // Sell Produce
        session.data.state = this.states.SELL_PRODUCE_CROP;
        session.data.sellData = {};
        return 'CON Enter crop type (e.g., Maize, Beans):';
      case '2': // View Orders
        session.data.state = this.states.VIEW_ORDERS;
        return this.handleViewOrders(session, []);
      case '3': // Check Payments
        session.data.state = this.states.CHECK_PAYMENTS;
        return this.handleCheckPayments(session, []);
      default:
        return this.showMainMenu('Invalid selection. Please try again.');
    }
  }

  /**
   * Handle crop type input for selling produce
   */
  handleSellProduceCrop(session, input) {
    if (input.length === 0) {
      return 'CON Enter crop type (e.g., Maize, Beans):';
    }
    
    session.data.sellData.crop = input[0];
    session.data.state = this.states.SELL_PRODUCE_QUANTITY;
    return 'CON Enter quantity (in kg):';
  }

  /**
   * Handle quantity input for selling produce
   */
  handleSellProduceQuantity(session, input) {
    if (input.length === 0 || isNaN(input[0]) || input[0] <= 0) {
      return 'CON Please enter a valid quantity (in kg):';
    }
    
    session.data.sellData.quantity = parseFloat(input[0]);
    session.data.state = this.states.SELL_PRODUCE_LOCATION;
    return 'CON Enter your location (town/village):';
  }

  /**
   * Handle location input for selling produce
   */
  handleSellProduceLocation(session, input) {
    if (input.length === 0) {
      return 'CON Please enter your location (town/village):';
    }
    
    session.data.sellData.location = input[0];
    
    // Save the listing (in a real app, this would save to a database)
    const listing = {
      ...session.data.sellData,
      farmerPhone: session.phoneNumber,
      timestamp: new Date().toISOString(),
      status: 'available'
    };
    
    // Reset state and clear temporary data
    session.data.state = this.states.MAIN;
    delete session.data.sellData;
    
    // TODO: Save listing to database
    
    return `END Thank you! Your ${listing.quantity}kg of ${listing.crop} in ${listing.location} has been listed. Buyers will contact you.`;
  }

  /**
   * Handle viewing orders
   */
  async handleViewOrders(session, input) {
    // TODO: Fetch orders from database
    const orders = []; // Replace with actual database query
    
    if (orders.length === 0) {
      session.data.state = this.states.MAIN;
      return 'END You have no orders at the moment.';
    }
    
    // Show list of orders
    let response = 'CON Your Orders\n\n';
    orders.forEach((order, index) => {
      response += `${index + 1}. ${order.crop} - ${order.quantity}kg - ${order.status}\n`;
    });
    
    response += '\n0. Back to main menu';
    return response;
  }

  /**
   * Handle checking payments
   */
  async handleCheckPayments(session, input) {
    // TODO: Fetch payments from database
    const payments = []; // Replace with actual database query
    
    if (payments.length === 0) {
      session.data.state = this.states.MAIN;
      return 'END No payment history found.';
    }
    
    // Show payment summary
    let response = 'CON Payment History\n\n';
    let total = 0;
    
    payments.forEach((payment, index) => {
      response += `${index + 1}. ${payment.amount} KES - ${payment.status} - ${payment.date}\n`;
      if (payment.status === 'completed') {
        total += payment.amount;
      }
    });
    
    response += `\nTotal Received: ${total} KES`;
    response += '\n\n0. Back to main menu';
    
    return response;
  }
}

module.exports = new FarmerMenu();

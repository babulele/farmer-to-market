const logger = require('../utils/logger');
const farmerMenu = require('./menus/farmerMenu');
const buyerMenu = require('./menus/buyerMenu');

class USSDService {
  constructor() {
    this.sessions = new Map(); // In-memory session store (replace with Redis in production)
  }

  /**
   * Handle incoming USSD request
   * @param {string} phoneNumber - User's phone number
   * @param {string} sessionId - Unique session ID
   * @param {string} serviceCode - USSD service code
   * @param {string} text - User input text
   * @returns {Promise<string>} - USSD response
   */
  async handleUSSDRequest(phoneNumber, sessionId, serviceCode, text) {
    try {
      // Get or create session
      const session = this.getOrCreateSession(sessionId, phoneNumber);
      
      // Parse the USSD input
      const input = text ? text.split('*') : [];
      
      // Route to appropriate menu handler
      if (input.length === 0) {
        return this.showMainMenu();
      } else if (input[0] === '1') {
        // Farmer menu
        return await farmerMenu.handleInput(session, input.slice(1));
      } else if (input[0] === '2') {
        // Buyer menu
        return await buyerMenu.handleInput(session, input.slice(1));
      } else {
        return this.showMainMenu('Invalid selection. Please try again.');
      }
    } catch (error) {
      logger.error('Error in USSD service:', error);
      return 'END An error occurred. Please try again later.';
    }
  }

  /**
   * Show the main USSD menu
   */
  showMainMenu(errorMessage = '') {
    let menu = 'CON ';
    if (errorMessage) menu += `${errorMessage}\n\n`;
    menu += 'Welcome to Farmer-to-Market\n';
    menu += '1. Farmer\n';
    menu += '2. Buyer';
    return menu;
  }

  /**
   * Get or create a session
   */
  getOrCreateSession(sessionId, phoneNumber) {
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, {
        id: sessionId,
        phoneNumber,
        data: {},
        lastActivity: Date.now()
      });
    }
    return this.sessions.get(sessionId);
  }

  /**
   * Clean up expired sessions
   */
  cleanupSessions() {
    const now = Date.now();
    const timeout = 30 * 60 * 1000; // 30 minutes
    
    for (const [id, session] of this.sessions.entries()) {
      if (now - session.lastActivity > timeout) {
        this.sessions.delete(id);
      }
    }
  }
}

// Create a singleton instance
const ussdService = new USSDService();

// Clean up old sessions every hour
setInterval(() => ussdService.cleanupSessions(), 60 * 60 * 1000);

module.exports = ussdService;

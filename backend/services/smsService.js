const logger = require('../utils/logger');
const AfricasTalking = require('africastalking');

class SMSService {
  constructor() {
    // Initialize Africa's Talking client
    this.africasTalking = AfricasTalking({
      apiKey: process.env.AT_API_KEY,
      username: process.env.AT_USERNAME || 'sandbox'
    });
    this.sms = this.africasTalking.SMS;
    
    // Language templates
    this.templates = {
      en: {
        orderConfirmation: {
          farmer: (orderId, crop, quantity, buyerPhone) => 
            `New Order!\nOrder ID: ${orderId}\nCrop: ${crop}\nQuantity: ${quantity}kg\nBuyer: ${buyerPhone}\n\nPlease prepare the order.`,
          buyer: (orderId, crop, quantity, farmerPhone) => 
            `Order Confirmed!\nOrder ID: ${orderId}\nCrop: ${crop}\nQuantity: ${quantity}kg\nFarmer: ${farmerPhone}\n\nThe farmer will contact you soon.`
        },
        paymentConfirmation: {
          farmer: (amount, orderId) => 
            `Payment Received!\nAmount: KES ${amount.toLocaleString()}\nOrder ID: ${orderId}\n\nThank you for using Farmer-to-Market!`,
          buyer: (amount, orderId) => 
            `Payment Processed!\nAmount: KES ${amount.toLocaleString()}\nOrder ID: ${orderId}\n\nThank you for your purchase!`
        },
        deliveryUpdate: {
          farmer: (orderId, status) => 
            `Order Update #${orderId}\nStatus: ${status}\n\nDelivery has been confirmed.`,
          buyer: (orderId, status) => 
            `Order Update #${orderId}\nStatus: ${status}\n\nThank you for shopping with us!`
        }
      },
      sw: {
        orderConfirmation: {
          farmer: (orderId, crop, quantity, buyerPhone) => 
            `Agizo Jipya!\nNambari ya Agizo: ${orderId}\nMazao: ${crop}\nKiasi: ${quantity}kg\nMnunuzi: ${buyerPhone}\n\nTafadhali andaa agizo.`,
          buyer: (orderId, crop, quantity, farmerPhone) => 
            `Agizo Limehakikiwa!\nNambari ya Agizo: ${orderId}\nMazao: ${crop}\nKiasi: ${quantity}kg\nMkulima: ${farmerPhone}\n\nMkulima atawasiliana nawe hivi karibuni.`
        },
        paymentConfirmation: {
          farmer: (amount, orderId) => 
            `Malipo Yamepokelewa!\nKiasi: KES ${amount.toLocaleString()}\nNambari ya Agizo: ${orderId}\n\nAsante kwa kutumia Farmer-to-Market!`,
          buyer: (amount, orderId) => 
            `Malipo Yamefanyika!\nKiasi: KES ${amount.toLocaleString()}\nNambari ya Agizo: ${orderId}\n\nAsante kwa kununua!`
        },
        deliveryUpdate: {
          farmer: (orderId, status) => 
            `Habari ya Agizo #${orderId}\nHali: ${status}\n\nUwasilishaji umehakikiwa.`,
          buyer: (orderId, status) => 
            `Habari ya Agizo #${orderId}\nHali: ${status}\n\nAsante kwa kununua kwetu!`
        }
      }
    };
  }

  /**
   * Send SMS to a single recipient
   */
  async sendSMS(phoneNumber, message) {
    try {
      // Format phone number if needed
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      
      // Send SMS
      const response = await this.sms.send({
        to: [formattedNumber],
        message: message,
        // Set your shortCode or senderId
        // from: 'YOUR_SHORTCODE_OR_SENDER_ID'
      });
      
      logger.info(`SMS sent to ${formattedNumber}`, { response });
      return true;
    } catch (error) {
      logger.error('Error sending SMS:', error);
      return false;
    }
  }

  /**
   * Format phone number to international format
   */
  formatPhoneNumber(phoneNumber) {
    // Remove any non-digit characters
    let formatted = phoneNumber.replace(/\D/g, '');
    
    // If number starts with 0, replace with country code
    if (formatted.startsWith('0')) {
      formatted = '254' + formatted.substring(1);
    }
    // If number starts with +, remove it
    else if (formatted.startsWith('+')) {
      formatted = formatted.substring(1);
    }
    
    return `+${formatted}`;
  }

  /**
   * Send order confirmation to both farmer and buyer
   */
  async sendOrderConfirmation(orderDetails, language = 'en') {
    const { orderId, crop, quantity, farmerPhone, buyerPhone } = orderDetails;
    const template = this.templates[language] || this.templates.en;
    
    try {
      // Send to farmer
      const farmerMessage = template.orderConfirmation.farmer(
        orderId, crop, quantity, buyerPhone
      );
      await this.sendSMS(farmerPhone, farmerMessage);
      
      // Send to buyer
      const buyerMessage = template.orderConfirmation.buyer(
        orderId, crop, quantity, farmerPhone
      );
      await this.sendSMS(buyerPhone, buyerMessage);
      
      return true;
    } catch (error) {
      logger.error('Error sending order confirmation:', error);
      return false;
    }
  }

  /**
   * Send payment confirmation
   */
  async sendPaymentConfirmation(recipient, amount, orderId, recipientType = 'buyer', language = 'en') {
    const template = this.templates[language] || this.templates.en;
    
    try {
      const message = recipientType === 'farmer' 
        ? template.paymentConfirmation.farmer(amount, orderId)
        : template.paymentConfirmation.buyer(amount, orderId);
      
      return await this.sendSMS(recipient, message);
    } catch (error) {
      logger.error('Error sending payment confirmation:', error);
      return false;
    }
  }

  /**
   * Send delivery update
   */
  async sendDeliveryUpdate(recipient, orderId, status, recipientType = 'buyer', language = 'en') {
    const template = this.templates[language] || this.templates.en;
    
    try {
      const message = recipientType === 'farmer'
        ? template.deliveryUpdate.farmer(orderId, status)
        : template.deliveryUpdate.buyer(orderId, status);
      
      return await this.sendSMS(recipient, message);
    } catch (error) {
      logger.error('Error sending delivery update:', error);
      return false;
    }
  }
}

// Export a singleton instance
module.exports = new SMSService();

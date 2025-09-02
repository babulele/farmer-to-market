const AfricasTalking = require('africastalking');
const logger = require('../utils/logger');

// Initialize Africa's Talking
const africastalking = AfricasTalking({
  apiKey: process.env.AT_API_KEY,
  username: process.env.AT_USERNAME
}).SMS;

/**
 * Send SMS to a phone number
 * @param {string} to - Recipient phone number (format: +2547xxxxxxxx)
 * @param {string} message - Message to send
 * @returns {Promise<Object>} - Response from Africa's Talking API
 */
const sendSms = async (to, message) => {
  try {
    // Format phone number to international format if needed
    let formattedTo = to;
    if (formattedTo.startsWith('0')) {
      formattedTo = `+254${formattedTo.substring(1)}`;
    } else if (!formattedTo.startsWith('+')) {
      formattedTo = `+${formattedTo}`;
    }

    const options = {
      to: [formattedTo],
      message,
      from: process.env.AT_SENDER_ID || 'AFRICASTKNG',
    };

    logger.info(`Sending SMS to ${formattedTo}`);
    const response = await africastalking.send(options);
    logger.info(`SMS sent successfully: ${JSON.stringify(response)}`);
    return response;
  } catch (error) {
    logger.error('Error sending SMS:', error);
    throw new Error(`Failed to send SMS: ${error.message}`);
  }
};

/**
 * Send bulk SMS to multiple recipients
 * @param {string[]} recipients - Array of recipient phone numbers
 * @param {string} message - Message to send
 * @returns {Promise<Object>} - Response from Africa's Talking API
 */
const sendBulkSms = async (recipients, message) => {
  try {
    // Format phone numbers
    const formattedRecipients = recipients.map(phone => {
      if (phone.startsWith('0')) {
        return `+254${phone.substring(1)}`;
      } else if (!phone.startsWith('+')) {
        return `+${phone}`;
      }
      return phone;
    });

    const options = {
      to: formattedRecipients,
      message,
      from: process.env.AT_SENDER_ID || 'AFRICASTKNG',
    };

    logger.info(`Sending bulk SMS to ${formattedRecipients.length} recipients`);
    const response = await africastalking.send(options);
    logger.info(`Bulk SMS sent successfully: ${JSON.stringify(response)}`);
    return response;
  } catch (error) {
    logger.error('Error sending bulk SMS:', error);
    throw new Error(`Failed to send bulk SMS: ${error.message}`);
  }
};

module.exports = {
  sendSms,
  sendBulkSms,
};

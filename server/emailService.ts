import nodemailer from 'nodemailer';
import type { Order } from '@shared/schema';

// Email configuration - uses SMTP or console logging for development
const createTransporter = () => {
  // For development - log emails to console
  // In production, configure with your SMTP provider
  return nodemailer.createTransporter({
    streamTransport: true,
    newline: 'unix',
    buffer: true,
  });
};

interface EmailData {
  to: string;
  subject: string;
  html: string;
}

export async function sendOrderStatusEmail(order: Order, newStatus: string): Promise<void> {
  try {
    const transporter = createTransporter();
    
    const emailData = generateOrderStatusEmail(order, newStatus);
    
    const mailOptions = {
      from: 'sales@roofmount.co.uk',
      to: order.customerEmail,
      subject: emailData.subject,
      html: emailData.html,
    };

    // For development - log the email content
    console.log('\n=== ORDER STATUS EMAIL ===');
    console.log(`To: ${mailOptions.to}`);
    console.log(`Subject: ${mailOptions.subject}`);
    console.log(`Status: ${newStatus}`);
    console.log(`Order: ${order.orderNumber}`);
    console.log('========================\n');

    // Send the email (in development this just logs)
    await transporter.sendMail(mailOptions);
    
  } catch (error) {
    console.error('Email sending failed:', error);
  }
}

function generateOrderStatusEmail(order: Order, status: string): EmailData {
  const statusMessages = {
    pending: {
      subject: `Order Confirmation - ${order.orderNumber}`,
      message: 'Thank you for your order! We have received your order and it is currently being processed.',
      nextSteps: 'We will review your order details and contact you within 24 hours to confirm delivery arrangements.'
    },
    confirmed: {
      subject: `Order Confirmed - ${order.orderNumber}`,
      message: 'Great news! Your order has been confirmed and is now in our system.',
      nextSteps: 'Your order will be prepared for shipping and you will receive tracking information soon.'
    },
    processing: {
      subject: `Order Processing - ${order.orderNumber}`,
      message: 'Your order is currently being prepared in our warehouse.',
      nextSteps: 'Your items are being carefully packaged and will be shipped within 1-2 business days.'
    },
    shipped: {
      subject: `Order Shipped - ${order.orderNumber}`,
      message: 'Your order has been shipped and is on its way to you!',
      nextSteps: 'You should receive your delivery within 2-3 business days. Please ensure someone is available to receive the delivery.'
    },
    delivered: {
      subject: `Order Delivered - ${order.orderNumber}`,
      message: 'Your order has been successfully delivered.',
      nextSteps: 'Thank you for choosing RoofMount! If you have any questions about your products, please don\'t hesitate to contact us.'
    },
    cancelled: {
      subject: `Order Cancelled - ${order.orderNumber}`,
      message: 'Your order has been cancelled as requested.',
      nextSteps: 'If this was an error or you have questions, please contact our sales team immediately.'
    }
  };

  const statusInfo = statusMessages[status as keyof typeof statusMessages] || statusMessages.pending;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background-color: #1e40af; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .order-details { background-color: #f8fafc; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .footer { background-color: #f1f5f9; padding: 15px; text-align: center; color: #64748b; }
        .status-badge { 
          display: inline-block; 
          padding: 5px 15px; 
          border-radius: 20px; 
          font-weight: bold; 
          text-transform: uppercase;
          ${getStatusColor(status)}
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>RoofMount</h1>
        <p>Professional Mounting Solutions</p>
      </div>
      
      <div class="content">
        <h2>Order Status Update</h2>
        <p>Hello ${order.customerName},</p>
        
        <p>${statusInfo.message}</p>
        
        <div class="order-details">
          <h3>Order Details:</h3>
          <p><strong>Order Number:</strong> ${order.orderNumber}</p>
          <p><strong>Status:</strong> <span class="status-badge">${status}</span></p>
          <p><strong>Total Amount:</strong> £${parseFloat(order.totalAmount).toFixed(2)}</p>
          <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        
        <p><strong>Next Steps:</strong> ${statusInfo.nextSteps}</p>
        
        <p>If you have any questions about your order, please don't hesitate to contact us at sales@roofmount.co.uk or call us during business hours.</p>
        
        <p>Best regards,<br>The RoofMount Team</p>
      </div>
      
      <div class="footer">
        <p>RoofMount - Professional Mounting Solutions</p>
        <p>Email: sales@roofmount.co.uk | Web: roofmount.co.uk</p>
      </div>
    </body>
    </html>
  `;

  return {
    to: order.customerEmail,
    subject: statusInfo.subject,
    html
  };
}

function getStatusColor(status: string): string {
  const colors = {
    pending: 'background-color: #fbbf24; color: #92400e;',
    confirmed: 'background-color: #34d399; color: #065f46;',
    processing: 'background-color: #60a5fa; color: #1e3a8a;',
    shipped: 'background-color: #a78bfa; color: #5b21b6;',
    delivered: 'background-color: #10b981; color: #064e3b;',
    cancelled: 'background-color: #f87171; color: #991b1b;'
  };
  return colors[status as keyof typeof colors] || colors.pending;
}
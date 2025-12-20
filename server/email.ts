// Resend integration for sending booking notification emails
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

// Get fresh Resend client (don't cache - tokens expire)
export async function getResendClient() {
  const credentials = await getCredentials();
  return {
    client: new Resend(credentials.apiKey),
    fromEmail: credentials.fromEmail
  };
}

interface BookingData {
  name: string;
  phone: string;
  email?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  houseId?: string;
  message?: string;
}

export async function sendBookingNotification(booking: BookingData): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const houseNames: Record<string, string> = {
      'big-cabin': 'Дом №1 А-фрейм (36м², 2 этажа, до 4 гостей)',
      'small-cabin': 'Дом №2 (24м², 1 этаж, до 4 гостей, Xbox)',
      'any': 'Любой дом',
    };
    const houseName = booking.houseId 
      ? houseNames[booking.houseId] || booking.houseId 
      : 'Любой дом';

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #3d6b50; border-bottom: 2px solid #3d6b50; padding-bottom: 10px;">
          Новая заявка на бронирование
        </h1>
        
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="margin-top: 0; color: #333;">Контактные данные</h2>
          <p><strong>Имя:</strong> ${booking.name}</p>
          <p><strong>Телефон:</strong> <a href="tel:${booking.phone}">${booking.phone}</a></p>
          ${booking.email ? `<p><strong>Email:</strong> <a href="mailto:${booking.email}">${booking.email}</a></p>` : ''}
        </div>
        
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="margin-top: 0; color: #333;">Детали бронирования</h2>
          <p><strong>Дата заезда:</strong> ${booking.checkIn}</p>
          <p><strong>Дата выезда:</strong> ${booking.checkOut}</p>
          <p><strong>Количество гостей:</strong> ${booking.guests}</p>
          <p><strong>Выбранный дом:</strong> ${houseName}</p>
        </div>
        
        ${booking.message ? `
        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
          <h2 style="margin-top: 0; color: #333;">Пожелания гостя</h2>
          <p style="white-space: pre-wrap;">${booking.message}</p>
        </div>
        ` : ''}
        
        <p style="color: #666; font-size: 12px; margin-top: 30px; text-align: center;">
          Отправлено с сайта ProGlamp Сосны
        </p>
      </div>
    `;

    // Using Resend test sender - can only send to account owner's email
    // To send to any email, verify your domain at https://resend.com/domains
    const { data, error } = await client.emails.send({
      from: 'ProGlamp Сосны <onboarding@resend.dev>',
      to: ['sosenka2025@yandex.ru'],
      subject: `Новая заявка от ${booking.name} (${booking.checkIn} - ${booking.checkOut})`,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend error:', error);
      return false;
    }

    console.log('Email sent successfully:', data?.id);
    return true;
  } catch (error) {
    console.error('Failed to send booking notification:', error);
    return false;
  }
}

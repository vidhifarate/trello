import { SESClient, SendEmailCommand, type SendEmailCommandInput,  } from "@aws-sdk/client-ses";
import { sesClient } from "./ses.service.js";


export interface SingleUserEmailOptions {
  recipientEmail: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}


// const welcomeHtml = `
//       <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
//         <h1 style="color: #4A90E2;">Hello!</h1>
//         <p>Thank you for connecting with us. Your account profile setup is now fully verified.</p>
//         <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
//         <p style="font-size: 12px; color: #777;">Sent via Automated Server Security Infrastructure.</p>
//       </div>
//     `;


    export const sendOTPmail = async(email:string,otp:string)=>{
      const payload: SendEmailCommandInput = {
        Source: 'vidhi.farate@coditas.com',
        Destination: {
          ToAddresses: [email],
        },
        Message: {
          Subject: {
            Charset: "UTF-8",
            Data: "Trello - verify your account with OTP",
          },
          Body: {
            Html: {
              Charset: "UTF-8",
              Data:  `<p>Your OTP for account verification is: <strong>${otp}</strong>. It is valid for 10 minutes.</p>`,
            },
            Text: {
              Charset: "UTF-8",
              Data: `Your OTP for account verification is: ${otp}. It is valid for 10 minutes.`,
            },
          },
        },
      };
    
      try {
        const command = new SendEmailCommand(payload);
        const result = await sesClient.send(command);
        return result.MessageId || "OTP Sent Successfully";
      } catch (error) {
        console.error(`[AWS SES ERROR] Failed sending OTP to ${email}:`, error);
        throw error;
      }
    }

  


export const sendSingleEmail = async (options: SingleUserEmailOptions) => {
  const { recipientEmail, subject, htmlContent, textContent } = options;
  
  const verifiedSender = "vidhi.farate@coditas.com"; 

  const payload: SendEmailCommandInput = {
    Source: verifiedSender,
    Destination: {
      ToAddresses: [recipientEmail], 
    },
    Message: {
      Subject: {
        Charset: "UTF-8",
        Data: subject,
      },
      Body: {
        Html: {
          Charset: "UTF-8",
          Data:  htmlContent+textContent,
        },
        Text: {
          Charset: "UTF-8",
          Data: textContent || "Please use an HTML compatible email viewer to display this message.",
        },
      },
    },
  };

  try {
    const command = new SendEmailCommand(payload);
    const result = await sesClient.send(command);
    
    return result.MessageId || "Delivered Successfully";
  } catch (error) {
    console.error(`[AWS SES ERROR] Failed sending to ${recipientEmail}:`, error);
    throw error;
  }
};


export default {sendOTPmail}
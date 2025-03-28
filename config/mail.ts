import env from '#start/env'
import { defineConfig, transports } from '@adonisjs/mail'

const mailConfig = defineConfig({
  default: env.get('MAIL_MAILER', 'smtp'),

   /**
    * The mailers object can be used to configure multiple mailers
    * each using a different transport or same transport with different
    * options.
   */
  mailers: { 
    smtp: transports.smtp({
      host: env.get('MAIL_HOST'),
      port: env.get('MAIL_PORT'),
			/**
       * Uncomment the auth block if your SMTP
       * server needs authentication
       */
      auth: {
        type: 'login',
        user: env.get('MAIL_USERNAME', ''),
        pass: env.get('MAIL_PASSWORD', ''),
      },
    }),

    // smtp_oauth: transports.smtp({
    //   host: env.get('MAIL_HOST'),
    //   port: env.get('MAIL_PORT'),
    //   secure: true,
    //   auth: {
    //     type: 'OAuth2',
    //     user: env.get('MAIL_USERNAME', ''),
    //     serviceClient: env.get('MAIL_CLIENT_ID', ''),
    //     privateKey: env.get('MAIL_PRIVATE_KEY', ''),
    //   },
    // }),
  },

  from: {
    address: env.get('MAIL_FROM_ADDRESS', 'noreply@jobs.com'),
    name: env.get('MAIL_FROM_NAME', 'Jobs'),
  },
})

export default mailConfig

declare module '@adonisjs/mail/types' {
  export interface MailersList extends InferMailers<typeof mailConfig> {}
}
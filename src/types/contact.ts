export interface ContactForm {
  name: string;
  email: string;
  documentType: string;
  documentNumber: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  documentType?: string;
  documentNumber?: string;
  subject?: string;
  message?: string;
}

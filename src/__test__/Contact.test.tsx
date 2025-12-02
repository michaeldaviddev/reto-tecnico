import { describe, it, expect } from "@jest/globals";
import { validateForm } from "../pages/Contact";
import type { ContactForm } from "../types/contact";

describe("Contact Form Validation", () => {
  it("should return errors when all fields are empty", () => {
    const formData: ContactForm = {
      name: "",
      email: "",
      documentType: "",
      documentNumber: "",
      subject: "",
      message: "",
    };

    const errors = validateForm(formData);

    expect(errors.name).toBe("El nombre es requerido");
    expect(errors.email).toBe("El email es requerido");
    expect(errors.documentType).toBe("Seleccione un tipo de documento");
    expect(errors.documentNumber).toBe("El número de documento es requerido");
    expect(errors.subject).toBe("El asunto es requerido");
    expect(errors.message).toBe("El mensaje es requerido");
  });

  it("should return email error when email is invalid", () => {
    const formData: ContactForm = {
      name: "Juan Pérez",
      email: "invalid-email",
      documentType: "DNI",
      documentNumber: "12345678",
      subject: "Consulta",
      message: "Este es un mensaje de prueba",
    };

    const errors = validateForm(formData);

    expect(errors.email).toBe("Email no válido");
  });

  it("should return message error when message is too short", () => {
    const formData: ContactForm = {
      name: "Juan Pérez",
      email: "juan@example.com",
      documentType: "DNI",
      documentNumber: "12345678",
      subject: "Consulta",
      message: "Corto",
    };

    const errors = validateForm(formData);

    expect(errors.message).toBe("El mensaje debe tener al menos 10 caracteres");
  });

  it("should return no errors when all fields are valid", () => {
    const formData: ContactForm = {
      name: "Juan Pérez",
      email: "juan@example.com",
      documentType: "DNI",
      documentNumber: "12345678",
      subject: "Consulta sobre productos",
      message: "Este es un mensaje válido con más de 10 caracteres",
    };

    const errors = validateForm(formData);

    expect(Object.keys(errors)).toHaveLength(0);
  });
});

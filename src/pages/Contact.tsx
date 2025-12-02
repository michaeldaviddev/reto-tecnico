import { useState, useCallback } from "react";
import styled from "styled-components";
import Modal from "../components/Modal";
import api from "../services/api";
import type { ContactForm, ContactFormErrors } from "../types/contact";

const Container = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #1a4d8f;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const Form = styled.form`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #1a4d8f;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #1a4d8f;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #1a4d8f;
  }
`;

const Error = styled.span`
  color: #c53030;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
`;

const SubmitButton = styled.button`
  background-color: #1a4d8f;
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1rem;
  width: 100%;

  &:hover {
    background-color: #143a6f;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const initialFormState: ContactForm = {
  name: "",
  email: "",
  documentType: "",
  documentNumber: "",
  subject: "",
  message: "",
};

export const validateForm = (form: ContactForm): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  if (!form.name.trim()) {
    errors.name = "El nombre es requerido";
  }

  if (!form.email.trim()) {
    errors.email = "El email es requerido";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Email no válido";
  }

  if (!form.documentType) {
    errors.documentType = "Seleccione un tipo de documento";
  }

  if (!form.documentNumber.trim()) {
    errors.documentNumber = "El número de documento es requerido";
  }

  if (!form.subject.trim()) {
    errors.subject = "El asunto es requerido";
  }

  if (!form.message.trim()) {
    errors.message = "El mensaje es requerido";
  } else if (form.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres";
  }

  return errors;
};

const Contact = () => {
  const [formData, setFormData] = useState<ContactForm>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: "",
    message: "",
  });

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof ContactFormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post("https://jsonplaceholder.typicode.com/posts", formData);

      setModalState({
        isOpen: true,
        title: "Éxito",
        message:
          "Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.",
      });

      setFormData(initialFormState);
      setErrors({});
    } catch (err) {
      setModalState({
        isOpen: true,
        title: "Error",
        message:
          "Hubo un error al enviar tu mensaje. Por favor, intenta nuevamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <Container>
      <Title>Contáctanos</Title>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <Error>{errors.name}</Error>}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <Error>{errors.email}</Error>}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="documentType">Tipo de Documento</Label>
          <Select
            id="documentType"
            name="documentType"
            value={formData.documentType}
            onChange={handleChange}
          >
            <option value="">Seleccione...</option>
            <option value="DNI">DNI</option>
            <option value="CE">Carnet de Extranjería</option>
            <option value="Pasaporte">Pasaporte</option>
          </Select>
          {errors.documentType && <Error>{errors.documentType}</Error>}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="documentNumber">Número de Documento</Label>
          <Input
            id="documentNumber"
            name="documentNumber"
            type="text"
            value={formData.documentNumber}
            onChange={handleChange}
          />
          {errors.documentNumber && <Error>{errors.documentNumber}</Error>}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="subject">Asunto</Label>
          <Input
            id="subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
          />
          {errors.subject && <Error>{errors.subject}</Error>}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="message">Mensaje</Label>
          <TextArea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
          {errors.message && <Error>{errors.message}</Error>}
        </FormGroup>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar"}
        </SubmitButton>
      </Form>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        message={modalState.message}
      />
    </Container>
  );
};

export default Contact;

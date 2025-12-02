import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import productService from '../services/productService';
import type { Product } from '../types/product';

const Container = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const BackButton = styled.button`
  background-color: #666;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  margin-bottom: 2rem;

  &:hover {
    background-color: #555;
  }
`;

const DetailCard = styled.article`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;

const DetailImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
`;

const DetailContent = styled.div`
  padding: 2rem;
`;

const Title = styled.h1`
  color: #1a4d8f;
  margin-bottom: 1rem;
  font-size: 2rem;
`;

const Description = styled.p`
  color: #666;
  line-height: 1.8;
  font-size: 1.1rem;
`;

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`;

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        const data = await productService.getProductById(id);
        setProduct(data || null);
      } catch (err) {
        console.error('Error al cargar el producto', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loading>Cargando...</Loading>;
  if (!product) return <Loading>Producto no encontrado</Loading>;

  return (
    <Container>
      <BackButton onClick={() => navigate('/')}>← Volver</BackButton>
      <DetailCard>
        <DetailImage src={product.image} alt={product.title} />
        <DetailContent>
          <Title>{product.title}</Title>
          <Description>{product.fullDescription}</Description>
        </DetailContent>
      </DetailCard>
    </Container>
  );
};

export default ProductDetail;
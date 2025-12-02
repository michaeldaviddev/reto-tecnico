import { useState, useEffect } from "react";
import styled from "styled-components";
import ProductCard from "../components/ProductCard";
import productService from "../services/productService";
import type { Product } from "../types/product";

const Container = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #1a4d8f;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`;

const Error = styled.div`
  text-align: center;
  padding: 3rem;
  color: #c53030;
`;

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } catch (err) {
        setError("Error al cargar los productos");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <Loading>Cargando productos...</Loading>;
  if (error) return <Error>{error}</Error>;

  return (
    <Container>
      <Title>Nuestros Productos</Title>
      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </Container>
  );
};

export default Home;

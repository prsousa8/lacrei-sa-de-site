
import React from 'react';
import styled from 'styled-components';
import { ArrowRight, Shield, Heart, Users } from 'lucide-react';

const Hero = styled.section`
  padding: 80px 24px;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 64px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
    padding: 40px 24px;
  }
`;

const Content = styled.div`
  flex: 1;
`;

const Title = styled.h2`
  font-size: 48px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 32px;
  }
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: ${props => props.theme.colors.subtitle};
  margin-bottom: 40px;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const CTAButton = styled.button`
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(1, 131, 144, 0.2);
  transition: transform 0.2s, background 0.2s;

  &:hover {
    background: ${props => props.theme.colors.primaryHover};
    transform: translateY(-2px);
  }
`;

const SecButton = styled.button`
  background: white;
  color: ${props => props.theme.colors.primary};
  border: 2px solid ${props => props.theme.colors.primary};
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #f0fbfc;
  }
`;

const ImageContainer = styled.div`
  flex: 1;
  img {
    width: 100%;
    border-radius: 16px;
    box-shadow: 20px 20px 0px ${props => props.theme.colors.primary}22;
  }
`;

const Features = styled.section`
  background: #f8f8f8;
  padding: 80px 24px;
`;

const FeatureGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 16px;
  text-align: center;
  
  svg {
    color: ${props => props.theme.colors.primary};
    margin-bottom: 24px;
  }

  h3 {
    margin-bottom: 16px;
    font-size: 20px;
  }

  p {
    color: ${props => props.theme.colors.subtitle};
    font-size: 16px;
  }
`;

const Home: React.FC<{ onStartSearch: () => void }> = ({ onStartSearch }) => {
  return (
    <>
      <Hero>
        <Content>
          <Title>Acolhimento de saúde para a comunidade <span style={{color: '#018390'}}>LGBTQIAPN+</span></Title>
          <Subtitle>
            Encontre profissionais de saúde que entendem você e garantem um atendimento digno e sem preconceitos.
          </Subtitle>
          <ButtonGroup>
            <CTAButton onClick={onStartSearch} aria-label="Buscar profissionais agora">
              Buscar profissionais <ArrowRight size={20} />
            </CTAButton>
            <SecButton aria-label="Saber mais sobre a Lacrei">Saiba mais</SecButton>
          </ButtonGroup>
        </Content>
        <ImageContainer>
          <img src="https://picsum.photos/seed/lacrei-hero/600/400" alt="Pessoas sorrindo em um ambiente de saúde acolhedor" />
        </ImageContainer>
      </Hero>

      <Features>
        <FeatureGrid>
          <FeatureCard>
            <Shield size={48} />
            <h3>Segurança e Sigilo</h3>
            <p>Seus dados e sua história protegidos em um ambiente seguro.</p>
          </FeatureCard>
          <FeatureCard>
            <Heart size={48} />
            <h3>Acolhimento Real</h3>
            <p>Profissionais treinados para respeitar sua identidade.</p>
          </FeatureCard>
          <FeatureCard>
            <Users size={48} />
            <h3>Comunidade</h3>
            <p>Faça parte da maior rede de saúde inclusiva do país.</p>
          </FeatureCard>
        </FeatureGrid>
      </Features>
    </>
  );
};

export default Home;

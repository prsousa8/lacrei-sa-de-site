
import React from 'react';
import styled from 'styled-components';

const FooterBase = styled.footer`
  background: white;
  padding: 64px 24px;
  border-top: 1px solid #EEEEEE;
`;

const FooterGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const FooterColumn = styled.div`
  h4 {
    color: ${props => props.theme.colors.text};
    margin-bottom: 24px;
    font-weight: 700;
  }

  ul {
    list-style: none;
    li {
      margin-bottom: 12px;
      a {
        color: ${props => props.theme.colors.subtitle};
        text-decoration: none;
        transition: color 0.2s;
        &:hover {
          color: ${props => props.theme.colors.primary};
        }
      }
    }
  }
`;

const Copyright = styled.div`
  max-width: 1200px;
  margin: 64px auto 0;
  padding-top: 32px;
  border-top: 1px solid #EEEEEE;
  color: ${props => props.theme.colors.subtitle};
  font-size: 14px;
`;

const Footer: React.FC = () => {
  return (
    <FooterBase role="contentinfo">
      <FooterGrid>
        <FooterColumn>
          <h4>Lacrei Saúde</h4>
          <ul>
            <li><a href="#">Quem Somos</a></li>
            <li><a href="#">Nossa Missão</a></li>
            <li><a href="#">Carreiras</a></li>
          </ul>
        </FooterColumn>
        <FooterColumn>
          <h4>Para Pacientes</h4>
          <ul>
            <li><a href="#">Buscar Profissionais</a></li>
            <li><a href="#">Seus Direitos</a></li>
            <li><a href="#">Guia de Saúde</a></li>
          </ul>
        </FooterColumn>
        <FooterColumn>
          <h4>Para Profissionais</h4>
          <ul>
            <li><a href="#">Cadastrar Perfil</a></li>
            <li><a href="#">Treinamentos</a></li>
            <li><a href="#">Comunidade</a></li>
          </ul>
        </FooterColumn>
        <FooterColumn>
          <h4>Suporte</h4>
          <ul>
            <li><a href="#">Central de Ajuda</a></li>
            <li><a href="#">Fale Conosco</a></li>
            <li><a href="#">Privacidade</a></li>
          </ul>
        </FooterColumn>
      </FooterGrid>
      <Copyright>
        © {new Date().getFullYear()} Lacrei Saúde. Feito com orgulho pela comunidade.
      </Copyright>
    </FooterBase>
  );
};

export default Footer;


import React, { useState } from 'react';
import styled from 'styled-components';
import { Menu, X } from 'lucide-react';

const Nav = styled.header`
  height: 80px;
  background: white;
  border-bottom: 1px solid #EEEEEE;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 24px;
  font-weight: 800;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  user-select: none;
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 32px;
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

const Link = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.$active ? props.theme.colors.primary : props.theme.colors.text};
  cursor: pointer;
  transition: color 0.2s;
  padding: 8px 0;
  border-bottom: 2px solid ${props => props.$active ? props.theme.colors.primary : 'transparent'};

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const PrimaryButton = styled.button`
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${props => props.theme.colors.primaryHover};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: block;
  }
`;

interface HeaderProps {
  onNavigate: (page: 'home' | 'search') => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  return (
    <Nav role="banner">
      <Container>
        <Logo onClick={() => onNavigate('home')} aria-label="Lacrei Saúde Home">Lacrei Saúde</Logo>
        
        <NavLinks role="navigation">
          <Link $active={currentPage === 'home'} onClick={() => onNavigate('home')}>Para você</Link>
          <Link $active={currentPage === 'search'} onClick={() => onNavigate('search')}>Profissionais</Link>
          <Link>Quem somos</Link>
          <PrimaryButton aria-label="Entrar na plataforma">Entrar</PrimaryButton>
        </NavLinks>

        <MobileToggle aria-label="Abrir menu">
          <Menu size={32} />
        </MobileToggle>
      </Container>
    </Nav>
  );
};

export default Header;

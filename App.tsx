
import React, { useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { theme } from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import Assistant from './components/Assistant';

const MainContainer = styled.main`
  min-height: calc(100vh - 80px - 300px);
  background-color: ${props => props.theme.colors.white};
`;

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'search'>('home');

  return (
    <ThemeProvider theme={theme}>
      <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
      <MainContainer>
        {currentPage === 'home' ? (
          <Home onStartSearch={() => setCurrentPage('search')} />
        ) : (
          <Search />
        )}
      </MainContainer>
      <Footer />
      <Assistant />
    </ThemeProvider>
  );
};

export default App;


import React from 'react';
import styled from 'styled-components';
import { MOCK_PROFESSIONALS } from '../constants';
import { Star, MapPin } from 'lucide-react';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const Card = styled.div`
  background: white;
  border: 1px solid #EEEEEE;
  border-radius: 12px;
  padding: 24px;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.05);
  }
`;

const ProfImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 16px;
`;

const ProfName = styled.h3`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const Specialty = styled.p`
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 16px;
`;

const Info = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${props => props.theme.colors.subtitle};
  font-size: 14px;
  margin-bottom: 8px;
`;

const Badge = styled.span`
  background: #f0fbfc;
  color: ${props => props.theme.colors.primary};
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  margin-right: 8px;
  margin-top: 8px;
  display: inline-block;
`;

const Search: React.FC = () => {
  return (
    <Container>
      <Title>Encontre o acolhimento ideal</Title>
      <Grid>
        {MOCK_PROFESSIONALS.map(prof => (
          <Card key={prof.id}>
            <ProfImage src={prof.image} alt={`Foto de ${prof.name}`} />
            <ProfName>{prof.name}</ProfName>
            <Specialty>{prof.specialty}</Specialty>
            <Info><Star size={16} fill="#FFD700" color="#FFD700" /> {prof.rating} ({prof.reviewsCount} avaliações)</Info>
            <Info><MapPin size={16} /> {prof.location}</Info>
            <div>
              {prof.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
            </div>
          </Card>
        ))}
      </Grid>
    </Container>
  );
};

export default Search;

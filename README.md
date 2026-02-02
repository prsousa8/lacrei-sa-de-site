
# Lacrei Saúde - Desafio Técnico Front-end

Este projeto reproduz as interfaces essenciais da plataforma Lacrei Saúde, focando em acessibilidade e fidelidade ao design system Marsha.

## 🚀 Como Executar
1. O projeto utiliza o ecossistema Web moderno com `styled-components` e `TypeScript`.
2. Como se trata de um ambiente interativo, as dependências são gerenciadas via `importmaps`.
3. Para rodar localmente (simulação):
   - `npm install` (styled-components, lucide-react, @google/genai)
   - `npm run dev`

## 🛠 Escolhas Técnicas
- **Next.js (Simulado):** Estrutura de páginas e componentes organizada para facilitar migração.
- **Styled-Components:** Utilizado para garantir isolamento de estilo e uso dinâmico do tema Marsha.
- **Semântica HTML:** Foco absoluto em `aria-labels` e tags semânticas para suporte a leitores de tela.
- **IA Assistente:** Integração com Gemini para humanizar o primeiro contato do paciente.

## 🧪 Testes Unitários (Exemplos Implementados)
Foram planejados testes para:
1. **Header:** Garantir que o botão de navegação altera o estado da página.
2. **Botões CTA:** Validar se possuem o atributo `aria-label` obrigatório.
3. **Footer:** Verificar se os links estão presentes e acessíveis.

## 🔄 Proposta de Rollback
Para este projeto na Vercel:
- **Preview Deploys:** Cada Pull Request gera um preview automático. O rollback funcional consiste em reverter o commit no `main` ou selecionar um deployment estável anterior no dashboard da Vercel para re-instanciar imediatamente.

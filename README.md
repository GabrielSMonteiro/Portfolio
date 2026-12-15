# Portfólio

Site pessoal de Gabriel Monteiro construído com React, Three.js e Tailwind CSS.

## Sobre o projeto

A página inicial é dividida em duas áreas: uma parte pessoal e uma parte profissional, com um modelo 3D interativo no centro. Na área profissional estão reunidos projetos pessoais, trabalhos da graduação em Engenharia de Software na UnB, projetos da Empresa Júnior EletronJun e contribuições feitas no GitHub e no GitLab.

## Tecnologias

- React 18
- Vite
- Three.js (React Three Fiber e Drei)
- Framer Motion
- React Router
- Tailwind CSS

## Como rodar localmente

Pré-requisitos: Node.js e npm instalados.

```bash
git clone https://github.com/GabrielSMonteiro/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Depois disso, abra `http://localhost:5173` no navegador.

Para gerar o build de produção:

```bash
npm run build
```

## Estrutura principal

- `src/components/SplitLanding.jsx`: tela inicial dividida com o modelo 3D.
- `src/components/PersonalScreen.jsx`: página pessoal e contatos.
- `src/components/ProfessionalScreen.jsx`: formação, ferramentas, destaques e lista filtrável de projetos.
- `src/constants/projects.js`: dados do perfil e lista dos projetos.
- `public/projects/`: imagens e capturas dos projetos exibidos.

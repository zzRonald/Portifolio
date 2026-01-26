# 📖 Changelog
Todas as mudanças notáveis neste projeto serão documentadas aqui.  
O formato segue as recomendações do [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) e versionamento semântico [SemVer](https://semver.org/).

---

## [Unreleased]
- Adição de página de projetos com integração a API externa (GitHub/LinkedIn).
- Implementação de testes unitários para componentes principais.
- Suporte multilíngue (i18n) para português e inglês.
- Deploy automatizado via GitHub Actions.

---

## [1.0.0] - 2026-01-26
### Added
- Estrutura inicial do projeto **portfolio-ronald** utilizando **Vite + React + TypeScript**.
- Configuração de **Tailwind CSS** para estilização responsiva e moderna.
- Página inicial (`Home.tsx`) com apresentação pessoal e seção de destaque.
- Componentes reutilizáveis em `src/components/` (ex: Header, Footer, Card).
- Context API (`ThemeContext`) para alternância entre tema claro e escuro.
- Custom hooks em `src/hooks/` para gerenciamento de estado e lógica reutilizável.
- Configuração de build com `vite.config.ts`.
- Template HTML base em `client/index.html`.

### Changed
- Ajuste na estrutura de pastas para melhor organização (components, pages, contexts, hooks, lib).
- Refinamento do estilo global em `index.css` para consistência visual.
- Melhoria na semântica do HTML para acessibilidade.

### Fixed
- Correção de bug no carregamento de imagens estáticas em `public/`.
- Ajuste no comportamento do tema escuro em navegadores mobile.
- Fix no roteamento inicial para evitar erro em ambientes de produção.

### Removed
- Removido código boilerplate padrão do Vite para dar lugar à estrutura personalizada.

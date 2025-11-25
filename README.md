# Portfólio de Ronald Carvalho - Desenvolvedor Full-Stack Júnior

Um portfólio profissional e responsivo desenvolvido com **React 19**, **JavaScript**, **Tailwind CSS 4** e **shadcn/ui**. Otimizado para recrutadores com palavras-chave técnicas, design moderno e tema claro/escuro.

## 🎯 Características

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Tema Claro/Escuro**: Alternância automática entre temas com persistência
- **Performance Otimizada**: Construído com Vite para carregamento rápido
- **SEO Friendly**: Meta tags e estrutura semântica para melhor indexação
- **Palavras-chave Técnicas**: Otimizado com termos relevantes para recrutadores (React, JavaScript, Node.js, Full-Stack, etc.)
- **Certificados Integrados**: Links para certificados verdadeiros (Data Science, Inglês)
- **Links Sociais**: GitHub, LinkedIn e email integrados
- **Animações Suaves**: Transições e efeitos visuais profissionais

## 📋 Seções do Portfólio

1. **Hero Section**: Apresentação principal com CTA (Call-to-Action)
2. **Sobre Mim**: Resumo profissional com foco em competências técnicas
3. **Habilidades Técnicas**: Frontend, Backend, Databases e Tools
4. **Experiência Profissional**: Histórico de trabalho com destaques
5. **Projetos**: Cards com projetos realizados e tecnologias utilizadas
6. **Formação Acadêmica**: Informações do curso de Sistemas de Informação
7. **Certificados**: Certificados com links diretos para verificação
8. **Contato**: Seção de chamada para ação com múltiplos canais

## 🚀 Como Rodar Localmente

### Pré-requisitos

Certifique-se de ter instalado:
- **Node.js** (versão 18 ou superior): [Download aqui](https://nodejs.org/)
- **npm** ou **pnpm** (gerenciador de pacotes)

### Passos para Instalação

1. **Clone o repositório** (após publicar no GitHub):
   ```bash
   git clone https://github.com/zzRonald/portfolio-ronald.git
   cd portfolio-ronald
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   # ou
   pnpm install
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   # ou
   pnpm dev
   ```

4. **Abra no navegador**:
   - O servidor estará disponível em `http://localhost:5173`
   - A página será recarregada automaticamente ao fazer alterações

### Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a versão otimizada para produção |
| `npm run preview` | Visualiza a versão de produção localmente |
| `npm run lint` | Verifica erros de código (ESLint) |

## 📦 Estrutura do Projeto

```
portfolio-ronald/
├── client/
│   ├── public/              # Arquivos estáticos (imagens, ícones)
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/           # Páginas (Home.tsx)
│   │   ├── contexts/        # Context API (ThemeContext)
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilitários
│   │   ├── App.tsx          # Componente raiz
│   │   ├── main.tsx         # Ponto de entrada
│   │   └── index.css        # Estilos globais
│   └── index.html           # Template HTML
├── README.md                # Este arquivo
├── package.json             # Dependências do projeto
├── vite.config.ts           # Configuração do Vite
└── tailwind.config.ts       # Configuração do Tailwind CSS
```

## 🌐 Deploy Gratuito

### Opção 1: Vercel (Recomendado)

**Vercel** oferece hospedagem gratuita com deploy automático a partir do GitHub.

1. **Acesse o Vercel**: [vercel.com](https://vercel.com)
2. **Faça login** com sua conta GitHub
3. **Clique em "New Project"** e selecione seu repositório
4. **Configure as variáveis de ambiente** (se necessário)
5. **Clique em "Deploy"**

Seu portfólio estará disponível em: `https://seu-username.vercel.app`

### Opção 2: Netlify

**Netlify** também oferece hospedagem gratuita com deploy contínuo.

1. **Acesse o Netlify**: [netlify.com](https://netlify.com)
2. **Clique em "New site from Git"**
3. **Conecte seu repositório GitHub**
4. **Configure as seguintes variáveis**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. **Clique em "Deploy site"**

Seu portfólio estará disponível em: `https://seu-site.netlify.app`

### Opção 3: GitHub Pages

Se preferir usar GitHub Pages:

1. **Edite o arquivo `vite.config.ts`** e adicione:
   ```typescript
   export default defineConfig({
     base: '/portfolio-ronald/',
     // ... resto da configuração
   })
   ```

2. **Instale o `gh-pages`**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Adicione scripts ao `package.json`**:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Execute o deploy**:
   ```bash
   npm run deploy
   ```

## 📤 Publicar no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em **"New repository"**
3. **Nome do repositório**: `portfolio-ronald`
4. **Descrição**: "Portfólio profissional de desenvolvedor Full-Stack Júnior"
5. Escolha **"Public"** (para que recrutadores possam acessar)
6. **NÃO** inicialize com README, .gitignore ou licença
7. Clique em **"Create repository"**

### Passo 2: Configurar Git Localmente

```bash
# Navegue até a pasta do projeto
cd portfolio-ronald

# Inicialize o repositório Git (se ainda não estiver)
git init

# Adicione todos os arquivos
git add .

# Crie o primeiro commit
git commit -m "Initial commit: Portfólio profissional com React, JavaScript e Tailwind CSS"

# Adicione o repositório remoto
git remote add origin https://github.com/zzRonald/portfolio-ronald.git

# Envie para o GitHub
git branch -M main
git push -u origin main
```

### Passo 3: Verificar no GitHub

- Acesse `https://github.com/zzRonald/portfolio-ronald`
- Verifique se todos os arquivos foram enviados
- Adicione uma descrição no repositório (ícone de engrenagem → About)

## 🔧 Personalizações

### Alterar Informações Pessoais

Edite o arquivo `client/src/pages/Home.tsx` e procure pelas seções:

- **Redes Sociais**: Atualize os links de GitHub e LinkedIn
- **Email**: Modifique o endereço de email para contato
- **Projetos**: Adicione ou remova projetos conforme necessário
- **Certificados**: Atualize links e informações dos certificados

### Alterar Tema de Cores

Edite `client/src/index.css` e modifique as variáveis CSS:

```css
:root {
  --primary: var(--color-blue-700);
  /* Altere para outras cores conforme desejado */
}
```

### Adicionar Imagens

1. Coloque as imagens em `client/public/`
2. Referencie-as no código com caminho absoluto: `/nome-da-imagem.png`

## 📱 Responsividade

O portfólio é totalmente responsivo e foi testado em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## ♿ Acessibilidade

O projeto segue as melhores práticas de acessibilidade:
- Navegação por teclado
- Contraste de cores adequado
- Semântica HTML correta
- ARIA labels onde necessário

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| React | 19 | Biblioteca de UI |
| TypeScript | 5.x | Tipagem estática |
| Tailwind CSS | 4 | Estilos utilitários |
| shadcn/ui | Latest | Componentes pré-construídos |
| Vite | Latest | Build tool e dev server |
| Wouter | Latest | Roteamento leve |

## 📝 Dicas para Recrutadores

Seu portfólio inclui:
- ✅ **Palavras-chave técnicas**: React, JavaScript, Node.js, Full-Stack, Git/GitHub
- ✅ **Certificações**: Data Science e IA, Inglês Avançado
- ✅ **Experiência prática**: Projetos reais e histórico profissional
- ✅ **Contato fácil**: Email, GitHub e LinkedIn integrados
- ✅ **Design profissional**: Moderno, responsivo e otimizado

## 🎓 Próximos Passos

1. **Adicione projetos reais**: Crie repositórios públicos no GitHub e adicione links
2. **Escreva um blog**: Considere adicionar uma seção de artigos/blog
3. **Otimize SEO**: Adicione meta tags específicas para cada página
4. **Integre formulário de contato**: Adicione um backend para receber mensagens
5. **Adicione analytics**: Rastreie visitantes com Google Analytics

## 📞 Suporte

Se encontrar problemas:

1. Verifique se o Node.js está instalado: `node --version`
2. Limpe o cache: `npm cache clean --force`
3. Reinstale as dependências: `rm -rf node_modules && npm install`
4. Verifique a porta 5173 (ou a configurada no `vite.config.ts`)

## 📄 Licença

Este projeto é de código aberto e disponível sob a licença MIT.

## 👨‍💻 Autor

**Ronald Carvalho**
- 📧 Email: dev.ronaldd@gmail.com
- 🔗 GitHub: [github.com/zzRonald](https://github.com/zzRonald)
- 💼 LinkedIn: [linkedin.com/in/dev-ronald](https://www.linkedin.com/in/dev-ronald/)

---

**Desenvolvido com ❤️ usando React, JavaScript e Tailwind CSS**

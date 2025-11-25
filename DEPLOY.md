# Guia Completo: Deploy e GitHub

Este documento fornece um guia passo a passo para publicar seu portfólio no GitHub e fazer deploy em plataformas gratuitas.

## 📋 Índice

1. [Preparação Inicial](#preparação-inicial)
2. [Publicar no GitHub](#publicar-no-github)
3. [Deploy no Vercel](#deploy-no-vercel)
4. [Deploy no Netlify](#deploy-no-netlify)
5. [Próximas Etapas](#próximas-etapas)

---

## Preparação Inicial

### Verificar Instalações

Antes de começar, certifique-se de que possui:

1. **Git instalado**:
   ```bash
   git --version
   ```
   Se não tiver, baixe em: [git-scm.com](https://git-scm.com)

2. **Node.js instalado**:
   ```bash
   node --version
   npm --version
   ```
   Se não tiver, baixe em: [nodejs.org](https://nodejs.org)

3. **Conta no GitHub**:
   - Acesse [github.com](https://github.com)
   - Clique em "Sign up" se não tiver conta
   - Complete o registro

### Configurar Git Globalmente

Se for a primeira vez usando Git, configure seu nome e email:

```bash
git config --global user.name "Ronald Carvalho"
git config --global user.email "dev.ronaldd@gmail.com"
```

---

## Publicar no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Preencha os campos:
   - **Repository name**: `portfolio-ronald`
   - **Description**: `Portfólio profissional de desenvolvedor Full-Stack Júnior`
   - **Visibility**: Selecione **Public** (importante para recrutadores!)
   - **Initialize this repository with**: Deixe desmarcado
3. Clique em **"Create repository"**

### Passo 2: Preparar Repositório Local

Abra o terminal na pasta do projeto:

```bash
cd /caminho/para/portfolio-ronald
```

Inicialize o Git (se ainda não estiver inicializado):

```bash
git init
```

### Passo 3: Adicionar Arquivos ao Git

```bash
# Adicione todos os arquivos
git add .

# Verifique o status
git status
```

Você deve ver algo como:
```
On branch master

Initial commit

Changes to be committed:
  new file:   README.md
  new file:   package.json
  ...
```

### Passo 4: Criar Primeiro Commit

```bash
git commit -m "Initial commit: Portfólio profissional com React, JavaScript e Tailwind CSS"
```

### Passo 5: Conectar ao Repositório Remoto

Copie o comando do GitHub (após criar o repositório) ou execute:

```bash
git remote add origin https://github.com/zzRonald/portfolio-ronald.git
```

### Passo 6: Enviar para GitHub

```bash
# Renomeie a branch para 'main' (padrão atual)
git branch -M main

# Envie os arquivos
git push -u origin main
```

### Passo 7: Verificar no GitHub

1. Acesse `https://github.com/zzRonald/portfolio-ronald`
2. Verifique se todos os arquivos aparecem
3. Clique em "Settings" (ícone de engrenagem)
4. Na seção "About", adicione:
   - **Description**: Portfólio profissional
   - **Website**: (deixe em branco por enquanto, será preenchido após deploy)
   - **Topics**: `portfolio`, `react`, `javascript`, `developer`

---

## Deploy no Vercel

**Vercel** é a plataforma recomendada para deploy de projetos React. É gratuita e muito fácil de usar.

### Passo 1: Acessar Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em **"Sign Up"**
3. Escolha **"Continue with GitHub"**
4. Autorize o Vercel a acessar sua conta GitHub

### Passo 2: Importar Projeto

1. Após fazer login, clique em **"New Project"**
2. Selecione **"Import Git Repository"**
3. Procure por `portfolio-ronald` na lista
4. Clique em **"Import"**

### Passo 3: Configurar Projeto

Na página de configuração:

1. **Project Name**: `portfolio-ronald` (pode deixar como está)
2. **Framework Preset**: Vercel deve detectar automaticamente como "Vite"
3. **Build Command**: `npm run build` (padrão)
4. **Output Directory**: `dist` (padrão)
5. **Environment Variables**: Deixe em branco (não há variáveis necessárias)

Clique em **"Deploy"**

### Passo 4: Aguardar Deploy

- Vercel fará o build automaticamente
- Você verá um progresso na tela
- Quando terminar, clique em **"Visit"** para acessar seu site

### Passo 5: Obter URL do Vercel

Sua URL será algo como: `https://portfolio-ronald.vercel.app`

---

## Deploy no Netlify

Se preferir usar Netlify, siga estes passos:

### Passo 1: Acessar Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Clique em **"Sign up"**
3. Escolha **"GitHub"** como método de login
4. Autorize o Netlify

### Passo 2: Criar Novo Site

1. Clique em **"New site from Git"**
2. Selecione **"GitHub"** como provedor
3. Procure por `portfolio-ronald`
4. Clique em **"Deploy site"**

### Passo 3: Configurar Build

Netlify deve detectar automaticamente:
- **Build command**: `npm run build`
- **Publish directory**: `dist`

Se não detectar, configure manualmente e clique em **"Deploy site"**

### Passo 4: Obter URL do Netlify

Sua URL será algo como: `https://portfolio-ronald.netlify.app`

---

## Próximas Etapas

### 1. Atualizar Links no GitHub

1. Acesse seu repositório no GitHub
2. Clique em **"Settings"** (ícone de engrenagem)
3. Na seção **"About"**, adicione a URL do seu site (Vercel ou Netlify)
4. Clique em **"Save changes"**

### 2. Compartilhar Seu Portfólio

Agora você pode compartilhar:
- **Link do site**: `https://portfolio-ronald.vercel.app` (ou Netlify)
- **Link do GitHub**: `https://github.com/zzRonald/portfolio-ronald`
- **Link do LinkedIn**: Adicione o site ao seu perfil

### 3. Fazer Atualizações

Para fazer atualizações no seu portfólio:

```bash
# Faça as alterações no código

# Adicione as mudanças
git add .

# Crie um commit
git commit -m "Descrição das mudanças"

# Envie para GitHub
git push origin main
```

Vercel/Netlify fará o deploy automaticamente!

### 4. Domínio Personalizado (Opcional)

Se quiser um domínio personalizado (como `ronaldcarvalho.com`):

**Vercel**:
1. Acesse seu projeto no Vercel
2. Clique em **"Settings"** → **"Domains"**
3. Adicione seu domínio

**Netlify**:
1. Acesse seu site no Netlify
2. Clique em **"Settings"** → **"Domain management"**
3. Adicione seu domínio

---

## Troubleshooting

### Erro: "fatal: not a git repository"

**Solução**:
```bash
git init
git add .
git commit -m "Initial commit"
```

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"

**Solução**:
```bash
git remote add origin https://github.com/zzRonald/portfolio-ronald.git
```

### Deploy falha no Vercel/Netlify

**Verificar**:
1. Certifique-se de que `npm run build` funciona localmente
2. Verifique se todos os arquivos foram enviados para GitHub
3. Verifique se não há erros de TypeScript: `npm run build`

**Solução**:
```bash
npm install
npm run build
git add .
git commit -m "Fix build errors"
git push origin main
```

### Site mostra erro 404

**Solução**:
1. Aguarde alguns minutos (o deploy pode estar em progresso)
2. Limpe o cache do navegador (Ctrl+Shift+Delete)
3. Verifique se o `dist/` foi criado: `npm run build`

---

## Checklist Final

- [ ] Git instalado e configurado
- [ ] Repositório criado no GitHub
- [ ] Arquivos enviados para GitHub (`git push`)
- [ ] Conta Vercel/Netlify criada
- [ ] Projeto importado e deployado
- [ ] Site acessível via URL pública
- [ ] Links do GitHub atualizados com URL do site
- [ ] Compartilhado com recrutadores

---

## Recursos Úteis

- [Documentação do Git](https://git-scm.com/doc)
- [Documentação do GitHub](https://docs.github.com)
- [Documentação do Vercel](https://vercel.com/docs)
- [Documentação do Netlify](https://docs.netlify.com)
- [Documentação do Vite](https://vitejs.dev)

---

**Pronto para compartilhar seu portfólio com o mundo! 🚀**

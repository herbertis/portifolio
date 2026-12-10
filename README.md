# Herbert Ishimura — Personal Digital Experience

Portfólio profissional autoral de **Herbert Ishimura Sousa** — Digital Designer, Product Designer, UI/UX Designer e Front-end Developer.

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (tokens editoriais, grid arquitetônico, tipografia fluida com `clamp()`)
- **GSAP + ScrollTrigger** (animações de entrada e storytelling progressivo)
- **Framer Motion** (transições de interface, abas e navegação entre páginas)
- **Lenis** (rolagem suave com respeito automático a `prefers-reduced-motion`)
- **GitHub REST API** (carregamento ao vivo de repositórios públicos e README)
- **Supabase (opcional)** para persistência em nuvem do painel `/studio`

## Desenvolvimento

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Configuração (`.env`)

Copie `.env.example` para `.env` e ajuste os campos que desejar:

```env
VITE_GITHUB_USERNAME=herbertis
VITE_CONTACT_ENDPOINT=
VITE_STUDIO_PASSCODE=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

> Nunca exponha `service_role` ou tokens privados no front-end. O schema opcional do Supabase com RLS está disponível em `supabase/schema.sql`.

## Painel Studio (`/studio`)

Acesse `/studio` para gerenciar sem editar código:

- Fotografia profissional (opcional) e indicador de disponibilidade na Hero
- E-mail profissional, LinkedIn, Behance e endpoint do formulário de contato
- Projetos curados e projetos publicados no **Lovable** (status, imagens reais, links de demo e repositório)
- Repositórios em destaque do GitHub
- Certificados reais verificados (instituição, data, carga horária, código de autenticação, link de verificação e PDF/imagem)
- Níveis reais de familiaridade das ferramentas e exportação/importação em JSON

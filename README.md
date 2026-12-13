# Gestão Comunitária Beira Rio — versão inicial

Aplicação web responsiva e instalável (PWA), com identidade azul-marinho e dourada.
Nesta primeira versão estão implementados:
- autenticação por e-mail e senha (Supabase Auth);
- painel com indicadores;
- cadastro, pesquisa e atualização de situação das demandas;
- estrutura visual dos módulos futuros;
- banco de dados PostgreSQL com políticas RLS;
- tabela inicial para associação de colaboradores ao espaço de trabalho.

## Requisitos
- Node.js 20 ou superior
- Conta Supabase
- Um serviço de hospedagem HTTPS para publicar (ex.: Vercel ou Netlify)

## 1. Criar o banco Supabase
1. Acesse https://supabase.com/ e crie um projeto.
2. No painel, abra **SQL Editor**.
3. Cole e execute todo o conteúdo de `supabase/schema.sql`.
4. Em **Project Settings > API**, copie a Project URL e a chave pública `anon`/`publishable`.
5. Em **Authentication > URL Configuration**, configure a URL local `http://localhost:5173` e, depois de publicar, adicione também o domínio final.

## 2. Configurar o aplicativo
1. Instale Node.js 20+.
2. Extraia o ZIP e abra a pasta no terminal.
3. Execute `npm install`.
4. Copie `.env.example` para `.env`.
5. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
6. Execute `npm run dev`.
7. Abra `http://localhost:5173`.

**Importante:** não compartilhe nem coloque no frontend a chave `service_role`. Use somente a chave pública anon/publishable. A proteção dos dados depende das políticas RLS do banco.

## 3. Criar seu usuário
Na tela inicial, escolha **Criar minha conta**. Se a confirmação de e-mail estiver habilitada, confirme o endereço recebido e depois entre. Para o primeiro teste, crie sua conta pessoal.

## 4. Instalar como aplicativo
- Publique o projeto em um domínio com HTTPS.
- Abra o endereço no Chrome do Android.
- Menu ⋮ > **Instalar aplicativo** ou **Adicionar à tela inicial**.
- No computador, use o ícone de instalação na barra de endereço do Chrome/Edge, quando disponível.

## 5. Publicar
Uma opção simples é conectar o repositório a Vercel/Netlify:
- Build command: `npm run build`
- Output directory: `dist`
- Configure as mesmas variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` nas variáveis de ambiente da hospedagem.

## Estado e limitações desta versão
- O módulo **Demandas** grava no Supabase e sincroniza entre dispositivos após a configuração.
- Os outros módulos são telas de estrutura, ainda sem formulários ou tabelas próprias.
- A tabela `workspace_members` já prepara a associação de colaboradores, mas o convite/gerenciamento de colaboradores ainda não tem interface nesta versão.
- Antes de guardar dados pessoais reais, é necessário revisar as permissões, testar com contas distintas e configurar backups e política de privacidade.
- O brasão incluído é um símbolo provisório criado para o projeto, não um brasão oficial registrado.

## Próximas entregas recomendadas
1. Tela de administração de colaboradores e convites.
2. Histórico de alterações e anexos para demandas.
3. Módulos de ofícios/protocolos e agenda.
4. Registros de Defesa Civil e Elo Animal com permissões específicas.
5. Exportação de relatórios PDF/CSV.

# Master.um

Estrutura inicial de uma rede social construída com Next.js, Supabase e TypeScript.

## Recursos preparados

- Landing page
- Cadastro e login
- Feed e publicação de textos
- Estrutura para perfis, imagens, conversas, mensagens e denúncias
- Área de moderação protegida por role
- Schema PostgreSQL com RLS
- Bucket público de imagens

## Configuração

1. Instale Node.js 20+.
2. Crie um projeto no Supabase.
3. Execute `supabase/schema.sql` no SQL Editor.
4. Copie `.env.example` para `.env.local` e preencha URL/chave anônima.
5. Execute `npm install`, `npm run dev`.
6. Configure o provedor de e-mail e confirme as URLs de autenticação no Supabase.

## Produção

- Hospede na Vercel para melhor suporte ao Next.js.
- Configure as duas variáveis de ambiente.
- Restrinja o bucket de imagens e adicione políticas de upload por tamanho/tipo antes do lançamento.
- Use Storage privado ou URLs assinadas se o conteúdo não puder ser público.
- Complete o fluxo de mensagens com Realtime e adicione políticas de conversa para criação/inclusão de membros.
- Revise todas as políticas RLS antes de aceitar usuários reais.

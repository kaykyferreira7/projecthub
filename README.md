# ProjectHub - Sistema de Gerenciamento de Projetos

Sistema completo de gerenciamento de projetos e tarefas, desenvolvido como projeto final de graduação. Permite criar, editar, visualizar e excluir projetos e suas respectivas tarefas, com interface moderna e responsiva.

## Integrantes do Grupo

| Nome | Matrícula |
|------|-----------|
| [Nome do Aluno 1] | [Matrícula 1] |
| [Nome do Aluno 2] | [Matrícula 2] |
| [Nome do Aluno 3] | [Matrícula 3] |
| [Nome do Aluno 4] | [Matrícula 4] |
| [Nome do Aluno 5] | [Matrícula 5] |

## Stack Tecnológica

- **Frontend**: React 18 + TypeScript + Vite
- **Estilização**: Tailwind CSS
- **Banco de Dados**: Supabase (PostgreSQL)
- **Testes**: Vitest + Testing Library
- **CI/CD**: GitHub Actions
- **Ícones**: Lucide React

## Funcionalidades

- CRUD completo de Projetos
- CRUD completo de Tarefas com:
  - Prioridades (Baixa, Média, Alta)
  - Status (Pendente, Em Progresso, Concluída)
  - Data de vencimento
  - Barra de progresso visual
- Interface responsiva (Mobile, Tablet, Desktop)
- Feedbacks visuais de loading, erro e sucesso
- Components modulares para trabalho em equipe

## Estrutura do Projeto

```
src/
├── components/          # Components reutilizáveis
│   ├── ui/             # Components de interface (Button, Input, Modal, etc.)
│   ├── layout/          # Components de layout (Header, Layout)
│   ├── projects/        # Components específicos de projetos
│   └── tasks/           # Components específicos de tarefas
├── hooks/              # Custom hooks (useProjects, useTasks)
├── lib/                # Configurações externas (Supabase client)
├── pages/              # Páginas da aplicação
├── services/           # Camada de serviço para API
├── test/               # Configuração e mocks de teste
└── types/              # Definições de tipos TypeScript
```

## Pré-requisitos

- Node.js 18.x ou superior
- npm 9.x ou superior
- Conta no Supabase (gratuita)

## Configuração do Ambiente

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd project-hub
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do Supabase:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

**Onde encontrar as credenciais:**
1. Acesse [app.supabase.com](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **Settings** > **API**
4. Copie a **URL** e a **anon public key**

### 4. Crie as tabelas no Supabase

Execute as migrations disponíveis ou crie as tabelas manualmente:

<details>
<summary>SQL para criação das tabelas</summary>

```sql
-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- RLS Policies (ajuste conforme necessário para sua aplicação)
CREATE POLICY "select_projects" ON projects FOR SELECT USING (true);
CREATE POLICY "insert_projects" ON projects FOR INSERT WITH CHECK (true);
CREATE POLICY "update_projects" ON projects FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "delete_projects" ON projects FOR DELETE USING (true);

CREATE POLICY "select_tasks" ON tasks FOR SELECT USING (true);
CREATE POLICY "insert_tasks" ON tasks FOR INSERT WITH CHECK (true);
CREATE POLICY "update_tasks" ON tasks FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "delete_tasks" ON tasks FOR DELETE USING (true);

-- Indexes
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_projects_status ON projects(status);
```
</details>

## Rodando a Aplicação

### Modo de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

### Preview do build

```bash
npm run preview
```

## Testes Automatizados

### Executar todos os testes

```bash
npm run test
```

### Executar testes em modo watch

```bash
npm run test:watch
```

### Executar testes com cobertura

```bash
npm run test:coverage
```

## Pipeline de CI/CD

O projeto possui uma pipeline de CI configurada no GitHub Actions (`.github/workflows/ci.yml`) que executa automaticamente:

- **Lint** (eslint)
- **Verificação de tipos** (TypeScript)
- **Testes automatizados** (Vitest)
- **Build de produção**

A pipeline é executada em cada push ou pull request para as branches `main` ou `master`.

## Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm run preview` | Preview do build de produção |
| `npm run lint` | Executa linting do código |
| `npm run typecheck` | Verifica tipos TypeScript |
| `npm run test` | Executa testes |
| `npm run test:watch` | Testes em modo watch |
| `npm run test:coverage` | Testes com relatório de cobertura |

## Fluxo de Trabalho para Equipe

### 1. Criar uma branch para sua feature

```bash
git checkout -b feature/nome-da-feature
```

### 2. Fazer commits regulares

```bash
git add .
git commit -m "feat: descrição da alteração"
```

### 3. Push para o repositório

```bash
git push origin feature/nome-da-feature
```

### 4. Abrir Pull Request

Acesse o GitHub e abra um Pull Request para a branch `main`. A CI vai rodar automaticamente.

### Convenção de Commits

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `refactor:` - Refatoração
- `docs:` - Documentação
- `test:` - Testes
- `chore:` - Tarefas de manutenção

## Trabalhando em Arquivos Separados

Cada membro da equipe pode trabalhar em components/módulos separados:

- **Member 1**: `src/components/projects/`
- **Member 2**: `src/components/tasks/`
- **Member 3**: `src/components/ui/`
- **Member 4**: `src/pages/`
- **Member 5**: `src/services/` e `src/hooks/`

Isso minimiza conflitos de merge e facilita code reviews.

## Licença

MIT

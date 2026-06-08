# Git Workflow for awc-fill-attributes

## Branch Strategy

- `main` — production-ready code
- `develop` — integration branch for features
- `feature/*` — new feature development
- `fix/*` — bug fixes
- `docs/*` — documentation updates

## Commit Convention

```
<type>(<scope>): <description>

Types:
- feat: new feature
- fix: bug fix
- docs: documentation
- style: formatting
- refactor: code refactoring
- test: adding tests
- chore: maintenance
```

## Workflow

1. Create feature branch from `develop`
2. Implement changes with tests
3. Commit using conventional commits
4. Push and create PR to `develop`
5. After approval, merge to `main`

## Getting Started for Developers

```bash
# Clone repo
git clone https://github.com/andrefixplm/awc-fill-attributes.git
cd awc-fill-attributes

# Install dependencies
cd src/frontend && npm install
cd ../backend && python -m venv venv && source venv/bin/activate && pip install -r requirements.txt

# Create your feature branch
git checkout -b feature/minha-funcionalidade

# Make changes and commit
git add .
git commit -m "feat(fill): add new fill attribute feature"

# Push and create PR
git push origin feature/minha-funcionalidade
```
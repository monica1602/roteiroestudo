# Roteiro de Estudo Interativo

Aplicação web para acompanhar o progresso em um roteiro de estudo com 21 cursos organizados por fases, com prioridade para cursos de tecnologia.

## Acesse o Site

**[https://roteiroestudo.onrender.com](https://roteiroestudo.onrender.com)**

> A primeira requisição pode demorar até 50 segundos caso a instância esteja inativa (plano gratuito do Render).

---

## Funcionalidades

- **Progresso visual** — barra de progresso geral e contadores por fase
- **Marcar cursos concluídos** — clique no curso para marcar/desmarcar como feito
- **Persistência local** — progresso salvo automaticamente no navegador (localStorage)
- **Categorias coloridas** — tags identificam o tipo: Tech, Ferramenta, Negócios, Soft Skill, Engenharia
- **Celebração** — confetti ao completar cursos e banner especial ao finalizar tudo
- **Responsivo** — funciona em desktop e celular
- **Resetar progresso** — botão para recomeçar do zero

---

## Fases do Roteiro

| Fase | Tema | Semanas | Cursos |
|------|------|---------|--------|
| 1 | Fundamentos de Tecnologia | 1–4 | Informática Básica, Python, SQL |
| 2 | Dados e Inteligência Artificial | 5–9 | IA, Power BI, Excel |
| 3 | Automação e Programação Avançada | 10–13 | VBA, Google Planilhas, Prompts ChatGPT |
| 4 | Gestão de Projetos e Produtividade | 14–16 | MS Project, PowerPoint, Word |
| 5 | Marketing e Soft Skills | 17–19 | Marketing Digital, Comunicação, Liderança |
| 6 | Engenharia e Design | 20–24 | AutoCAD, SketchUp, Revit, ArchiCAD, SolidWorks, Eberick |

---

## Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (vanilla)
- **Backend:** Python + Flask
- **Deploy:** Render (Web Service)
- **Servidor de produção:** Gunicorn

---

## Estrutura do Projeto

```
roteiro_estudo/
├── app.py              # Servidor Flask
├── Procfile            # Comando de inicialização (Render)
├── render.yaml         # Configuração do Render
├── requirements.txt    # Dependências Python
├── .gitignore
└── static/
    ├── index.html      # Página principal
    ├── styles.css      # Estilos (tema escuro)
    └── app.js          # Lógica interativa
```

---

## Executar Localmente

```bash
# Clonar o repositório
git clone https://github.com/monica1602/roteiroestudo.git
cd roteiroestudo

# Instalar dependências
pip install -r requirements.txt

# Rodar o servidor
python app.py
```

Acesse em: `http://localhost:5000`

---

## Deploy no Render

O projeto está configurado para deploy automático no Render:

1. Conecte o repositório GitHub ao Render
2. Selecione **Web Service** com runtime **Python 3**
3. As configurações são detectadas automaticamente via `render.yaml`:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
4. Clique em Deploy

---

## Autor

Desenvolvido por **monica1602**

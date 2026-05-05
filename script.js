const projectStructures = {
    'react-vite': `my-react-app/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
└── vite.config.js`,

    'nextjs-app': `my-next-app/
├── app/
│   ├── api/
│   ├── (auth)/
│   ├── (dashboard)/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── ui/
├── lib/
│   └── utils.js
├── public/
├── .gitignore
├── next.config.js
├── package.json
└── tailwind.config.js`,

    'vue-standard': `my-vue-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── router/
│   ├── store/
│   ├── views/
│   ├── App.vue
│   └── main.js
├── .gitignore
├── index.html
├── package.json
└── vite.config.js`,

    'nodejs-express': `my-express-api/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
├── tests/
├── .env
├── .gitignore
├── package.json
└── README.md`,

    'python-fastapi': `my-fastapi-project/
├── app/
│   ├── api/
│   │   ├── api_v1/
│   │   └── deps.py
│   ├── core/
│   │   └── config.py
│   ├── crud/
│   ├── models/
│   ├── schemas/
│   └── main.py
├── tests/
├── .env
├── .gitignore
├── requirements.txt
└── README.md`,

    'python-django': `my-django-project/
├── core/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── apps/
│   ├── users/
│   └── products/
├── static/
├── templates/
├── manage.py
├── requirements.txt
└── .gitignore`,

    'go-standard': `my-go-project/
├── api/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── auth/
│   └── user/
├── pkg/
├── web/
├── configs/
├── deployments/
├── scripts/
├── go.mod
└── go.sum`,

    'rust-cargo': `my-rust-project/
├── src/
│   ├── bin/
│   ├── lib.rs
│   └── main.rs
├── tests/
├── examples/
├── benches/
├── Cargo.toml
└── README.md`
};

document.addEventListener('DOMContentLoaded', () => {
    const languageSelect = document.getElementById('languageSelect');
    const treeOutput = document.getElementById('treeOutput');
    const copyBtn = document.getElementById('copyBtn');
    const copyBadge = document.getElementById('copyBadge');

    languageSelect.addEventListener('change', (e) => {
        const selectedValue = e.target.value;
        const structure = projectStructures[selectedValue];
        
        if (structure) {
            // Apply a typing/fade effect
            treeOutput.style.opacity = '0';
            setTimeout(() => {
                treeOutput.textContent = structure;
                treeOutput.style.opacity = '1';
                treeOutput.style.transition = 'opacity 0.3s ease';
            }, 200);
        }
    });

    copyBtn.addEventListener('click', async () => {
        const textToCopy = treeOutput.textContent;
        
        if (textToCopy && textToCopy !== "Selecciona una opción arriba para generar el árbol de directorios...") {
            try {
                await navigator.clipboard.writeText(textToCopy);
                
                // Show badge
                copyBadge.classList.add('visible');
                copyBtn.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    ¡Copiado!
                `;
                
                setTimeout(() => {
                    copyBadge.classList.remove('visible');
                    copyBtn.innerHTML = `
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        Copiar Árbol
                    `;
                }, 2000);
            } catch (err) {
                console.error('Error al copiar: ', err);
            }
        }
    });
});


# 🦇 Batman Password Sequencer

Um aplicativo **React Native** que gera senhas seguras no estilo do **Batman**.  
Inspirado no "Bat-Sinal", este projeto cria combinações aleatórias de caracteres para manter seus dados protegidos.

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) instalado  
- [Expo](https://docs.expo.dev/get-started/installation/) configurado  
- [Git](https://git-scm.com/) instalado

---

## 🚀 Instalação

```bash
# Clone este repositório
git clone https://github.com/pablomattos/batman-password-sequencer-with-react-native.git
# Acesse a pasta do projeto
cd bat-pass-app

# Instale as dependências
npm install

# Inicie o app
npm start
```

## ⚡ Funcionalidades

- 🔒 **Gerar Senha Segura**: combina letras maiúsculas, minúsculas, números e símbolos  
- 📋 **Copiar para Área de Transferência**: facilmente compartilhe sua senha  
- 🎨 **Interface Temática do Batman**: estilização dark, inspirada no herói  

---

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [Expo Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/)  

---

## 📌 Rotas / Ações

Atualmente o app não possui API externa, mas conta com os seguintes serviços internos:

### 🔹 Services: `passwordService.ts`
- `generatePass()` → Gera uma senha de 8 caracteres pseudo-aleatória.  

### 🔹 Components
- `BatButton` → Botão estilizado que dispara a geração da senha  
- `BatLogo` → Exibe o logotipo do Batman  
- `BatTextInput` → Mostra a senha gerada e permite copiar

---

## 👨‍💻 Autor

Desenvolvido por **Pablo Moraes De Mattos** 🦇  
[LinkedIn](https://www.linkedin.com/in/pablomoraesdemattos/)

---

## 🏆 Licença

Este projeto está sob a licença XXX.

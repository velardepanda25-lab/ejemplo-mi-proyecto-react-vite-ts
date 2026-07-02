import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default 
defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs,jsx}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } 
  },
  pluginReact.configs.flat.recommended,

  {
    settings: {
      react: {
        version: "19", // Detecta automáticamente la versión de React instalada
      },
    },
    // Opcional: puedes añadir reglas específicas de react aquí
    rules: {
      "react/react-in-jsx-scope": "off" 
    }
  }
]);

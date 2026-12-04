# Calculadora

Calculadora desenvolvida como projeto front-end para portfólio, com foco em praticar lógica de programação, manipulação de estado e criação de interface interativa.

O projeto simula uma calculadora funcional no navegador, permitindo realizar operações matemáticas básicas de forma simples e intuitiva.

## Demonstração

Acesse o projeto online:

[Ver projeto na Vercel](https://calculadora-peach-omega.vercel.app/)

## Antes e depois

| Antes | Depois |
| --- | --- |
| ![Calculadora antes da melhoria](docs/screenshots/antes-desktop.png) | ![Calculadora depois da melhoria](docs/screenshots/depois-desktop.png) |
| ![Antes no celular](docs/screenshots/antes-mobile.png) | ![Depois no celular](docs/screenshots/depois-mobile.png) |

Tema claro com outro papel de parede:

![Tema claro](docs/screenshots/depois-tema-claro.png)

Os outros papéis de parede (botão 🖼️):

![Papéis de parede](docs/screenshots/depois-papeis-de-parede.png)

## O que mudou nesta atualização

**Correções**
- Depois do `=`, digitar um número começa uma conta nova (antes, ele grudava no resultado: `375` + `9` virava `3759`)
- Contas calculadas com um interpretador próprio, sem `eval` (mais seguro)
- `0,1 + 0,2` agora dá `0,3` (corrige a imprecisão de ponto flutuante)
- Divisão por zero e contas inválidas mostram uma mensagem no visor, sem `alert`
- Não deixa digitar dois operadores seguidos (`5 + ×` troca o operador) nem duas vírgulas no mesmo número
- O tema claro agora muda a calculadora inteira, e o ícone troca entre 🌙 e ☀️

**Novidades**
- Prévia do resultado enquanto você digita
- Botão ⌫ para apagar o último dígito, e a grade de botões completa (sem buraco)
- Histórico salvo no navegador: clique numa conta para reutilizar o resultado, ou em "Limpar"
- Botão 🖼️ para trocar o papel de parede entre as imagens da pasta `images`
- Papéis de parede alinhados: no computador a arte aparece inteira, num quadro ao lado da calculadora, com uma versão desfocada dela no fundo; no celular ela ocupa a tela com o personagem centralizado
- Imagem do Tanjiro e da Nezuko recortada (sem as bordas brancas e as varetas do pôster)
- Tema e papel de parede ficam salvos para a próxima visita
- Números no padrão brasileiro (`1.000.000`, `6,75`)
- Visor mais legível, com fonte que diminui em contas longas
- Teclado: números, `+ - * /`, `x`, `,` ou `.`, `%`, `Enter` ou `=`, `Backspace`, `Esc`/`Delete` para limpar
- Acessibilidade: rótulos nos botões e respeito à preferência de reduzir animações

## Funcionalidades

- Soma, subtração, multiplicação e divisão (com prioridade correta: `2 + 3 × 4 = 14`)
- Porcentagem e raiz quadrada
- Números negativos (`5 × −3`)
- Histórico salvo, tema claro/escuro e papéis de parede
- Uso pelo mouse, toque ou teclado
- Layout responsivo para celular e computador

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Git
- GitHub
- Vercel

## Objetivo do projeto

O objetivo deste projeto foi praticar conceitos fundamentais do desenvolvimento front-end, como estruturação de página, estilização, eventos de clique, lógica condicional e manipulação de valores exibidos na tela.

Este projeto também faz parte do meu portfólio como desenvolvedor front-end em evolução.

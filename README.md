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

### As 5 capas

A arte fica dentro da própria calculadora, como uma capa, e a cor dos botões muda junto com ela:

![As cinco capas](docs/screenshots/depois-capas.png)

### Tema claro e histórico

| Tema claro | Histórico aberto |
| --- | --- |
| ![Tema claro](docs/screenshots/depois-tema-claro.png) | ![Histórico](docs/screenshots/depois-historico.png) |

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
- **Capas ilustradas:** a arte fica na parte de cima da calculadora, por trás do visor, e se dissolve nos botões. O fundo da página é a mesma arte, desfocada
- Cada capa tem sua cor de destaque (rosa, verde do Tanjiro, azul do Giyu...) aplicada nos operadores e no `=`
- Troque de capa pelo botão de imagem ou pelos pontinhos embaixo da calculadora
- Histórico numa gaveta que desliza sobre o teclado (botão de relógio): clique numa conta para reutilizar o resultado, ou em "Limpar"
- Ícones desenhados em SVG no lugar dos emojis
- Imagem do Tanjiro e da Nezuko recortada (sem as bordas brancas e as varetas do pôster)
- Tema e capa ficam salvos para a próxima visita
- Números no padrão brasileiro (`1.000.000`, `6,75`)
- Visor mais legível, com fonte que diminui em contas longas
- Teclado: números, `+ - * /`, `x`, `,` ou `.`, `%`, `Enter` ou `=`, `Backspace`, `Esc`/`Delete` para limpar
- Acessibilidade: rótulos nos botões e respeito à preferência de reduzir animações

## Funcionalidades

- Soma, subtração, multiplicação e divisão (com prioridade correta: `2 + 3 × 4 = 14`)
- Porcentagem e raiz quadrada
- Números negativos (`5 × −3`)
- Histórico salvo, tema claro/escuro e 5 capas ilustradas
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

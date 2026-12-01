import "./Stack.css";

/**
 * Componente de empilhamento usando Flexbox.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * Conteúdo interno.
 *
 * @param {"row" | "column"} [props.direction="column"]
 * Direção dos elementos.
 *
 * @param {string} [props.gap="0"]
 * Espaçamento entre os elementos.
 *
 * @param {"flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly"} [props.justify="flex-start"]
 * Alinhamento horizontal no eixo principal.
 *
 * @param {"stretch" | "flex-start" | "center" | "flex-end" | "baseline"} [props.align="stretch"]
 * Alinhamento vertical no eixo secundário.
 *
 * @param {"nowrap" | "wrap" | "wrap-reverse"} [props.wrap="nowrap"]
 * Define quebra de linha dos elementos.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais.
 *
 * @param {string} [props.classNameAdicional=""]
 * Classe CSS adicional.
 *
 * @returns {JSX.Element}
 *
 * @example
 * <Stack gap="16px">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </Stack>
 *
 * @example
 * <Stack
 *   direction="row"
 *   justify="space-between"
 *   align="center"
 * >
 *   <Logo />
 *   <Menu />
 * </Stack>
 *
 * @example
 * <Stack
 *   direction="row"
 *   wrap="wrap"
 *   gap="12px"
 * >
 *   <Card />
 *   <Card />
 *   <Card />
 * </Stack>
 */
export default function Stack({
  children,
  direction = "column",
  gap = "0",
  justify = "flex-start",
  align = "stretch",
  wrap = "nowrap",
  style = {},
  classNameAdicional = "",
}) {
  const className = `stack stack--${direction}`;

  return (
    <div
      className={`${className} ${classNameAdicional}`}
      style={{
        gap,
        justifyContent: justify,
        alignItems: align,
        flexWrap: wrap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

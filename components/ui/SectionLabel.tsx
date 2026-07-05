interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export default function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <span
      style={{
        display: "block",
        fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.5em",
        textTransform: "uppercase",
        color: light ? "#D4AF37" : "#9e422d",
        marginBottom: "16px",
      }}
    >
      {children}
    </span>
  );
}

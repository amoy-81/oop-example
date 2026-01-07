import React from "react";

type PolymorphicProps<E extends React.ElementType> = {
  as?: E;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<E>;

function Text<E extends React.ElementType = "span">({
  as,
  children,
  ...props
}: PolymorphicProps<E>) {
  const Component = as || "span";
  return <Component {...props}>{children}</Component>;
}

// Usage:
export default function Demo() {
  return (
    <>
      <Text>Hello</Text>
      <Text as="p">Paragraph text</Text>
      <Text as="a" href="https://example.com">
        Link text
      </Text>
    </>
  );
}

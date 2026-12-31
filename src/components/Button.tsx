import type { ComponentProps } from "react";
import { Link, type LinkProps } from "react-router-dom";

type Variant = "beige" | "night" | "outline";

const variantClass: Record<Variant, string> = {
  beige: "",
  night: "btn-night",
  outline: "btn-outline",
};

const Stitching = () => (
  <svg aria-hidden="true">
    <rect width="100%" height="100%" rx="2" />
  </svg>
);

export function ButtonLink({ variant = "beige", className = "", children, ...rest }: LinkProps & { variant?: Variant }) {
  return (
    <Link viewTransition className={`btn ${variantClass[variant]} ${className}`} {...rest}>
      <Stitching />
      {children}
    </Link>
  );
}

export function Button({
  variant = "beige",
  className = "",
  type = "button",
  children,
  ...rest
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button type={type} className={`btn ${variantClass[variant]} ${className}`} {...rest}>
      <Stitching />
      {children}
    </button>
  );
}

import React from 'react';

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

export const createIcon = (
  name: string,
  svgChildren: React.ReactNode,
  defaultViewBox = '0 0 24 24',
) => {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => {
    const {
      size = 24,
      color = 'currentColor',
      strokeWidth = 2,
      ...rest
    } = props;
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={defaultViewBox}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={rest['aria-label'] ? undefined : true}
        role={rest['aria-label'] ? 'img' : undefined}
        {...rest}
      >
        {svgChildren}
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
};

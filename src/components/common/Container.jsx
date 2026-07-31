export default function Container({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-[1600px]
        px-8
        sm:px-10
        md:px-14
        lg:px-20
        xl:px-24
        2xl:px-28
        ${className}
      `}
    >
      {children}
    </div>
  );
}
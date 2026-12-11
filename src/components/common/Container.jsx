export default function Container({ as: Tag = "div", className = "", children }) {
  return (
    <Tag
      className={`mx-auto w-full max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1540px] min-[1760px]:max-w-[1680px] px-4 sm:px-6 lg:px-8 2xl:px-10 ${className}`}
    >
      {children}
    </Tag>
  );
}

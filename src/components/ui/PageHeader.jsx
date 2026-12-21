export default function PageHeader({ kicker, title, children }) {
  return (
    <div className="flex flex-col gap-2 pt-7 pb-1 md:pt-9">
      <p className="kicker">{kicker}</p>
      <h1 className="title max-w-[760px]">{title}</h1>
      {children}
    </div>
  )
}
